import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";

const articlesDirectory = path.resolve("src/articles");
const outputPath = path.resolve("src/articles-index.json");
const featuredArticleSlugs = ["wellbeing", "software-history"];
const learningCategories = [
  "systems",
  "aiApplications",
  "aiFoundations",
  "cybersecurity",
  "cryptography",
];

function detectCategory(filePath) {
  const norm = filePath.replaceAll("\\", "/");
  if (norm.includes("/technical-notes/")) return "technical";
  if (norm.includes("/software-history/")) return "history";
  if (norm.includes("/software-foundations/")) return "foundations";
  if (norm.includes("/ai-tools/")) return "tools";
  if (norm.includes("/ai-series/")) return "ai";
  if (norm.includes("/software-engineering-systems/")) return "systems";
  if (norm.includes("/ai-applications-engineering/")) return "aiApplications";
  if (norm.includes("/ai-foundations/")) return "aiFoundations";
  if (norm.includes("/cybersecurity/")) return "cybersecurity";
  if (norm.includes("/cryptography/")) return "cryptography";
  return "reflections";
}

function plainText(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const files = (await readdir(articlesDirectory, { recursive: true }))
  .filter((f) => f.endsWith(".md") && !path.basename(f).startsWith("_"))
  .sort();

const index = [];
for (const filename of files) {
  const norm = filename.replaceAll("\\", "/");
  const absPath = path.join(articlesDirectory, filename);
  const content = await readFile(absPath, "utf8");
  const basename = path.basename(norm, ".md");
  const sourceName = basename === "index" ? path.basename(path.dirname(norm)) : basename;
  const category = detectCategory(`/${norm}`);
  const isSeries = ["history", "foundations", "tools", "ai", ...learningCategories].includes(category);
  const slug = isSeries
    ? sourceName.replace(/^\d+-/, "")
    : sourceName.replace(/^\d{4}-\d{2}-\d{2}-/, "");
  const datePrefix = sourceName.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  const tokens = marked.lexer(content);
  const heading = tokens.find((t) => t.type === "heading" && t.depth === 1);
  const paragraph = tokens.find((t) => t.type === "paragraph");

  index.push({
    key: `./articles/${norm}`,
    slug,
    category,
    sequence: Number(sourceName.match(/^\d+/)?.[0] || 0),
    title: plainText(heading?.text || sourceName),
    summary: plainText(paragraph?.text || "").slice(0, 220),
    date: datePrefix ? new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(`${datePrefix}T00:00:00`)) : "",
  });
}

index.sort((first, second) => {
  const fp = featuredArticleSlugs.indexOf(first.slug);
  const sp = featuredArticleSlugs.indexOf(second.slug);
  if (fp !== sp) {
    if (fp === -1) return 1;
    if (sp === -1) return -1;
    return fp - sp;
  }
  return second.date.localeCompare(first.date);
});

await writeFile(outputPath, `${JSON.stringify(index, null, 2)}\n`);
console.log(`Generated ${index.length} article index entries.`);
