const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const root = __dirname;
function assetVersion(file) {
  const bytes = fs.readFileSync(path.join(root, file));
  return crypto.createHash("sha256").update(bytes).digest("hex").slice(0, 8);
}
const cssV = assetVersion("styles.css");
const contentV = assetVersion("content.js");
const appV = assetVersion("app.js");

const contentCode = fs.readFileSync(path.join(root, "content.js"), "utf8");
const sandboxWindow = {};
new Function("window", contentCode)(sandboxWindow);
const data = sandboxWindow.SITE_DATA;

if (!data) {
  throw new Error("Could not load window.SITE_DATA from content.js");
}

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function linkHtml(label, url, className) {
  const cls = className ? ` class="${esc(className)}"` : "";
  const ext = /^https?:\/\//.test(url)
    ? ' target="_blank" rel="noopener noreferrer"'
    : "";
  return `<a${cls} href="${esc(url)}"${ext}>${esc(label)}</a>`;
}

// Header links
const profileLinksHtml = (data.profile.links || [])
  .map((l) => linkHtml(l.label, l.url, "pill-link"))
  .join("\n            ");

// About
const aboutHtml = (data.about || []).map((html) => `<p>${html}</p>`).join("\n          ");

// Contact
let contactHtml = "";
if (data.contact) {
  const parts = [];
  if (data.contact.office) parts.push(`<span>${esc(data.contact.office)}</span>`);
  if (data.contact.phone) parts.push(`<span>Tel: ${esc(data.contact.phone)}</span>`);
  if (data.contact.email) {
    parts.push(`<span>Email: ${linkHtml(data.contact.email, "mailto:" + data.contact.email)}</span>`);
  }
  contactHtml = `<strong>Contact</strong>\n          <div class="contact-lines">${parts.join("")}</div>`;
}

function stripTags(html) {
  return String(html || "")
    .replace(/<sup>([^<]+)<\/sup>/g, "^($1)")
    .replace(/<[^>]+>/g, "");
}

// Recent Highlights
const highlightsHtml = (data.highlights || [])
  .map((h) => {
    const label = h.label ? `<span class="highlight-label">${esc(h.label)}</span>` : "";
    const result = h.resultHtml ? `<p class="highlight-result">${h.resultHtml}</p>` : "";
    const link = h.link ? linkHtml(h.link.label + " →", h.link.url, "highlight-link") : "";
    return `<article class="highlight-card">
            ${label}
            <h3 class="highlight-title">${esc(h.title)}</h3>
            ${result}
            ${link}
          </article>`;
  })
  .join("\n          ");

// Manuscripts & Notes
const msNote = (data.manuscripts && data.manuscripts.note) || "";
const msHtml = ((data.manuscripts && data.manuscripts.groups) || [])
  .map((group) => {
    if (!group.items || !group.items.length) {
      return `<div class="sup-group">
            <h3 class="sub-heading">${esc(group.heading)}</h3>
            <p class="empty-note">Nothing posted yet.</p>
          </div>`;
    }
    const items = group.items
      .map((item) => {
        const meta = item.meta ? `<span class="sup-meta">${esc(item.meta)}</span>` : "";
        const desc = item.descriptionHtml
          ? `<p class="sup-details">${item.descriptionHtml}</p>`
          : item.description
            ? `<p class="sup-details">${esc(item.description)}</p>`
            : "";
        const links =
          item.links && item.links.length
            ? `<div class="pub-links">${item.links.map((l) => linkHtml(l.label, l.url, "inline-link")).join("")}</div>`
            : "";
        return `<li class="sup-item">
              <div class="sup-head"><strong>${esc(item.title)}</strong>${meta}</div>
              ${desc}${links}
            </li>`;
      })
      .join("\n            ");
    return `<div class="sup-group">
            <h3 class="sub-heading">${esc(group.heading)}</h3>
            <ul class="sup-list">${items}</ul>
          </div>`;
  })
  .join("\n          ");

// Publications (latest year expanded, earlier years inside <details> for clean UX + full crawlability)
const pubs = data.publications || [];
const allYearsDesc = Array.from(
  new Set(pubs.map((p) => String(p.year || "")).filter(Boolean))
).sort((a, b) => (parseInt(b, 10) || 0) - (parseInt(a, 10) || 0));
const expandedYears = new Set();
let expandedCount = 0;
for (const y of allYearsDesc) {
  expandedYears.add(y);
  expandedCount += pubs.filter((p) => String(p.year) === y).length;
  if (expandedCount >= 4) break;
}
const expandedLabel = Array.from(expandedYears).join(", ");

function groupByYear(list) {
  const groups = [];
  const seen = new Map();
  for (const pub of list) {
    const y = pub.year || "Other";
    if (!seen.has(y)) {
      const arr = [];
      seen.set(y, arr);
      groups.push({ year: y, items: arr });
    }
    seen.get(y).push(pub);
  }
  return groups;
}

