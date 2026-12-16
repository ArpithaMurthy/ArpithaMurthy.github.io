import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const LOOKBACK_HOURS = 36;
const STATE_RETENTION_DAYS = 90;
const MAX_ITEMS_PER_SOURCE = 12;

const sources = [
  { name: "OpenAI", type: "rss", url: "https://openai.com/news/rss.xml" },
  { name: "Anthropic", type: "sitemap", url: "https://www.anthropic.com/sitemap.xml" },
  { name: "Google AI", type: "rss", url: "https://blog.google/innovation-and-ai/technology/ai/rss/" },
  { name: "Microsoft", type: "rss", url: "https://blogs.microsoft.com/feed/" },
  { name: "AWS AI", type: "rss", url: "https://aws.amazon.com/blogs/machine-learning/feed/" },
];

const topicPatterns = {
  OpenAI: /\b(openai|artificial intelligence|ai|chatgpt|gpt-\d|gpt\b|codex|sora|model|api|voice|reasoning)\b/i,
  Microsoft: /\b(ai|artificial intelligence|copilot|azure openai|phi-\d|machine learning|model)\b/i,
  "AWS AI": /\b(ai|artificial intelligence|bedrock|sagemaker|amazon q|machine learning|model)\b/i,
};

const releasePattern = /\b(announc\w*|launch\w*|introduc\w*|releas\w*|available|availability|preview|generally available|new model|roll(?:ing)? out|update|new feature|now supports)\b/i;

function decodeXml(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number.parseInt(code, 10)))
    .replace(/&amp;/g, "&")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, "\"")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function readTag(xml, tag) {
  const escapedTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = xml.match(new RegExp(`<${escapedTag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escapedTag}>`, "i"));
  return match ? decodeXml(match[1]).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : "";
}

function parseDate(value, label) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ${label} date: ${value}`);
  }
  return date.toISOString();
}

export function parseRss(xml, sourceName) {
  return [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)]
    .map(([, item]) => {
      const link = readTag(item, "link");
      const title = readTag(item, "title");
      const date = readTag(item, "pubDate");
      const description = readTag(item, "description");
      const categories = [...item.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)]
        .map(([, category]) => decodeXml(category).replace(/<[^>]*>/g, "").trim());

      if (!link || !title || !date) return null;

      return {
        id: `${sourceName}:${readTag(item, "guid") || link}`,
        source: sourceName,
        title,
        url: link,
        publishedAt: parseDate(date, sourceName),
        summary: description,
        categories,
      };
    })
    .filter(Boolean);
}

export function parseAnthropicSitemap(xml) {
  return [...xml.matchAll(/<url(?:\s[^>]*)?>([\s\S]*?)<\/url>/gi)]
    .map(([, entry]) => {
      const url = readTag(entry, "loc");
      const lastModified = readTag(entry, "lastmod");
      if (!url || !lastModified) return null;

      const pathname = new URL(url).pathname;
      if (!pathname.startsWith("/news/") || pathname === "/news/") return null;

      const slug = pathname.split("/").filter(Boolean).at(-1);
      const title = slug.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
      return {
        id: `Anthropic:${url}`,
        source: "Anthropic",
        title: `Anthropic News: ${title}`,
        url,
        publishedAt: parseDate(lastModified, "Anthropic sitemap last-modified"),
        summary: "News page listed in Anthropic’s official sitemap; open the source for its announcement date and details.",
        categories: [],
      };
    })
    .filter(Boolean);
}

function isRelevant(item) {
  const pattern = topicPatterns[item.source];
  return !pattern || pattern.test(`${item.title} ${item.summary} ${item.categories.join(" ")}`);
}

function isReleaseCandidate(item) {
  return releasePattern.test(`${item.title} ${item.summary}`);
}

async function fetchSource(source) {
  const response = await fetch(source.url, {
    headers: { accept: "application/rss+xml, application/xml, text/xml, */*" },
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}`);
  }

  const xml = await response.text();
  return source.type === "sitemap" ? parseAnthropicSitemap(xml) : parseRss(xml, source.name);
}

