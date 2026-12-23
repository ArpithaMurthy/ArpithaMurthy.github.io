import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Link2,
  Moon,
  Search,
  Share2,
  Sun,
} from "lucide-react";
import { createRoot } from "react-dom/client";
import { marked } from "marked";
import articlesIndex from "./articles-index.json";
import { siteConfig } from "./siteConfig";
import "./styles.css";

const navItems = [
  { label: "Studio", id: "studio" },
  { label: "Stories", id: "videos" },
  { label: "Writing", id: "writing" },
  { label: "About", id: "about" },
];

const videoStories = [
  {
    title: "What Happens When You Tap Send?",
    description: "Follow a simple “Hi” from your phone through software, hardware, and networks.",
    file: "from-bits-to-processes-animation.html",
  },
  {
    title: "How Does the Internet Find a Website?",
    description: "See how DNS, routers, and your browser work together to find and load a page.",
    file: "how-the-internet-finds-a-website-animation.html",
  },
  {
    title: "What Happens When You Prompt an AI?",
    description: "Follow a prompt as it becomes tokens, a prediction, and a response.",
    file: "what-happens-when-you-prompt-ai-animation.html",
  },
  {
    title: "What Is an AI Agent?",
    description: "Explore how an AI agent uses a goal, tools, and feedback to take steps.",
    file: "what-is-an-ai-agent-animation.html",
  },
  {
    title: "Why AI Forgets — And How It Reads Your Files",
    description: "Understand context limits, file search, and how retrieved information helps AI answer.",
    file: "how-ai-reads-your-files-animation.html",
  },
];

const masteryTracks = [
  {
    tag: "SYSTEM DESIGN · 28 DECKS",
    title: "System Design Mastery",
    description: "420 animated slides covering scaling math, caching, B+Trees vs LSM, Raft consensus, Kafka/CDC, URL shortener, WhatsApp, Feed, Uber H3, and Payment Ledgers.",
    href: "video-slides/system-design/",
    cta: "Open 28 decks",
  },
  {
    tag: "AI ENGINEERING · 28 DECKS",
    title: "AI Engineering Mastery",
    description: "415 animated slides covering transformers, KV cache VRAM, reasoning APIs, quantization, strict schemas, hybrid RAG + ACLs, ReAct agents, MCP, LoRA, security, and evals.",
    href: "video-slides/ai-engineer/",
    cta: "Open 28 decks",
  },
  {
    tag: "INTERACTIVE SANDBOX · 6 LABS",
    title: "Systems & AI Web Sandbox",
    description: "Turn up traffic to 100k QPS until the DB saturates, explore Consistent Hashing virtual nodes, break (N, W, R) Quorums, and tune LLM Softmax & Hybrid BM25+RRF live.",
    href: "video-slides/sandbox.html",
    cta: "Launch simulator",
  },
  {
    tag: "WHITEBOARD + 45M COACH",
    title: "Architecture Whiteboard",
    description: "Drag-and-drop system blocks, wire animated arrows, freehand sketch, run QPS capacity math, and practice with a 45-minute mock interview timer.",
    href: "video-slides/whiteboard.html",
    cta: "Open whiteboard",
  },
  {
    tag: "167 SENIOR Q&As · 60S TIMER",
    title: "Interview Defense Drill",
    description: "Test active recall with 167 real senior/staff interview questions, a 60-second spoken countdown timer, scratchpad, and mastery tracking.",
    href: "video-slides/quiz.html",
    cta: "Start 60s drill",
  },
  {
    tag: "DOCKER · SQL · PYTHON",
    title: "Runnable Companion Labs",
    description: "Local Postgres + pgvector + Redis stack with hands-on MVCC locks, atomic Redis Lua rate limiting, pgvector 0.8 RRF SQL, bounded ReAct agents, and eval runners.",
    href: "video-slides/labs/",
    cta: "Open lab files",
  },
];