function renderYearGroups(groups) {
  return groups
    .map((group) => {
      const cards = group.items
        .map((pub) => {
          const idSpan = pub.id ? `<span class="pub-id">[${esc(pub.id)}]</span>` : "";
          const titleInner = pub.titleHtml ? pub.titleHtml : esc(pub.title);
          const badge = pub.type
            ? `<span class="badge badge-${esc(pub.type.toLowerCase())}">${esc(pub.type)}</span>`
            : "";
          const authors = pub.authors ? `<p class="pub-authors">${esc(pub.authors)}</p>` : "";
          const venue = pub.venue ? `<p class="pub-venue">${esc(pub.venue)}</p>` : "";
          const details = pub.description
            ? `<details class="pub-details"><summary>Summary</summary><p>${esc(pub.description)}</p></details>`
            : "";
          const links =
            pub.links && pub.links.length
              ? `<div class="pub-links">${pub.links.map((l) => linkHtml(l.label, l.url, "inline-link")).join("")}</div>`
              : "";
          return `<article class="pub-item">
              <div class="pub-top"><h4 class="pub-title">${idSpan}<span>${titleInner}</span></h4>${badge}</div>
              ${authors}${venue}${details}${links}
            </article>`;
        })
        .join("\n            ");
      return `<div class="year-group">
            <h3 class="year-heading">${esc(group.year)}</h3>
            ${cards}
          </div>`;
    })
    .join("\n          ");
}

const recentPubs = pubs.filter((p) => expandedYears.has(String(p.year)));
const earlierPubs = pubs.filter((p) => !expandedYears.has(String(p.year)));
const earlierYears = earlierPubs.map((p) => parseInt(p.year, 10)).filter((y) => !isNaN(y));
const earlierRange =
  earlierYears.length
    ? `${Math.min(...earlierYears)}–${Math.max(...earlierYears)}`
    : "";

const pubsNoteHtml = data.publicationsNoteHtml
  ? `Showing ${pubs.length} of ${pubs.length} publications · ${data.publicationsNoteHtml}`
  : `Showing ${pubs.length} of ${pubs.length} publications`;

const pubsTopicsHtml = (data.publicationTopics || [])
  .map((t) => `<button type="button" class="topic-chip">${esc(t.label)}</button>`)
  .join("\n            ");

const pubsHtml =
  renderYearGroups(groupByYear(recentPubs)) +
  (earlierPubs.length
    ? `\n          <details class="earlier-toggle">
            <summary>Show earlier publications (${earlierRange} · ${earlierPubs.length} papers)</summary>
            ${renderYearGroups(groupByYear(earlierPubs))}
          </details>`
    : "");

// Supervisions
function renderSupGroup(heading, people) {
  if (!people || !people.length) return "";
  const items = people
    .map((p) => {
      const meta = [p.role, p.period].filter(Boolean).join(" · ");
      const details = p.details ? `<p class="sup-details">${esc(p.details)}</p>` : "";
      return `<li class="sup-item">
              <div class="sup-head"><strong>${esc(p.name)}</strong><span class="sup-meta">${esc(meta)}</span></div>
              ${details}
            </li>`;
    })
    .join("\n            ");
  return `<div class="sup-group">
            <h3 class="sub-heading">${esc(heading)}</h3>
            <ul class="sup-list">${items}</ul>
          </div>`;
}
const supHtml = [
  renderSupGroup("Current", data.supervisions && data.supervisions.current),
  renderSupGroup("Former", data.supervisions && data.supervisions.alumni),
]
  .filter(Boolean)
  .join("\n          ");

// Talks
const talksHtml = (data.talks || [])
  .map((talk) => {
    const meta = [talk.event, talk.location].filter(Boolean).join(" · ");
    return `<article class="row-item">
            <div class="row-date">${esc(talk.date || "")}</div>
            <div class="row-body">
              <h3 class="row-title">${esc(talk.title)}</h3>
              ${meta ? `<p class="row-meta">${esc(meta)}</p>` : ""}
            </div>
          </article>`;
  })
  .join("\n          ");

// Service
const serviceHtml = (data.serviceHtml || []).map((html) => `<p>${html}</p>`).join("\n          ");

// Events
const eventsHtml = (data.eventsHtml || []).map((html) => `<p>${html}</p>`).join("\n          ");

// Footer
const footerText =
  data.profile.name + (data.lastUpdated ? " · Last updated " + data.lastUpdated : "");

