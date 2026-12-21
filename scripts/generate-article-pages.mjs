import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";

const siteUrl = "https://arpithamurthy.github.io";
const siteName = "Arpitha Murthy";
const authorLinks = [
  "https://github.com/arpithamurthy",
  "https://www.linkedin.com/in/arpithadmurthy/",
  "https://x.com/Arpithadmurthy",
];
const learningSeries = [
  { directory: "software-engineering-systems", category: "Software Engineering & Systems", anchor: "systems-path" },
  { directory: "ai-applications-engineering", category: "AI Applications Engineering", anchor: "ai-applications-path" },
  { directory: "ai-foundations", category: "AI Foundations", anchor: "ai-foundations-path" },
  { directory: "cybersecurity", category: "Cybersecurity", anchor: "cybersecurity-path" },
  { directory: "cryptography", category: "Cryptography", anchor: "cryptography-path" },
];
const articlesDirectory = path.resolve("src/articles");
const outputDirectory = path.resolve("dist");
const template = await readFile(path.join(outputDirectory, "index.html"), "utf8");
const articleFiles = (await readdir(articlesDirectory, { recursive: true }))
  .filter((filename) => filename.endsWith(".md") && !path.basename(filename).startsWith("_"));

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function escapeXml(value) {
  return escapeHtml(value).replaceAll("'", "&apos;");
}

function plainText(value) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function injectMetadata(html, article) {
  const canonicalUrl = `${siteUrl}/articles/${article.slug}/`;
  const title = `${article.title} | ${siteName}`;
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": article.category === "Technical notes" ? "TechArticle" : "Article",
    headline: article.title,
    description: article.summary,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Person",
      name: siteName,
      url: siteUrl,
      sameAs: authorLinks,
    },
    publisher: { "@type": "Person", name: siteName, url: siteUrl },
    inLanguage: "en",
    articleSection: article.category,
  }).replaceAll("<", "\\u003c");
  const metadata = [
    `<meta name="author" content="${siteName}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${siteName} — Learnings" href="${siteUrl}/feed.xml" />`,
    '<meta property="og:type" content="article" />',
    `<meta property="og:site_name" content="${siteName}" />`,
    `<meta property="og:title" content="${escapeHtml(article.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(article.summary)}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    '<meta name="twitter:card" content="summary" />',
    '<meta name="twitter:creator" content="@Arpithadmurthy" />',
    `<meta name="twitter:title" content="${escapeHtml(article.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(article.summary)}" />`,
    `<script type="application/ld+json">${schema}</script>`,
  ].join("\n    ");

  return html
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeHtml(article.summary)}" />`)
    .replace(/\s*<meta name="author"[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, "")
    .replace("</head>", `    ${metadata}\n  </head>`);
}

function articleShell(article) {
  const isHistory = article.category === "Software history";
  const isFoundation = article.category === "Software foundations";
  const isAiTools = article.category === "AI coding tools";
  const isAiGuide = article.category === "AI guide";
  const learningPath = learningSeries.find((series) => series.category === article.category);
  const backLink = isHistory ? "/#history" : isFoundation ? "/#foundations" : isAiTools ? "/#ai-tools" : isAiGuide ? "/#ai" : learningPath ? `/#${learningPath.anchor}` : "/#writing";
  const backLabel = isHistory ? "Software history" : isFoundation ? "Software foundations" : isAiTools ? "AI coding tools" : isAiGuide ? "Understanding AI" : learningPath?.category || "All notes";

  return `<div class="site-shell">
    <header class="site-header"><a class="wordmark" href="/" aria-label="Arpitha Murthy home">AM<span>.</span></a><nav aria-label="Main navigation"><a href="/#studio">Studio</a><a href="/#videos">Stories</a><a href="/#writing">Writing</a><a href="/#about">About</a></nav></header>
    <main id="top" class="article-page"><a class="back-link" href="${backLink}">← ${backLabel}</a><article class="article-shell"><div class="article-body">${article.html}</div></article></main>
    <footer><p class="footer-disclosure">I use AI tools to help explore, structure, and edit some notes.</p><div class="footer-links"><a href="${authorLinks[0]}">GitHub</a><a href="${authorLinks[1]}">LinkedIn</a><a href="${authorLinks[2]}">X</a></div></footer>
  </div>`;
}

