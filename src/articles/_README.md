# Article authoring

Each published article lives in its own folder. The folder name becomes the public URL slug.

```text
src/articles/
  technical-notes/
    exploring-example-system/
      index.md
      diagram.js          # Optional
  reflections/
    example-reflection/
      index.md
  software-history/
    01-example-episode/
      index.md
  software-foundations/
    software-foundations/
      index.md
      diagram.js
    01-example-episode/
      index.md
  ai-series/
    understanding-ai/
      index.md
    01-example-episode/
      index.md
  ai-tools/
    ai-coding-tools/
      index.md
    01-example-episode/
      index.md
  software-engineering-systems/
    software-engineering-and-systems/
      index.md
    01-example-episode/
      index.md
  ai-applications-engineering/
    ai-applications-engineering/
      index.md
    01-example-episode/
      index.md
  ai-foundations/
    ai-foundations/
      index.md
    01-example-episode/
      index.md
  cybersecurity/
    cybersecurity/
      index.md
    01-example-episode/
      index.md
  cryptography/
    cryptography/
      index.md
    01-example-episode/
      index.md
```

Templates remain at the category level and start with `_`, so the site does not publish them.

## Add an article

1. For a standalone article, create a lowercase, hyphenated folder under `technical-notes` or `reflections`. For a series, use a guide folder and numbered episode folders under `software-history`, `software-foundations`, `ai-series`, `ai-tools`, `software-engineering-systems`, `ai-applications-engineering`, `ai-foundations`, `cybersecurity`, or `cryptography`.
2. Copy the category `_template.md` into that folder as `index.md`.
3. Use one `#` heading and make the first paragraph a useful homepage summary.
4. Run `npm run dev`. The article appears at `/articles/<folder-name>/`. Series episodes should use a numeric prefix in their folder names to preserve reading order; the prefix is omitted from the public URL.

## Add generated diagrams

Add `diagram.js` beside `index.md`. The diagram `slug` controls the generated SVG filenames.

```js
export default {
  slug: "example-system",
  title: "Example system",
  concerns: "Security | accessibility | observability",
  reference: [
    ["Clients"],
    ["Identity and APIs"],
    ["Primary service", "Background workers"],
    ["Data and integrations"],
  ],
  implementation: [
    [["Web client", "React"]],
    [["Application API", "Node.js"]],
    [["Records", "PostgreSQL"], ["Jobs", "Worker queue"]],
  ],
};
```

Reference nodes are capability strings. Implementation nodes are `[capability, technology]` pairs. Omit `reference` or `implementation` when the article needs only one diagram.
Reference diagrams animate by default: data packets travel along the connectors and highlight each layer in sequence. Set `animate: false` to keep a reference diagram static. Motion is disabled when the viewer prefers reduced motion.

Reference generated files from `index.md`:

```html
<div class="article-diagram">
  <img src="/images/diagrams/example-system-reference.svg" alt="Reference architecture for an example system">
</div>

<div class="article-diagram">
  <img src="/images/diagrams/example-system-implementation.svg" alt="One possible implementation of an example system">
</div>
```

Run `npm run diagrams` to regenerate SVGs, or use `npm run dev` or `npm run build`, which regenerate them automatically. Generated SVG files belong in `public/images/diagrams`; do not edit them by hand.

## Daily article queue

The scheduled GitHub Actions workflow publishes at most one article per day from `.github/article-queue.json`. Drafts live under `article-queue/`, outside the published article tree. The workflow moves one draft into `src/articles/`, links its episode heading from the series guide, builds the site, and commits directly to `main`. An empty queue is a no-op.

Run `node scripts/prepare-daily-article.mjs --dry-run` to validate the queue and preview the next article without changing files. The daily schedule is 09:00 Asia/Singapore (01:00 UTC); GitHub Actions may start scheduled runs late during periods of high load.

The workflow uses `GITHUB_TOKEN` with `contents: write` to commit and `actions: write` to dispatch the existing Pages deployment workflow. The repository must allow the workflow to push to `main`; no daily review or merge is required.