// JSON-LD graph: Person + ScholarlyArticle entries for manuscripts & recent (2026+) papers
const dblpLink = (data.profile.links || []).find((l) => l.label === "DBLP");
const scholarLink = (data.profile.links || []).find((l) => l.label === "Google Scholar");
const orcidLink = (data.profile.links || []).find((l) => l.label === "ORCID");
const warwickLink = (data.profile.links || []).find((l) => l.label === "Warwick Profile");
const sameAsLinks = [dblpLink, scholarLink, orcidLink, warwickLink]
  .filter(Boolean)
  .map((l) => l.url);
const personSchema = {
  "@type": "Person",
  "@id": "https://msramanujan.github.io/#person",
  name: data.profile.name,
  alternateName: data.profile.publishingName || undefined,
  jobTitle: data.profile.title,
  url: "https://msramanujan.github.io/",
  image: "https://msramanujan.github.io/" + data.profile.photo,
  email: data.contact && data.contact.email ? "mailto:" + data.contact.email : undefined,
  affiliation: {
    "@type": "Organization",
    name: "Department of Computer Science, University of Warwick",
    url: "https://warwick.ac.uk/fac/sci/dcs/",
  },
  sameAs: sameAsLinks.length ? sameAsLinks : undefined,
};

const articleNodes = [];
for (const group of (data.manuscripts && data.manuscripts.groups) || []) {
  for (const item of group.items || []) {
    const metaParts = (item.meta || "").split("·");
    const authorNames = (metaParts[0] || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const firstUrl = item.links && item.links[0] ? item.links[0].url : undefined;
    articleNodes.push({
      "@type": "ScholarlyArticle",
      headline: item.title,
      author: authorNames.map((name) => ({ "@type": "Person", name })),
      description: stripTags(item.descriptionHtml || item.description || ""),
      url: firstUrl,
    });
  }
}
for (const pub of pubs) {
  if ((parseInt(pub.year, 10) || 0) < 2026) continue;
  const authorNames = (pub.authors || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const firstUrl = pub.links && pub.links[0] ? pub.links[0].url : undefined;
  articleNodes.push({
    "@type": "ScholarlyArticle",
    headline: stripTags(pub.titleHtml || pub.title),
    author: authorNames.map((name) => ({ "@type": "Person", name })),
    datePublished: String(pub.year),
    isPartOf: pub.venue ? { "@type": "PublicationVenue", name: pub.venue } : undefined,
    description: pub.description || undefined,
    url: firstUrl,
  });
}

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [personSchema, ...articleNodes],
};

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(data.profile.name + (data.profile.publishingName ? " (" + data.profile.publishingName + ")" : ""))}</title>
  <meta
    name="description"
    content="Academic homepage of Ramanujan Sridharan (M. S. Ramanujan), Associate Professor in the Department of Computer Science at the University of Warwick. Publications, working manuscripts, supervisions, talks, and professional service."
  />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://msramanujan.github.io/" />
  <meta property="og:title" content="Ramanujan Sridharan (M. S. Ramanujan)" />
  <meta property="og:description" content="Associate Professor, Department of Computer Science, University of Warwick." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://msramanujan.github.io/" />
  <meta property="og:image" content="https://msramanujan.github.io/${esc(data.profile.photo)}" />
  <script type="application/ld+json">${JSON.stringify(jsonLdGraph)}</script>
  <link rel="stylesheet" href="styles.css?v=${cssV}" />