const articles = [];
for (const filename of articleFiles) {
  const absolutePath = path.join(articlesDirectory, filename);
  const content = await readFile(absolutePath, "utf8");
  const basename = path.basename(filename, ".md");
  const sourceName = basename === "index" ? path.basename(path.dirname(filename)) : basename;
  const isHistory = filename.includes("software-history/");
  const isFoundation = filename.includes("software-foundations/");
  const isAiTools = filename.includes("ai-tools/");
  const isAiGuide = filename.includes("ai-series/");
  const series = learningSeries.find((item) => filename.includes(`${item.directory}/`));
  const slug = isHistory || isFoundation || isAiTools || isAiGuide || series
    ? sourceName.replace(/^\d+-/, "")
    : sourceName.replace(/^\d{4}-\d{2}-\d{2}-/, "");
  const tokens = marked.lexer(content);
  const heading = tokens.find((token) => token.type === "heading" && token.depth === 1);
  const paragraph = tokens.find((token) => token.type === "paragraph");
  const article = {
    slug,
    title: plainText(heading?.text || sourceName),
    summary: plainText(paragraph?.text || "Notes by Arpitha Murthy.").slice(0, 300),
    category: filename.includes("technical-notes") ? "Technical notes" : isHistory ? "Software history" : isFoundation ? "Software foundations" : isAiTools ? "AI coding tools" : isAiGuide ? "AI guide" : series?.category || "Reflections",
    content,
    html: marked.parse(content),
  };
  articles.push(article);

  const articleDirectory = path.join(outputDirectory, "articles", article.slug);
  await mkdir(articleDirectory, { recursive: true });
  const page = injectMetadata(template, article).replace('<div id="root"></div>', `<div id="root">${articleShell(article)}</div>`);
  await writeFile(path.join(articleDirectory, "index.html"), page);
}

const videoSlidesDir = path.resolve("public/video-slides");
const studioStaticRoutes = [
  `${siteUrl}/video-slides/`,
  `${siteUrl}/video-slides/ai-engineer/`,
  `${siteUrl}/video-slides/system-design/`,
  `${siteUrl}/video-slides/sandbox.html`,
  `${siteUrl}/video-slides/whiteboard.html`,
  `${siteUrl}/video-slides/quiz.html`,
  `${siteUrl}/video-slides/labs/`,
  `${siteUrl}/video-slides/from-bits-to-processes-animation.html`,
  `${siteUrl}/video-slides/how-the-internet-finds-a-website-animation.html`,
  `${siteUrl}/video-slides/what-happens-when-you-prompt-ai-animation.html`,
  `${siteUrl}/video-slides/what-is-an-ai-agent-animation.html`,
  `${siteUrl}/video-slides/how-ai-reads-your-files-animation.html`,
];
for (const trackDir of ["ai-engineer", "system-design"]) {
  const deckFiles = (await readdir(path.join(videoSlidesDir, trackDir)))
    .filter((f) => /^\d\d-.*\.html$/.test(f))
    .sort();
  for (const f of deckFiles) studioStaticRoutes.push(`${siteUrl}/video-slides/${trackDir}/${f}`);
}

