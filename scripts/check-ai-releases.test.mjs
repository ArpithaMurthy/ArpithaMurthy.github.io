import test from "node:test";
import assert from "node:assert/strict";
import { collectNewItems, parseAnthropicSitemap, parseRss, renderReport } from "./check-ai-releases.mjs";

test("parses RSS release posts and decodes encoded titles", () => {
  const items = parseRss(`<?xml version="1.0"?>
    <rss><channel><item>
      <title><![CDATA[Introducing Claude &amp; new tools]]></title>
      <link>https://example.com/claude-tools</link>
      <guid>release-1</guid>
      <pubDate>Tue, 15 Dec 2026 10:00:00 +0000</pubDate>
      <description><![CDATA[An AI feature &amp; API update.]]></description>
      <category><![CDATA[AI]]></category>
    </item></channel></rss>`, "Anthropic");

  assert.equal(items.length, 1);
  assert.equal(items[0].title, "Introducing Claude & new tools");
  assert.equal(items[0].id, "Anthropic:release-1");
  assert.equal(items[0].summary, "An AI feature & API update.");
});

test("only includes Anthropic news pages from its sitemap", () => {
  const items = parseAnthropicSitemap(`<?xml version="1.0"?>
    <urlset>
      <url><loc>https://www.anthropic.com/news</loc><lastmod>2026-12-15T10:00:00Z</lastmod></url>
      <url><loc>https://www.anthropic.com/news/claude-new-model</loc><lastmod>2026-12-15T10:00:00Z</lastmod></url>
      <url><loc>https://www.anthropic.com/about</loc><lastmod>2026-12-15T10:00:00Z</lastmod></url>
    </urlset>`);

  assert.equal(items.length, 1);
  assert.equal(items[0].title, "Anthropic News: Claude New Model");
  assert.equal(items[0].url, "https://www.anthropic.com/news/claude-new-model");
});

test("deduplicates previously seen items and separates release-like updates", () => {
  const now = new Date("2026-12-16T00:00:00Z");
  const items = [
    {
      id: "OpenAI:1",
      source: "OpenAI",
      title: "Introducing a new model",
      url: "https://example.com/model",
      publishedAt: "2026-12-15T20:00:00Z",
      summary: "A new model is available.",
      categories: [],
    },
    {
      id: "OpenAI:2",
      source: "OpenAI",
      title: "A research note about AI",
      url: "https://example.com/research",
      publishedAt: "2026-12-15T21:00:00Z",
      summary: "A research perspective.",
      categories: [],
    },
  ];
  const firstScan = collectNewItems(items, {}, now);
  const secondScan = collectNewItems(items, firstScan.state, now);

  assert.equal(firstScan.newItems.length, 2);
  assert.equal(secondScan.newItems.length, 0);
  assert.match(renderReport(firstScan.newItems, [], now), /Potential product releases and updates/);
  assert.match(renderReport(firstScan.newItems, [], now), /Other new AI posts to review/);
});