</head>
<body>
  <div class="page">
    <header class="site-header" id="top">
      <div class="header-main">
        <div class="photo-wrap">
          <img
            id="profile-photo"
            src="${esc(data.profile.photo)}"
            alt="${esc(data.profile.photoAlt || data.profile.name)}"
            loading="eager"
          />
        </div>
        <div class="identity">
          <h1 id="profile-name">${esc(data.profile.name)}</h1>
          <p class="subtitle" id="profile-title">${esc(data.profile.title)}</p>
          <p class="affiliation" id="profile-affiliation">${data.profile.affiliationHtml}</p>
          <nav class="quick-links" id="profile-links" aria-label="Profile links">
            ${profileLinksHtml}
          </nav>
        </div>
      </div>

      <nav class="section-nav" aria-label="Page sections">
        <a href="#about">About</a>
        <a href="#manuscripts">Manuscripts &amp; Notes</a>
        <a href="#publications">Publications</a>
        <a href="#supervisions">Supervisions</a>
        <a href="#talks">Talks</a>
        <a href="#service">Service</a>
        <a href="#events">Events</a>
      </nav>
    </header>

    <main>
      <section id="about" class="section">
        <h2>About</h2>
        <div id="about-content" class="prose">
          ${aboutHtml}
        </div>
        <div id="contact-content" class="contact-card">
          ${contactHtml}
        </div>
      </section>

      <section id="highlights" class="section">
        <h2>Recent Highlights</h2>
        <div id="highlights-grid" class="highlights-grid">
          ${highlightsHtml}
        </div>
      </section>

      <section id="manuscripts" class="section">
        <h2>Manuscripts &amp; Notes</h2>
        <p class="section-note" id="manuscripts-note">${esc(msNote)}</p>
        <div id="manuscripts-list" class="manuscripts-stack">
          ${msHtml}
        </div>
      </section>

      <section id="publications" class="section">
        <div class="section-head">
          <h2>Publications</h2>
          <div class="pub-controls">
            <input
              type="search"
              id="pub-search"
              class="search-input"
              placeholder="Filter by title, author, venue…"
              aria-label="Filter publications"
            />
            <div class="filter-group" id="pub-filters" role="group" aria-label="Filter publications by type"></div>
          </div>
        </div>
        <div class="topic-chips" id="pub-topics" role="group" aria-label="Filter publications by topic">
          ${pubsTopicsHtml}
        </div>
        <p class="section-note" id="pub-note">${pubsNoteHtml}</p>
        <div id="publications-list" class="item-list">
          ${pubsHtml}
        </div>
      </section>

      <section id="supervisions" class="section">
        <h2>Supervisions</h2>
        <div id="supervisions-list" class="supervisions-grid">
          ${supHtml}
        </div>
      </section>

      <section id="talks" class="section">
        <h2>Selected Talks</h2>
        <div id="talks-list" class="item-list compact">
          ${talksHtml}
        </div>
      </section>

      <section id="service" class="section">
        <h2>Professional Service</h2>
        <div id="service-content" class="prose">
          ${serviceHtml}
        </div>
      </section>

      <section id="events" class="section">
        <h2>Events</h2>
        <div id="events-content" class="prose">
          ${eventsHtml}
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <p id="footer-text">${esc(footerText)}</p>
    </footer>
  </div>

  <script src="content.js?v=${contentV}"></script>
  <script src="app.js?v=${appV}"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, "index.html"), html, "utf8");
console.log(`Pre-rendered index.html (${Buffer.byteLength(html, "utf8")} bytes, ${pubs.length} publications: ${recentPubs.length} in ${expandedLabel}, ${earlierPubs.length} earlier)`);

// Also generate /llms.txt for LLM crawlers checking prior results
const llmsLines = [
  `# ${data.profile.name} (${data.profile.publishingName})`,
  "",
  `> ${data.profile.title}, Department of Computer Science, University of Warwick.`,
  `> Homepage: https://msramanujan.github.io/`,
  `> DBLP: ${dblpLink ? dblpLink.url : ""}`,
  scholarLink ? `> Google Scholar: ${scholarLink.url}` : "",
  orcidLink ? `> ORCID: ${orcidLink.url}` : "",
  warwickLink ? `> Warwick Profile: ${warwickLink.url}` : "",
  data.contact && data.contact.email ? `> Email: ${data.contact.email}` : "",
  "",
  "Research areas: parameterized complexity, fixed-parameter algorithms (FPT), kernelization (including lossy kernelization), approximation algorithms, graph cuts and separators, structural graph theory, constraint satisfaction (SAT/CSP/backdoors), streaming algorithms, and computational geometry.",
  "",
  "## Recent Highlights / Resolved Problems",
  "",
];
for (const h of data.highlights || []) {
  const lnk = h.link ? ` (${h.link.label}: ${h.link.url})` : "";
  llmsLines.push(`- **${h.title}** — ${stripTags(h.resultHtml || "")}${lnk}`);
}
llmsLines.push("", "## Working Manuscripts & Notes", "");
for (const group of (data.manuscripts && data.manuscripts.groups) || []) {
  for (const item of group.items || []) {
    const lnk = item.links && item.links[0] ? ` [${item.links[0].label}](${item.links[0].url})` : "";
    llmsLines.push(`- **${item.title}** (${item.meta || ""}). ${stripTags(item.descriptionHtml || item.description || "")}${lnk}`);
  }
}
llmsLines.push("", `## Publications (${pubs.length} total)`, "");
for (const pub of pubs) {
  const title = stripTags(pub.titleHtml || pub.title);
  const lnk = pub.links && pub.links[0] ? ` [${pub.links[0].label}](${pub.links[0].url})` : "";
  const summary = pub.description ? ` — ${pub.description}` : "";
  llmsLines.push(`- (${pub.year}, ${pub.type}) **${title}**. ${pub.authors}. *${pub.venue}*.${lnk}${summary}`);
}
const llmsTxt = llmsLines.filter((l) => l !== undefined).join("\n") + "\n";
fs.writeFileSync(path.join(root, "llms.txt"), llmsTxt, "utf8");
console.log(`Generated llms.txt (${Buffer.byteLength(llmsTxt, "utf8")} bytes)`);