const learningSeries = [
  {
    key: "systems",
    category: "systems",
    guideSlug: "software-engineering-and-systems",
    anchor: "systems-path",
    title: "Software Engineering & Systems",
    kicker: "From code to dependable systems",
    description: "Operating systems, databases, networks, distributed systems, and the engineering practices that make services dependable.",
  },
  {
    key: "aiApplications",
    category: "aiApplications",
    guideSlug: "ai-applications-engineering",
    anchor: "ai-applications-path",
    title: "AI Applications Engineering",
    kicker: "From model capability to useful product",
    description: "Data and retrieval, tool use, evaluation, safety, deployment, and operations to keep AI products reliable.",
  },
  {
    key: "aiFoundations",
    category: "aiFoundations",
    guideSlug: "ai-foundations",
    anchor: "ai-foundations-path",
    title: "AI Foundations",
    kicker: "The ideas behind learning systems",
    description: "Probability, statistics, optimization, neural networks, language models, reinforcement learning, and evaluation.",
  },
  {
    key: "cybersecurity",
    category: "cybersecurity",
    guideSlug: "cybersecurity",
    anchor: "cybersecurity-path",
    title: "Cybersecurity",
    kicker: "Reason about risk; build defenses",
    description: "Security principles, threat modeling, identity, secure software, network/cloud defense, and incident response.",
  },
  {
    key: "cryptography",
    category: "cryptography",
    guideSlug: "cryptography",
    anchor: "cryptography-path",
    title: "Cryptography",
    kicker: "The science of security properties",
    description: "Symmetric and public-key primitives, signatures, key management, secure protocols, and post-quantum cryptography.",
  },
];

const writingTabs = [
  { key: "paths", label: "Learning paths" },
  { key: "notes", label: "Notes & reflections" },
  { key: "history", label: "Software history" },
  { key: "foundations", label: "Foundations" },
  { key: "ai-tools", label: "AI coding agents" },
  { key: "ai", label: "Understanding AI" },
];

const HASH_TO_TAB = {
  "#paths": "paths",
  "#systems-path": "paths",
  "#ai-applications-path": "paths",
  "#ai-foundations-path": "paths",
  "#cybersecurity-path": "paths",
  "#cryptography-path": "paths",
  "#notes": "notes",
  "#history": "history",
  "#foundations": "foundations",
  "#ai-tools": "ai-tools",
  "#ai": "ai",
  "#writing": "paths",
};

const lazyArticleLoaders = import.meta.glob("./articles/**/*.md", { query: "?raw", import: "default" });

function getArticleSlug() {
  return window.location.pathname.match(/^\/articles\/([^/]+)\/?$/)?.[1] || null;
}

function renderArticle(content) {
  const tokens = marked.lexer(content);
  marked.walkTokens(tokens, (token) => {
    if (token.type === "image" && !/^(https?:)?\/\//.test(token.href)) {
      token.href = `${import.meta.env.BASE_URL}${token.href.replace(/^\//, "")}`;
    }
  });
  return marked.parser(tokens);
}

function useCloudflareAnalytics(token) {
  useEffect(() => {
    if (!token || document.querySelector("script[data-cf-beacon]")) return;
    const script = document.createElement("script");
    script.defer = true;
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.dataset.cfBeacon = JSON.stringify({ token });
    document.body.appendChild(script);
    return () => script.remove();
  }, [token]);
}

