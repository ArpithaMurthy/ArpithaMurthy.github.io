import React, { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight, Moon, Sun } from "lucide-react";
import { createRoot } from "react-dom/client";
import { marked } from "marked";
import { siteConfig } from "./siteConfig";
import "./styles.css";

const navItems = [
  { label: "About", id: "about" },
  { label: "Videos", id: "videos" },
  { label: "Notes", id: "notes" },
  { label: "Learning paths", id: "paths" },
  { label: "History", id: "history" },
  { label: "Foundations", id: "foundations" },
  { label: "AI", id: "ai" },
  { label: "AI tools", id: "ai-tools" },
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
const featuredArticleSlugs = ["wellbeing", "software-history"];
const learningSeries = [
  {
    key: "systems",
    category: "systems",
    guideSlug: "software-engineering-and-systems",
    anchor: "systems-path",
    title: "Software Engineering & Systems",
    kicker: "From code to dependable systems",
    description: "Build a deep mental model of operating systems, databases, networks, distributed systems, software design, and the engineering practices that make services dependable.",
  },
  {
    key: "aiApplications",
    category: "aiApplications",
    guideSlug: "ai-applications-engineering",
    anchor: "ai-applications-path",
    title: "AI Applications Engineering",
    kicker: "From model capability to useful product",
    description: "Learn to build AI features around models: data and retrieval, tool use, evaluation, safety, deployment, and the operations needed to keep behavior useful.",
  },
  {
    key: "aiFoundations",
    category: "aiFoundations",
    guideSlug: "ai-foundations",
    anchor: "ai-foundations-path",
    title: "AI Foundations",
    kicker: "The ideas behind learning systems",
    description: "Progress from probability, statistics, and optimization to machine learning, neural networks, language models, reinforcement learning, and responsible evaluation.",
  },
  {
    key: "cybersecurity",
    category: "cybersecurity",
    guideSlug: "cybersecurity",
    anchor: "cybersecurity-path",
    title: "Cybersecurity",
    kicker: "Reason about risk; build defenses",
    description: "Study security principles, threat modeling, identity, secure software, network and cloud defense, incident response, and governance through a defensive lens.",
  },
  {
    key: "cryptography",
    category: "cryptography",
    guideSlug: "cryptography",
    anchor: "cryptography-path",
    title: "Cryptography",
    kicker: "The science of security properties",
    description: "Understand cryptographic goals, symmetric and public-key primitives, signatures, key management, secure protocols, and the transition to post-quantum cryptography.",
  },
];
const articleFiles = import.meta.glob("./articles/**/*.md", { query: "?raw", import: "default", eager: true });

const articles = Object.entries(articleFiles)
  .filter(([path]) => !path.split("/").pop().startsWith("_"))
  .map(([path, content]) => {
    const pathParts = path.split("/");
    const filename = pathParts.pop().replace(".md", "");
    const sourceName = filename === "index" ? pathParts.pop() : filename;
    const category = path.includes("/technical-notes/") ? "technical"
      : path.includes("/software-history/") ? "history"
        : path.includes("/software-foundations/") ? "foundations"
          : path.includes("/ai-tools/") ? "tools"
            : path.includes("/ai-series/") ? "ai"
              : path.includes("/software-engineering-systems/") ? "systems"
                : path.includes("/ai-applications-engineering/") ? "aiApplications"
                  : path.includes("/ai-foundations/") ? "aiFoundations"
                    : path.includes("/cybersecurity/") ? "cybersecurity"
                      : path.includes("/cryptography/") ? "cryptography" : "reflections";
    const slug = ["history", "foundations", "tools", "ai", ...learningSeries.map((series) => series.category)].includes(category)
      ? sourceName.replace(/^\d+-/, "")
      : sourceName.replace(/^\d{4}-\d{2}-\d{2}-/, "");
    const datePrefix = sourceName.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
    const tokens = marked.lexer(content);
    const heading = tokens.find((token) => token.type === "heading" && token.depth === 1);
    const paragraph = tokens.find((token) => token.type === "paragraph");

    return {
      slug,
      category,
      sequence: Number(sourceName.match(/^\d+/)?.[0] || 0),
      title: heading?.text || sourceName,
      summary: paragraph?.text || "",
      date: datePrefix ? new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(`${datePrefix}T00:00:00`)) : "",
      content,
    };
  })
  .sort((first, second) => {
    const firstPriority = featuredArticleSlugs.indexOf(first.slug);
    const secondPriority = featuredArticleSlugs.indexOf(second.slug);
    if (firstPriority !== secondPriority) {
      if (firstPriority === -1) return 1;
      if (secondPriority === -1) return -1;
      return firstPriority - secondPriority;
    }
    return second.date.localeCompare(first.date);
  });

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

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const [articleSlug] = useState(getArticleSlug);
  const [expandedGroups, setExpandedGroups] = useState({ technical: true, reflections: true, history: true, foundations: true, ai: true, tools: true, ...Object.fromEntries(learningSeries.map((series) => [series.key, true])) });
  useCloudflareAnalytics(siteConfig.cloudflareAnalyticsToken);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => {
    const article = articles.find((item) => item.slug === articleSlug);
    document.title = article ? `${article.title} | ${siteConfig.name}` : `${siteConfig.name} | Learning in public`;
    const description = article?.summary || "Personal notes and learnings from software engineer Arpitha Murthy.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [articleSlug]);

  const selectedArticle = articles.find((article) => article.slug === articleSlug);
  const historyArticles = articles.filter((article) => article.category === "history");
  const historyEpisodes = historyArticles.filter((article) => article.slug !== "software-history");
  const foundationArticles = articles.filter((article) => article.category === "foundations");
  const foundationEpisodes = foundationArticles.filter((article) => article.slug !== "software-foundations");
  const toolArticles = articles.filter((article) => article.category === "tools");
  const toolEpisodes = toolArticles.filter((article) => article.slug !== "ai-coding-tools");
  const aiArticles = articles.filter((article) => article.category === "ai");
  const aiEpisodes = aiArticles.filter((article) => article.slug !== "understanding-ai");
  const learningSeriesForArticle = learningSeries.find((series) => series.category === selectedArticle?.category);
  const isSeriesArticle = ["history", "foundations", "tools", "ai", ...learningSeries.map((series) => series.category)].includes(selectedArticle?.category);
  const seriesGuideSlug = {
    history: "software-history",
    foundations: "software-foundations",
    tools: "ai-coding-tools",
    ai: "understanding-ai",
  }[selectedArticle?.category] || learningSeriesForArticle?.guideSlug;
  const categoryArticles = selectedArticle
    ? isSeriesArticle
      ? articles.filter((article) => article.category === selectedArticle.category && article.slug !== seriesGuideSlug).sort((first, second) => first.sequence - second.sequence)
      : articles.filter((article) => article.category === selectedArticle.category)
    : [];
  const selectedArticleIndex = categoryArticles.findIndex((article) => article.slug === articleSlug);
  const previousArticle = isSeriesArticle
    ? selectedArticle.slug === seriesGuideSlug || selectedArticleIndex <= 0 ? null : categoryArticles[selectedArticleIndex - 1]
    : categoryArticles.length > 1 ? categoryArticles[(selectedArticleIndex - 1 + categoryArticles.length) % categoryArticles.length] : null;
  const nextArticle = isSeriesArticle
    ? selectedArticle.slug === seriesGuideSlug ? categoryArticles[0] || null : categoryArticles[selectedArticleIndex + 1] || null
    : categoryArticles.length > 1 ? categoryArticles[(selectedArticleIndex + 1) % categoryArticles.length] : null;
  const articleGroups = [
    {
      key: "technical",
      title: "Technical notes",
      description: "Things I learn while understanding and building software.",
      articles: articles.filter((article) => article.category === "technical"),
    },
    {
      key: "reflections",
      title: "Reflections",
      description: "Thoughts on people, emotions, philosophy, and growth.",
      articles: articles.filter((article) => article.category === "reflections"),
    },
  ];
  const historyGuide = historyArticles.find((article) => article.slug === "software-history");
  const foundationsGuide = foundationArticles.find((article) => article.slug === "software-foundations");
  const toolsGuide = toolArticles.find((article) => article.slug === "ai-coding-tools");
  const aiGuide = aiArticles.find((article) => article.slug === "understanding-ai");
  const articleBackLink = {
    history: "/#history",
    foundations: "/#foundations",
    tools: "/#ai-tools",
    ai: "/#ai",
  }[selectedArticle?.category] || (learningSeriesForArticle ? `/#${learningSeriesForArticle.anchor}` : "/#notes");
  const articleBackLabel = {
    history: "Software history",
    foundations: "Software foundations",
    tools: "AI coding tools",
    ai: "Understanding AI",
  }[selectedArticle?.category] || learningSeriesForArticle?.title || "All notes";

  return <div className="site-shell">
    <header className="site-header">
      <a className="wordmark" href="/" aria-label="Arpitha Murthy home">AM<span>.</span></a>
      <nav aria-label="Main navigation">{navItems.map((item) => <a key={item.id} href={`/#${item.id}`}>{item.label}</a>)}</nav>
      <button className="icon-button" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label="Toggle color theme">{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}</button>
    </header>

    {selectedArticle ? <main id="top" className="article-page"><a className="back-link" href={articleBackLink}>← {articleBackLabel}</a><article className="article-shell">{selectedArticle.date && <p className="article-date">{selectedArticle.date}</p>}<div className="article-body" dangerouslySetInnerHTML={{ __html: renderArticle(selectedArticle.content) }} /><nav className="article-pagination" aria-label="Article navigation">{previousArticle ? <a className="article-pagination-link article-pagination-previous" href={`/articles/${previousArticle.slug}/`} aria-label={`Previous article: ${previousArticle.title}`}><ChevronLeft size={18} aria-hidden="true" /><span><small>Previous</small>{previousArticle.title}</span></a> : <span />}<a className="article-pagination-all" href={articleBackLink}>{learningSeriesForArticle?.title || articleBackLabel}</a>{nextArticle ? <a className="article-pagination-link article-pagination-next" href={`/articles/${nextArticle.slug}/`} aria-label={`Next article: ${nextArticle.title}`}><span><small>Next</small>{nextArticle.title}</span><ChevronRight size={18} aria-hidden="true" /></a> : <span />}</nav></article></main> : <main id="top">
      <section className="hero section-grid" aria-labelledby="hero-title">
        <div className="hero-copy"><h1 id="hero-title">Hello, I’m <em>Arpitha.</em></h1><p className="hero-intro">I’m a software engineer who enjoys understanding how things work, building along the way, and sharing what I learn.</p><div className="hero-actions"><a className="button button-primary" href={siteConfig.linkedin} target="_blank" rel="noreferrer">Let’s connect <ArrowUpRight size={17} /></a><a className="text-link" href="#videos">Explore animated stories <span>↓</span></a></div></div>
        <div className="hero-aside" aria-label="Personal principles"><div className="aside-index" aria-hidden="true">AM</div><div className="aside-card"><p className="card-label">I try to live by</p><ul className="card-values"><li>Stay curious.</li><li>Build with care.</li><li>Share what I learn.</li></ul></div></div>
      </section>

      <section id="about" className="about section-rule" aria-labelledby="about-title"><div className="about-content"><h2 id="about-title">I’m interested in the space between <span>people, ideas,</span> and <span>technology.</span></h2><div className="about-columns"><p>I like working through unclear problems until I can explain them simply and build something useful from them. Perpetually learning how to do it better.</p><p>Outside work, I’m usually reading a book, listening to a podcast, watching a series, or spending time with family. I also tend to notice the small details that make products easier to use.</p></div></div></section>

      <section id="videos" className="video-stories section-rule" aria-labelledby="videos-title">
        <div className="video-stories-content">
          <div className="video-stories-intro">
            <p className="history-kicker">Watch and explore</p>
            <h2 id="videos-title">Animated stories</h2>
            <p>Short, visual explanations of what happens behind everyday technology. Choose a story to open its interactive presentation.</p>
          </div>
          <div className="video-story-grid">
            {videoStories.map((story, index) => <a className="video-story-card" href={`${import.meta.env.BASE_URL}video-slides/${story.file}`} key={story.file}>
              <span className="video-story-number">STORY {String(index + 1).padStart(2, "0")}</span>
              <span className="video-story-title">{story.title}</span>
              <span className="video-story-description">{story.description}</span>
              <span className="video-story-link">Open presentation <ArrowUpRight size={16} aria-hidden="true" /></span>
            </a>)}
          </div>
        </div>
      </section>

      <section id="notes" className="notes section-rule" aria-labelledby="notes-title"><div className="notes-content"><div className="notes-intro"><BookOpen size={21} /><h2 id="notes-title">Learnings</h2><p>I’m making room here for the things I’m figuring out. These are practical notes, useful rabbit holes, and lessons I’d like to remember.</p></div><div className="learning-groups">{articleGroups.map((group) => {
        const isExpanded = expandedGroups[group.key];
        const listId = `${group.key}-articles`;

        return <section className="learning-group" key={group.key} aria-labelledby={`${group.key}-title`}><div className="group-heading"><h3 id={`${group.key}-title`}><button className="group-toggle" type="button" aria-expanded={isExpanded} aria-controls={listId} aria-label={`${isExpanded ? "Collapse" : "Expand"} ${group.title}`} onClick={() => setExpandedGroups((current) => ({ ...current, [group.key]: !current[group.key] }))}>{group.title}<ChevronDown size={20} aria-hidden="true" /></button></h3><p>{group.description}</p></div><div className="learning-list" id={listId} hidden={!isExpanded}>{group.articles.length > 0 ? group.articles.map((article) => <a className="learning-note" href={`/articles/${article.slug}/`} key={article.slug}><span>{article.title}</span><ArrowUpRight size={17} /></a>) : <div className="coming-soon"><span>Coming soon</span><Check size={16} /><p>The first note is taking shape.</p></div>}</div></section>;
      })}</div></div></section>

      <section id="paths" className="learning-paths section-rule" aria-labelledby="paths-title">
        <div className="history-content">
          <div className="history-intro">
            <p className="history-kicker">Long-form study, at your own pace</p>
            <h2 id="paths-title">Learning paths</h2>
            <p>Five connected curricula for building durable understanding. Each guide lays out a progression, practice, and classic references; the opening articles begin the journey.</p>
          </div>
          <div className="path-list">
            {learningSeries.map((series) => {
              const seriesArticles = articles.filter((article) => article.category === series.category);
              const guide = seriesArticles.find((article) => article.slug === series.guideSlug);
              const episodes = seriesArticles.filter((article) => article.slug !== series.guideSlug).sort((first, second) => first.sequence - second.sequence);
              const isExpanded = expandedGroups[series.key];
              const listId = `${series.key}-episodes`;

              return <section className="path-group" id={series.anchor} key={series.key} aria-labelledby={`${series.key}-title`}>
                <div className="path-heading">
                  <p className="history-kicker">{series.kicker}</p>
                  <h3 id={`${series.key}-title`}>{series.title}</h3>
                  <p>{series.description}</p>
                  {guide && <a className="history-guide-link" href={`/articles/${guide.slug}/`}>Open the complete roadmap <ArrowUpRight size={17} aria-hidden="true" /></a>}
                </div>
                <button className="path-toggle" type="button" aria-expanded={isExpanded} aria-controls={listId} onClick={() => setExpandedGroups((current) => ({ ...current, [series.key]: !current[series.key] }))}>
                  {isExpanded ? "Hide opening article" : "Show opening article"}<ChevronDown size={18} aria-hidden="true" />
                </button>
                <ol className="history-episodes" id={listId} hidden={!isExpanded}>{episodes.map((episode) => <li key={episode.slug}><a href={`/articles/${episode.slug}/`}><span>{episode.title}</span><ArrowUpRight size={17} aria-hidden="true" /></a></li>)}</ol>
              </section>;
            })}
          </div>
        </div>
      </section>

      {historyGuide && <section id="history" className="software-history section-rule" aria-labelledby="history-title"><div className="history-content"><div className="history-intro"><p className="history-kicker">A story in episodes</p><h2 id="history-title"><button className="group-toggle" type="button" aria-expanded={expandedGroups.history} aria-controls="history-episodes" onClick={() => setExpandedGroups((current) => ({ ...current, history: !current.history }))}>The story of software<ChevronDown size={24} aria-hidden="true" /></button></h2><p>How did we go from mechanical instructions to software that can write, draw, and converse? Follow the people, machines, and ideas that changed what computers could do—and who could use them.</p><a className="history-guide-link" href={`/articles/${historyGuide.slug}/`}>Start with the series guide <ArrowUpRight size={17} aria-hidden="true" /></a></div><ol className="history-episodes" id="history-episodes" hidden={!expandedGroups.history}>{historyEpisodes.map((episode) => <li key={episode.slug}><a href={`/articles/${episode.slug}/`}><span>{episode.title}</span><ArrowUpRight size={17} aria-hidden="true" /></a></li>)}</ol></div></section>}

      {foundationsGuide && <section id="foundations" className="software-history section-rule" aria-labelledby="foundations-title"><div className="history-content"><div className="history-intro"><p className="history-kicker">The hidden work beneath an app</p><h2 id="foundations-title"><button className="group-toggle" type="button" aria-expanded={expandedGroups.foundations} aria-controls="foundation-episodes" onClick={() => setExpandedGroups((current) => ({ ...current, foundations: !current.foundations }))}>How software learned to work<ChevronDown size={24} aria-hidden="true" /></button></h2><p>Follow three people-centered stories about the tools that let us express a task, share a computer, and ask new questions of stored information.</p><a className="history-guide-link" href={`/articles/${foundationsGuide.slug}/`}>Start with the series guide <ArrowUpRight size={17} aria-hidden="true" /></a></div><ol className="history-episodes" id="foundation-episodes" hidden={!expandedGroups.foundations}>{foundationEpisodes.sort((first, second) => first.sequence - second.sequence).map((episode) => <li key={episode.slug}><a href={`/articles/${episode.slug}/`}><span>{episode.title}</span><ArrowUpRight size={17} aria-hidden="true" /></a></li>)}</ol></div></section>}

      {toolsGuide && <section id="ai-tools" className="software-history section-rule" aria-labelledby="ai-tools-title"><div className="history-content"><div className="history-intro"><p className="history-kicker">A practical field guide</p><h2 id="ai-tools-title"><button className="group-toggle" type="button" aria-expanded={expandedGroups.tools} aria-controls="ai-tool-episodes" onClick={() => setExpandedGroups((current) => ({ ...current, tools: !current.tools }))}>AI coding agents<ChevronDown size={24} aria-hidden="true" /></button></h2><p>Learn to work with Claude Code, GitHub Copilot CLI, OpenAI Codex CLI, and Google Antigravity CLI—comparing workflows, account access, safety, and ways to build lasting skill.</p><a className="history-guide-link" href={`/articles/${toolsGuide.slug}/`}>Start with the field guide <ArrowUpRight size={17} aria-hidden="true" /></a></div><ol className="history-episodes" id="ai-tool-episodes" hidden={!expandedGroups.tools}>{toolEpisodes.sort((first, second) => first.sequence - second.sequence).map((episode) => <li key={episode.slug}><a href={`/articles/${episode.slug}/`}><span>{episode.title}</span><ArrowUpRight size={17} aria-hidden="true" /></a></li>)}</ol></div></section>}

      {aiGuide && <section id="ai" className="software-history section-rule" aria-labelledby="ai-title"><div className="history-content"><div className="history-intro"><p className="history-kicker">A guide to enduring questions</p><h2 id="ai-title"><button className="group-toggle" type="button" aria-expanded={expandedGroups.ai} aria-controls="ai-episodes" onClick={() => setExpandedGroups((current) => ({ ...current, ai: !current.ai }))}>Understanding AI<ChevronDown size={24} aria-hidden="true" /></button></h2><p>What does it mean for a system to learn, generate, or make a recommendation? Explore how AI works, where it can help, why it fails, and what people remain responsible for.</p><a className="history-guide-link" href={`/articles/${aiGuide.slug}/`}>Start with the series guide <ArrowUpRight size={17} aria-hidden="true" /></a></div><ol className="history-episodes" id="ai-episodes" hidden={!expandedGroups.ai}>{aiEpisodes.sort((first, second) => first.sequence - second.sequence).map((episode) => <li key={episode.slug}><a href={`/articles/${episode.slug}/`}><span>{episode.title}</span><ArrowUpRight size={17} aria-hidden="true" /></a></li>)}</ol></div></section>}

      <section className="connect section-rule" aria-labelledby="connect-title"><p className="eyebrow">Have a thought to share?</p><h2 id="connect-title">Let’s learn something<br /><em>together.</em></h2><a className="button button-primary" href={siteConfig.linkedin} target="_blank" rel="noreferrer">Find me on LinkedIn <ArrowUpRight size={17} /></a></section>
    </main>}

    <footer><p className="footer-disclosure">I use AI tools to help explore, structure, and edit some notes.</p><div className="footer-links"><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href={siteConfig.x} target="_blank" rel="noreferrer">X <ArrowUpRight size={14} /></a></div></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