function loadState(stateFile) {
  if (!stateFile || !existsSync(stateFile)) return {};
  const parsed = JSON.parse(readFileSync(stateFile, "utf8"));
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`Invalid AI release state file: ${stateFile}`);
  }
  return parsed;
}

function saveState(stateFile, state) {
  if (!stateFile) return;
  mkdirSync(dirname(stateFile), { recursive: true });
  writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`);
}

export function collectNewItems(items, state, now = new Date()) {
  const cutoff = now.getTime() - LOOKBACK_HOURS * 60 * 60 * 1000;
  const retentionCutoff = now.getTime() - STATE_RETENTION_DAYS * 24 * 60 * 60 * 1000;
  const retainedState = Object.fromEntries(
    Object.entries(state).filter(([, seenAt]) => Date.parse(seenAt) >= retentionCutoff),
  );
  const newItems = [];

  for (const item of items) {
    if (!isRelevant(item)) continue;
    if (Date.parse(item.publishedAt) < cutoff) continue;

    if (!retainedState[item.id]) newItems.push(item);
    retainedState[item.id] = now.toISOString();
  }

  newItems.sort((first, second) => Date.parse(second.publishedAt) - Date.parse(first.publishedAt));
  return { newItems, state: retainedState };
}

function markdownEscape(value) {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

export function renderReport(items, failures, now = new Date()) {
  const lines = [
    `# Daily AI release scan — ${now.toISOString().slice(0, 10)}`,
    "",
    `Scanned official OpenAI, Anthropic, Google AI, Microsoft, and AWS AI sources. The ${LOOKBACK_HOURS}-hour lookback allows for schedule delays; previously reported items are omitted.`,
    "",
  ];

  const releaseCandidates = items.filter(isReleaseCandidate);
  const otherUpdates = items.filter((item) => !isReleaseCandidate(item));

  if (releaseCandidates.length) {
    lines.push("## Potential product releases and updates", "");
    for (const item of releaseCandidates) {
      lines.push(`- **${markdownEscape(item.source)}** · ${new Date(item.publishedAt).toUTCString()} · [${markdownEscape(item.title)}](${item.url})`);
      if (item.summary) lines.push(`  - ${markdownEscape(item.summary).slice(0, 320)}`);
    }
    lines.push("");
  }

  if (otherUpdates.length) {
    lines.push("## Other new AI posts to review", "");
    for (const item of otherUpdates) {
      lines.push(`- **${markdownEscape(item.source)}** · ${new Date(item.publishedAt).toUTCString()} · [${markdownEscape(item.title)}](${item.url})`);
      if (item.summary) lines.push(`  - ${markdownEscape(item.summary).slice(0, 320)}`);
    }
    lines.push("");
  }

  if (!items.length) {
    lines.push("No new relevant official posts were found in the lookback window.", "");
  }

  if (failures.length) {
    lines.push("## Sources that need attention", "");
    for (const failure of failures) lines.push(`- **${failure.source}** (${failure.url}): ${failure.message}`);
    lines.push("");
  }

  lines.push("Editorial reminder: verify the source and what actually changed before deciding whether it merits a video. No script, deck, or upload is generated automatically.");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const allItems = [];
  const failures = [];

  for (const source of sources) {
    try {
      const sourceItems = (await fetchSource(source))
        .filter(isRelevant)
        .sort((first, second) => Date.parse(second.publishedAt) - Date.parse(first.publishedAt))
        .slice(0, MAX_ITEMS_PER_SOURCE);
      allItems.push(...sourceItems);
    } catch (error) {
      failures.push({
        source: source.name,
        url: source.url,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }

  const stateFile = process.env.AI_RELEASE_STATE_FILE || "";
  const currentState = loadState(stateFile);
  const { newItems, state } = collectNewItems(allItems, currentState);
  const report = renderReport(newItems, failures);
  saveState(stateFile, state);

  if (process.env.GITHUB_STEP_SUMMARY) {
    writeFileSync(process.env.GITHUB_STEP_SUMMARY, report, { flag: "a" });
  } else {
    process.stdout.write(report);
  }

  if (failures.length) process.exitCode = 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await main();
}