function ShareRail({ shareTitle, shareUrl }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
      ta.style.cssText = "position:fixed;top:-9999px;";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  async function handleNativeShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: "Interactive System Design & AI Engineering decks, sandboxes, and notes:",
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or unsupported; fallback to copy
      }
    }
    handleCopy();
  }

  const xUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`;
  const liUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

  return (
    <aside className="share-rail" aria-label="Share this page">
      <button type="button" className="share-btn share-primary" onClick={handleNativeShare} title="Share page" aria-label="Share page">
        <Share2 size={16} aria-hidden="true" />
        <span className="share-label">Share</span>
      </button>
      <button type="button" className="share-btn" onClick={handleCopy} title={copied ? "Link copied!" : "Copy link"} aria-label="Copy link">
        {copied ? <Check size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}
        <span className="share-label">{copied ? "Copied" : "Copy"}</span>
      </button>
      <a className="share-btn" href={xUrl} target="_blank" rel="noreferrer" title="Share on X" aria-label="Share on X">
        <span className="share-x" aria-hidden="true">𝕏</span>
        <span className="share-label">Post</span>
      </a>
      <a className="share-btn" href={liUrl} target="_blank" rel="noreferrer" title="Share on LinkedIn" aria-label="Share on LinkedIn">
        <span className="share-x" aria-hidden="true">in</span>
        <span className="share-label">LinkedIn</span>
      </a>
      {copied && <span className="share-toast" role="status">Link copied!</span>}
    </aside>
  );
}

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const [articleSlug] = useState(getArticleSlug);
  const [articleContent, setArticleContent] = useState("");
  const [activeTab, setActiveTab] = useState(() => HASH_TO_TAB[window.location.hash] || "paths");
  const [expandedPaths, setExpandedPaths] = useState({});
  const [query, setQuery] = useState("");
  const [showCreatorTools, setShowCreatorTools] = useState(false);

  useCloudflareAnalytics(siteConfig.cloudflareAnalyticsToken);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  useEffect(() => {
    function syncHashTab() {
      const targetTab = HASH_TO_TAB[window.location.hash];
      if (targetTab) {
        setActiveTab(targetTab);
        document.getElementById("writing")?.scrollIntoView({ behavior: "smooth" });
      }
    }
    window.addEventListener("hashchange", syncHashTab);
    return () => window.removeEventListener("hashchange", syncHashTab);
  }, []);

  const selectedArticle = articlesIndex.find((article) => article.slug === articleSlug);

  useEffect(() => {
    document.title = selectedArticle ? `${selectedArticle.title} | ${siteConfig.name}` : `${siteConfig.name} | Systems & AI Studio`;
    const description = selectedArticle?.summary || "Visual System Design & AI Engineering decks, live sandboxes, whiteboard practice, and notes by Arpitha Murthy.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [selectedArticle]);

  useEffect(() => {
    if (!selectedArticle) return;
    let active = true;
    const loader = lazyArticleLoaders[selectedArticle.key];
    if (loader) {
      loader().then((raw) => { if (active) setArticleContent(raw); });
    }
    return () => { active = false; };
  }, [selectedArticle]);

  const historyArticles = useMemo(() => articlesIndex.filter((a) => a.category === "history"), []);
  const historyEpisodes = useMemo(() => historyArticles.filter((a) => a.slug !== "software-history").sort((a, b) => a.sequence - b.sequence), [historyArticles]);
  const foundationArticles = useMemo(() => articlesIndex.filter((a) => a.category === "foundations"), []);
  const foundationEpisodes = useMemo(() => foundationArticles.filter((a) => a.slug !== "software-foundations").sort((a, b) => a.sequence - b.sequence), [foundationArticles]);
  const toolArticles = useMemo(() => articlesIndex.filter((a) => a.category === "tools"), []);
  const toolEpisodes = useMemo(() => toolArticles.filter((a) => a.slug !== "ai-coding-tools").sort((a, b) => a.sequence - b.sequence), [toolArticles]);
  const aiArticles = useMemo(() => articlesIndex.filter((a) => a.category === "ai"), []);
  const aiEpisodes = useMemo(() => aiArticles.filter((a) => a.slug !== "understanding-ai").sort((a, b) => a.sequence - b.sequence), [aiArticles]);

  const learningSeriesForArticle = learningSeries.find((s) => s.category === selectedArticle?.category);
  const isSeriesArticle = ["history", "foundations", "tools", "ai", ...learningSeries.map((s) => s.category)].includes(selectedArticle?.category);
  const seriesGuideSlug = {
    history: "software-history",
    foundations: "software-foundations",
    tools: "ai-coding-tools",
    ai: "understanding-ai",
  }[selectedArticle?.category] || learningSeriesForArticle?.guideSlug;

  const categoryArticles = selectedArticle
    ? isSeriesArticle
      ? articlesIndex.filter((a) => a.category === selectedArticle.category && a.slug !== seriesGuideSlug).sort((a, b) => a.sequence - b.sequence)
      : articlesIndex.filter((a) => a.category === selectedArticle.category)
    : [];
  const selectedArticleIndex = categoryArticles.findIndex((a) => a.slug === articleSlug);
  const previousArticle = isSeriesArticle
    ? selectedArticle?.slug === seriesGuideSlug || selectedArticleIndex <= 0 ? null : categoryArticles[selectedArticleIndex - 1]
    : categoryArticles.length > 1 ? categoryArticles[(selectedArticleIndex - 1 + categoryArticles.length) % categoryArticles.length] : null;
  const nextArticle = isSeriesArticle
    ? selectedArticle?.slug === seriesGuideSlug ? categoryArticles[0] || null : categoryArticles[selectedArticleIndex + 1] || null
    : categoryArticles.length > 1 ? categoryArticles[(selectedArticleIndex + 1) % categoryArticles.length] : null;

  const articleBackLink = {
    history: "/#history",
    foundations: "/#foundations",
    tools: "/#ai-tools",
    ai: "/#ai",
  }[selectedArticle?.category] || (learningSeriesForArticle ? `/#${learningSeriesForArticle.anchor}` : "/#writing");
  const articleBackLabel = {
    history: "Software history",
    foundations: "Software foundations",
    tools: "AI coding tools",
    ai: "Understanding AI",
  }[selectedArticle?.category] || learningSeriesForArticle?.title || "All writing";

  const normalizedQuery = query.trim().toLowerCase();
  const filteredArticles = useMemo(() => {
    if (!normalizedQuery) return [];
    return articlesIndex.filter((a) =>
      a.title.toLowerCase().includes(normalizedQuery) || a.summary.toLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const seriesMetaByTab = {
    history: {
      kicker: "A story in episodes",
      title: "The story of software",
      description: "How instructions moved from mechanical gears into memory, networks, and natural language.",
      guide: historyArticles.find((a) => a.slug === "software-history"),
      episodes: historyEpisodes,
    },
    foundations: {
      kicker: "The hidden work beneath an app",
      title: "How software learned to work",
      description: "Three human-centered stories about compilers, operating systems, and structured data.",
      guide: foundationArticles.find((a) => a.slug === "software-foundations"),
      episodes: foundationEpisodes,
    },
    "ai-tools": {
      kicker: "A practical field guide",
      title: "AI coding agents",
      description: "Compare workflows, auth, safety, and durable habits across modern AI coding CLIs.",
      guide: toolArticles.find((a) => a.slug === "ai-coding-tools"),
      episodes: toolEpisodes,
    },
    ai: {
      kicker: "A guide to enduring questions",
      title: "Understanding AI",
      description: "How AI systems learn, generate, fail, and where human responsibility stays essential.",
      guide: aiArticles.find((a) => a.slug === "understanding-ai"),
      episodes: aiEpisodes,
    },
  };

  const currentUrl = typeof window !== "undefined" ? window.location.href : "https://arpithamurthy.github.io/";
  const currentShareTitle = selectedArticle ? `${selectedArticle.title} — ${siteConfig.name}` : "Arpitha Murthy · Visual System Design & AI Engineering Studio";

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Arpitha Murthy home">AM<span>.</span></a>
        <nav aria-label="Main navigation">
          {navItems.map((item) => <a key={item.id} href={`/#${item.id}`}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label="Toggle color theme"
            title="Toggle color theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </header>

      <nav className="mobile-nav" aria-label="Quick section links">
        {navItems.map((item) => <a key={item.id} href={`/#${item.id}`}>{item.label}</a>)}
      </nav>

      <ShareRail shareTitle={currentShareTitle} shareUrl={currentUrl} />

      {selectedArticle ? (
        <main id="top" className="article-page">
          <a className="back-link" href={articleBackLink}>← {articleBackLabel}</a>
          <article className="article-shell">
            {selectedArticle.date && <p className="article-date">{selectedArticle.date}</p>}
            {articleContent ? (
              <div className="article-body" dangerouslySetInnerHTML={{ __html: renderArticle(articleContent) }} />
            ) : (
              <p className="article-loading">Loading article…</p>
            )}
            <nav className="article-pagination" aria-label="Article navigation">
              {previousArticle ? (
                <a className="article-pagination-link article-pagination-previous" href={`/articles/${previousArticle.slug}/`}>
                  <ChevronLeft size={18} aria-hidden="true" />
                  <span><small>Previous</small>{previousArticle.title}</span>
                </a>
              ) : <span />}
              <a className="article-pagination-all" href={articleBackLink}>{articleBackLabel}</a>
              {nextArticle ? (
                <a className="article-pagination-link article-pagination-next" href={`/articles/${nextArticle.slug}/`}>
                  <span><small>Next</small>{nextArticle.title}</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </a>
              ) : <span />}
            </nav>
          </article>
        </main>
      ) : (
        <main id="top">
          <section className="hero section-grid" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow">Open Engineering Studio · Built for Visual Learners</p>
              <h1 id="hero-title">Hello, I’m <em>Arpitha.</em></h1>
              <p className="hero-intro">
                I’ve been building software since 2016, including as a Senior Software Engineer at Microsoft, where we won a global Microsoft grand prize for building "Digital agent workers" with identity. Here, I share the visual mental models, failure modes, and interactive simulators I wish I’d had along the way—across software, systems, AI, and new areas I explore next.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={`${import.meta.env.BASE_URL}video-slides/`}>
                  Enter Video Studio <ArrowUpRight size={17} />
                </a>
                <a className="button button-outline" href={`${import.meta.env.BASE_URL}video-slides/whiteboard.html`}>
                  Practice Whiteboard <ArrowUpRight size={17} />
                </a>
                <a className="text-link" href="#studio">Explore tracks <span>↓</span></a>
              </div>
            </div>
            <div className="hero-aside" aria-label="Curriculum scale and quick launch">
              <div className="aside-index" aria-hidden="true">AM</div>
              <div className="aside-card">
                <p className="card-label">Open Engineering Studio</p>
                <ul className="card-values">
                  <li>First principles.</li>
                  <li>Real code &amp; math.</li>
                  <li>Production-tested.</li>
                </ul>
                <div className="hero-quick-links">
                  <a className="quick-pill" href={`${import.meta.env.BASE_URL}video-slides/foundations/`}>Foundations (Start Here) →</a>
                  <a className="quick-pill" href={`${import.meta.env.BASE_URL}video-slides/system-design/`}>System Design →</a>
                  <a className="quick-pill" href={`${import.meta.env.BASE_URL}video-slides/ai-engineer/`}>AI Engineering →</a>
                </div>
                <div className="hero-aside-meta">
                  <span>Visual Decks</span><span>·</span><span>Live Simulators</span><span>·</span><span>Interview Drills</span>
                </div>
              </div>
            </div>
          </section>

          <section id="studio" className="studio-section section-rule" aria-labelledby="studio-title">
            <div className="studio-header">
              <div>
                <p className="history-kicker">Interactive Video &amp; Practice Studio</p>
                <h2 id="studio-title">Systems &amp; AI, <span>Built to Practice</span></h2>
              </div>
              <p className="studio-sub">
                Start with a full 28-deck video series, experiment in live traffic &amp; RAG simulators, or test yourself with a 45-minute mock interview whiteboard.
              </p>
            </div>
            <div className="studio-grid">
              {masteryTracks.map((item) => (
                <a className="studio-card" href={`${import.meta.env.BASE_URL}${item.href}`} key={item.href}>
                  <span className="studio-tag">{item.tag}</span>
                  <h3 className="studio-card-title">{item.title}</h3>
                  <p className="studio-card-desc">{item.description}</p>
                  <span className="studio-card-link">{item.cta} <ArrowUpRight size={15} aria-hidden="true" /></span>
                </a>
              ))}
            </div>
          </section>

          <section id="videos" className="video-stories section-rule" aria-labelledby="videos-title">
            <div className="video-stories-content">
              <div className="video-stories-intro">
                <p className="history-kicker">Bite-sized visual explainers</p>
                <h2 id="videos-title">Animated stories</h2>
                <p>Short, story-first presentations explaining what happens behind everyday software, networks, and AI prompts.</p>
              </div>
              <div className="video-story-grid">
                {videoStories.map((story, index) => (
                  <a className="video-story-card" href={`${import.meta.env.BASE_URL}video-slides/${story.file}`} key={story.file}>
                    <span className="video-story-number">STORY {String(index + 1).padStart(2, "0")}</span>
                    <span className="video-story-title">{story.title}</span>
                    <span className="video-story-description">{story.description}</span>
                    <span className="video-story-link">Open presentation <ArrowUpRight size={16} aria-hidden="true" /></span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section id="writing" className="writing-hub section-rule" aria-labelledby="writing-title">
            <div className="writing-head">
              <div>
                <p className="history-kicker">Reading Library · {articlesIndex.length} Articles &amp; Guides</p>
                <h2 id="writing-title"><BookOpen size={24} className="inline-icon" aria-hidden="true" /> Writing &amp; Learning Paths</h2>
              </div>
              <label className="writing-search" aria-label="Filter articles">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search notes, systems, AI, security…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
            </div>

            {!normalizedQuery && (
              <div className="tab-bar" role="tablist" aria-label="Writing collections">
                {writingTabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.key}
                    className={`tab-pill${activeTab === tab.key ? " is-active" : ""}`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {normalizedQuery ? (
              <div className="search-results">
                <p className="search-meta">{filteredArticles.length} matching {filteredArticles.length === 1 ? "article" : "articles"}</p>
                <div className="learning-list">
                  {filteredArticles.map((article) => (
                    <a className="learning-note" href={`/articles/${article.slug}/`} key={article.slug}>
                      <span>{article.title}</span>
                      <ArrowUpRight size={17} />
                    </a>
                  ))}
                </div>
              </div>
            ) : activeTab === "paths" ? (
              <div className="path-cards">
                {learningSeries.map((series) => {
                  const seriesArticles = articlesIndex.filter((a) => a.category === series.category);
                  const guide = seriesArticles.find((a) => a.slug === series.guideSlug);
                  const episodes = seriesArticles.filter((a) => a.slug !== series.guideSlug).sort((a, b) => a.sequence - b.sequence);
                  const isOpen = Boolean(expandedPaths[series.key]);
                  return (
                    <article className="path-card" id={series.anchor} key={series.key}>
                      <p className="history-kicker">{series.kicker}</p>
                      <h3>{series.title}</h3>
                      <p className="path-card-desc">{series.description}</p>
                      <div className="path-card-actions">
                        {guide && (
                          <a className="history-guide-link" href={`/articles/${guide.slug}/`}>
                            Complete roadmap <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        )}
                        {episodes.length > 0 && (
                          <button
                            type="button"
                            className="path-toggle-inline"
                            aria-expanded={isOpen}
                            onClick={() => setExpandedPaths((prev) => ({ ...prev, [series.key]: !prev[series.key] }))}
                          >
                            {isOpen ? "Hide episodes" : `${episodes.length} ${episodes.length === 1 ? "article" : "articles"}`}
                            <ChevronDown size={15} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                      {isOpen && (
                        <ul className="compact-episode-list">
                          {episodes.map((ep) => (
                            <li key={ep.slug}>
                              <a href={`/articles/${ep.slug}/`}>
                                <span>{ep.title}</span>
                                <ArrowUpRight size={15} aria-hidden="true" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : activeTab === "notes" ? (
              <div className="notes-split">
                {[
                  {
                    key: "technical",
                    title: "Technical notes",
                    description: "Practical notes from understanding and building software.",
                    items: articlesIndex.filter((a) => a.category === "technical"),
                  },
                  {
                    key: "reflections",
                    title: "Reflections",
                    description: "Thoughts on people, learning, philosophy, and growth.",
                    items: articlesIndex.filter((a) => a.category === "reflections"),
                  },
                ].map((group) => (
                  <div className="notes-column" key={group.key}>
                    <h3>{group.title}</h3>
                    <p className="notes-col-desc">{group.description}</p>
                    <div className="learning-list">
                      {group.items.map((article) => (
                        <a className="learning-note" href={`/articles/${article.slug}/`} key={article.slug}>
                          <span>{article.title}</span>
                          <ArrowUpRight size={17} />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              (() => {
                const activeSeries = seriesMetaByTab[activeTab];
                if (!activeSeries) return null;
                return (
                  <div className="history-content">
                    <div className="history-intro">
                      <p className="history-kicker">{activeSeries.kicker}</p>
                      <h3>{activeSeries.title}</h3>
                      <p>{activeSeries.description}</p>
                      {activeSeries.guide && (
                        <a className="history-guide-link" href={`/articles/${activeSeries.guide.slug}/`}>
                          Start with the series guide <ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <ol className="history-episodes">
                      {activeSeries.episodes.map((ep) => (
                        <li key={ep.slug}>
                          <a href={`/articles/${ep.slug}/`}>
                            <span>{ep.title}</span>
                            <ArrowUpRight size={17} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                );
              })()
            )}
          </section>

          <section id="about" className="about section-rule" aria-labelledby="about-title">
            <div className="about-content">
              <h2 id="about-title">I’m interested in the space between <span>people, ideas,</span> and <span>technology.</span></h2>
              <div className="about-columns">
                <p>I like working through unclear problems until I can explain them simply and build something useful from them. Perpetually learning how to do it better.</p>
                <p>Outside work, I’m usually reading a book, listening to a podcast, watching a series, or spending time with family. I also tend to notice the small details that make products easier to use.</p>
              </div>
            </div>
          </section>

          <section className="connect section-rule" aria-labelledby="connect-title">
            <p className="eyebrow">Have a thought to share?</p>
            <h2 id="connect-title">Let’s learn something<br /><em>together.</em></h2>
            <div className="connect-actions">
              <a className="button button-primary" href={siteConfig.linkedin} target="_blank" rel="noreferrer">
                Find me on LinkedIn <ArrowUpRight size={17} />
              </a>
              <a className="button button-outline" href={`${import.meta.env.BASE_URL}video-slides/`}>
                Explore Video Studio <ArrowUpRight size={17} />
              </a>
            </div>
          </section>
        </main>
      )}

      <footer>
        <div className="footer-left">
          <p className="footer-disclosure">I use AI tools to help explore, structure, and edit some notes.</p>
          <button
            type="button"
            className="creator-toggle"
            aria-expanded={showCreatorTools}
            onClick={() => setShowCreatorTools((prev) => !prev)}
          >
            {showCreatorTools ? "Hide creator tools" : "Creator tools"}
          </button>
          {showCreatorTools && (
            <div className="creator-links">
              <a href={`${import.meta.env.BASE_URL}video-slides/shorts.html`}>Shorts Studio</a>
              <a href={`${import.meta.env.BASE_URL}video-slides/thumbnail-builder.html`}>Thumbnails</a>
              <a href={`${import.meta.env.BASE_URL}video-slides/system-design/youtube-pack.html`}>SD YT Pack</a>
              <a href={`${import.meta.env.BASE_URL}video-slides/ai-engineer/youtube-pack.html`}>AI YT Pack</a>
            </div>
          )}
        </div>
        <div className="footer-links">
          <a href="/feed.xml">RSS</a>
          <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
          <a href={siteConfig.x} target="_blank" rel="noreferrer">X <ArrowUpRight size={14} /></a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
