import { access, appendFile, copyFile, mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const queueFile = path.join(root, ".github/article-queue.json");
const queueRoot = path.join(root, "article-queue");
const articlesRoot = path.join(root, "src/articles");
const dryRun = process.argv.includes("--dry-run");

function resolveRepoPath(relativePath) {
  if (typeof relativePath !== "string" || path.isAbsolute(relativePath)) {
    throw new Error(`Queue path must be a relative repository path: ${relativePath}`);
  }
  const resolved = path.resolve(root, relativePath);
  const fromRoot = path.relative(root, resolved);
  if (fromRoot === ".." || fromRoot.startsWith(`..${path.sep}`) || path.isAbsolute(fromRoot)) {
    throw new Error(`Queue path escapes the repository: ${relativePath}`);
  }
  return resolved;
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

async function readAndValidateItem(item) {
  const source = resolveRepoPath(item.source);
  const destination = resolveRepoPath(item.destination);
  const guide = resolveRepoPath(item.guide);

  if (!source.startsWith(`${queueRoot}${path.sep}`)) {
    throw new Error(`Article source must be inside article-queue: ${item.source}`);
  }
  if (!destination.startsWith(`${articlesRoot}${path.sep}`) || !guide.startsWith(`${articlesRoot}${path.sep}`)) {
    throw new Error("Article destination and guide must be inside src/articles.");
  }
  const episodeTitle = item.episodeTitle || item.title;
  if (!item.destination.endsWith("/index.md") || !/^\d{2}$/.test(item.episode) || !item.title || !episodeTitle) {
    throw new Error(`Invalid queue metadata for ${item.source}`);
  }

  const content = await readFile(source, "utf8");
  const guideContent = await readFile(guide, "utf8");
  const h1 = content.match(/^# (.+)$/m)?.[1];
  if (h1 !== item.title || (content.match(/^# /gm) || []).length !== 1) {
    throw new Error(`Article heading must be one H1 matching the queued title: ${item.source}`);
  }

  const episodeHeading = `### Episode ${item.episode} — ${episodeTitle}`;
  if (guideContent.split(episodeHeading).length !== 2) {
    throw new Error(`Expected exactly one matching episode heading in ${item.guide}`);
  }
  if (await exists(destination)) {
    throw new Error(`Article destination already exists: ${item.destination}`);
  }

  return { source, destination, guide, content, guideContent, episodeHeading, episodeTitle, slug: path.basename(path.dirname(destination)).replace(/^\d+-/, "") };
}

async function writeGitHubOutput(values) {
  if (!process.env.GITHUB_OUTPUT) return;
  const delimiter = `article_${process.pid}_${Date.now()}`;
  const output = [
    `available<<${delimiter}`,
    "true",
    delimiter,
    `title<<${delimiter}`,
    values.title,
    delimiter,
    "",
  ].join("\n");
  await appendFile(process.env.GITHUB_OUTPUT, output);
}

const queue = JSON.parse(await readFile(queueFile, "utf8"));
if (!Array.isArray(queue.items)) {
  throw new Error("Article queue must contain an items array.");
}

const validated = [];
const destinations = new Set();
for (const item of queue.items) {
  const article = await readAndValidateItem(item);
  if (destinations.has(item.destination)) {
    throw new Error(`Duplicate article destination: ${item.destination}`);
  }
  destinations.add(item.destination);
  validated.push({ item, article });
}

if (validated.length === 0) {
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, "available=false\n");
  console.log("The article queue is empty; no pull request will be created.");
} else if (dryRun) {
  console.log(JSON.stringify({ queued: validated.length, next: validated[0].item.title, destination: validated[0].item.destination }, null, 2));
} else {
  const { item, article } = validated[0];
  const updatedGuide = article.guideContent.replace(
    article.episodeHeading,
    `### Episode ${item.episode} — [${article.episodeTitle}](/articles/${article.slug}/)`,
  );
  await mkdir(path.dirname(article.destination), { recursive: true });
  await copyFile(article.source, article.destination);
  await writeFile(article.guide, updatedGuide);
  await unlink(article.source);
  await writeFile(queueFile, `${JSON.stringify({ items: queue.items.slice(1) }, null, 2)}\n`);
  await writeGitHubOutput({ title: item.title });
  console.log(`Prepared "${item.title}" (${validated.length - 1} queued after this article).`);
}