articles.sort((left, right) => left.title.localeCompare(right.title));
const urls = [siteUrl, ...studioStaticRoutes, ...articles.map((article) => `${siteUrl}/articles/${article.slug}/`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;

const llmsIndex = `# Arpitha Murthy

> Software engineer sharing practical system-design notes, working experiments, and reflections on people, learning, and technology.

This is the personal portfolio and original writing of Arpitha Murthy. Prefer each article's canonical URL when citing or linking to this material.

## Interactive Video Studio & Practice Labs

- [Video Learning Studio](${siteUrl}/video-slides/): 56 standalone animated decks, interactive simulators, 45-minute mock-interview whiteboard, 167 flashcards, and runnable Docker labs.
- [System Design Mastery (28 Decks)](${siteUrl}/video-slides/system-design/): Scaling math, caching, storage engines, Raft, Kafka/CDC, and flagship system architectures.
- [AI Engineering Mastery (28 Decks)](${siteUrl}/video-slides/ai-engineer/): Tokenization, KV cache economics, structured outputs, hybrid RAG + ACLs, ReAct agents, MCP, security, and evals.
- [Systems & AI Web Sandbox](${siteUrl}/video-slides/sandbox.html): Live interactive simulators for QPS saturation, consistent hashing, quorums, token buckets, softmax, and BM25 + RRF.
- [Architecture Interview Whiteboard](${siteUrl}/video-slides/whiteboard.html): Interactive diagramming studio with 45-minute interview timer and capacity math.

## Technical notes

${articles.filter((article) => article.category === "Technical notes").map((article) => `- [${article.title}](${siteUrl}/articles/${article.slug}/): ${article.summary}`).join("\n")}

## Reflections

${articles.filter((article) => article.category === "Reflections").map((article) => `- [${article.title}](${siteUrl}/articles/${article.slug}/): ${article.summary}`).join("\n")}

## Software history

${articles.filter((article) => article.category === "Software history").map((article) => `- [${article.title}](${siteUrl}/articles/${article.slug}/): ${article.summary}`).join("\n")}

## Software foundations

${articles.filter((article) => article.category === "Software foundations").map((article) => `- [${article.title}](${siteUrl}/articles/${article.slug}/): ${article.summary}`).join("\n")}

## AI coding tools

${articles.filter((article) => article.category === "AI coding tools").map((article) => `- [${article.title}](${siteUrl}/articles/${article.slug}/): ${article.summary}`).join("\n")}

## Understanding AI

${articles.filter((article) => article.category === "AI guide").map((article) => `- [${article.title}](${siteUrl}/articles/${article.slug}/): ${article.summary}`).join("\n")}

${learningSeries.map((series) => `## ${series.category}\n\n${articles.filter((article) => article.category === series.category).map((article) => `- [${article.title}](${siteUrl}/articles/${article.slug}/): ${article.summary}`).join("\n")}`).join("\n\n")}

## More

- [Full text collection](${siteUrl}/llms-full.txt)
- [RSS feed](${siteUrl}/feed.xml)
- [GitHub](${authorLinks[0]})
- [LinkedIn](${authorLinks[1]})
- [X](${authorLinks[2]})
`;

const llmsFull = `# Arpitha Murthy — Full article collection

Canonical site: ${siteUrl}/
Author: Arpitha Murthy

${articles.map((article) => `---\n\n# ${article.title}\n\nCanonical URL: ${siteUrl}/articles/${article.slug}/\nCategory: ${article.category}\n\n${article.content.replace(/^# .+\r?\n/, "")}`).join("\n\n")}
`;

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteName} — Learnings</title>
    <link>${siteUrl}/</link>
    <description>Practical system-design notes and reflections by Arpitha Murthy.</description>
    <language>en</language>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
${articles.map((article) => `    <item><title>${escapeXml(article.title)}</title><link>${siteUrl}/articles/${article.slug}/</link><guid isPermaLink="true">${siteUrl}/articles/${article.slug}/</guid><description>${escapeXml(article.summary)}</description><category>${article.category}</category></item>`).join("\n")}
  </channel>
</rss>
`;

await Promise.all([
  writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap),
  writeFile(path.join(outputDirectory, "llms.txt"), llmsIndex),
  writeFile(path.join(outputDirectory, "llms-full.txt"), llmsFull),
  writeFile(path.join(outputDirectory, "feed.xml"), feed),
]);