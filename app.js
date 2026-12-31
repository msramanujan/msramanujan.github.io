(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function safeLink(label, url, className) {
    const a = el("a", className, label);
    a.href = url;
    if (/^https?:\/\//.test(url)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function makeBibKey(title, authors, year) {
    const first = (authors || "ramanujan").split(",")[0].trim().split(/\s+/).pop() || "ramanujan";
    const cleanAuthor = first.replace(/[^a-zA-Z]/g, "").toLowerCase();
    const word = (title || "paper").replace(/[^a-zA-Z0-9\s]/g, "").trim().split(/\s+/)[0] || "paper";
    return cleanAuthor + (year || "") + word.toLowerCase();
  }

  function buildBibtex(opts) {
    const key = makeBibKey(opts.title, opts.authors, opts.year);
    const lines = [
      "@" + opts.entryType + "{" + key + ",",
      "  title = {" + opts.title + "},",
    ];
    if (opts.authors) lines.push("  author = {" + opts.authors.replace(/,\s*/g, " and ") + "},");
    if (opts.venueField && opts.venue) lines.push("  " + opts.venueField + " = {" + opts.venue + "},");
    if (opts.year) lines.push("  year = {" + opts.year + "},");
    if (opts.eprint) {
      lines.push("  eprint = {" + opts.eprint + "},");
      lines.push("  archivePrefix = {arXiv},");
    }
    if (opts.url) lines.push("  url = {" + opts.url + "},");
    lines.push("}");
    return lines.join("\n");
  }

  function makeCopyBibButton(bib) {
    const btn = el("button", "copy-bib-btn", "Copy BibTeX");
    btn.type = "button";
    btn.addEventListener("click", function () {
      const done = function () {
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(function () {
          btn.textContent = "Copy BibTeX";
          btn.classList.remove("copied");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(bib).then(done).catch(done);
      } else {
        const ta = document.createElement("textarea");
        ta.value = bib;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (_) {}
        document.body.removeChild(ta);
        done();
      }
    });
    return btn;
  }

  // Header & profile
  document.title =
    data.profile.name +
    (data.profile.publishingName ? " (" + data.profile.publishingName + ")" : "");
  document.getElementById("profile-name").textContent = data.profile.name;
  document.getElementById("profile-title").textContent = data.profile.title;
  document.getElementById("profile-affiliation").innerHTML =
    data.profile.affiliationHtml;

  const photo = document.getElementById("profile-photo");
  if (data.profile.photo) {
    photo.src = data.profile.photo;
    photo.alt = data.profile.photoAlt || data.profile.name;
    photo.onerror = function () {
      photo.parentElement.style.display = "none";
    };
  } else {
    photo.parentElement.style.display = "none";
  }

  const linksContainer = document.getElementById("profile-links");
  linksContainer.innerHTML = "";
  (data.profile.links || []).forEach(function (link) {
    linksContainer.appendChild(safeLink(link.label, link.url, "pill-link"));
  });

  // About
  const aboutContainer = document.getElementById("about-content");
  aboutContainer.innerHTML = "";
  (data.about || []).forEach(function (html) {
    const p = document.createElement("p");
    p.innerHTML = html;
    aboutContainer.appendChild(p);
  });

  // Contact
  const contactContainer = document.getElementById("contact-content");
  contactContainer.innerHTML = "";
  const contact = data.contact;
  if (contact) {
    contactContainer.appendChild(el("strong", "", "Contact"));
    const lines = el("div", "contact-lines");
    if (contact.office) lines.appendChild(el("span", "", contact.office));
    if (contact.phone) lines.appendChild(el("span", "", "Tel: " + contact.phone));
    if (contact.email) {
      const wrap = document.createElement("span");
      wrap.appendChild(document.createTextNode("Email: "));
      wrap.appendChild(safeLink(contact.email, "mailto:" + contact.email));
      lines.appendChild(wrap);
    }
    contactContainer.appendChild(lines);
  } else {
    contactContainer.style.display = "none";
  }

  // Selected Highlights
  const highlightsContainer = document.getElementById("highlights-grid");
  if (highlightsContainer) {
    highlightsContainer.innerHTML = "";
    (data.highlights || []).forEach(function (h) {
      const card = el("article", "highlight-card");
      if (h.label) card.appendChild(el("span", "highlight-label", h.label));
      card.appendChild(el("h3", "highlight-title", h.title));
      if (h.resultHtml) {
        const p = el("p", "highlight-result");
        p.innerHTML = h.resultHtml;
        card.appendChild(p);
      }
      if (h.link) {
        card.appendChild(safeLink(h.link.label + " →", h.link.url, "highlight-link"));
      }
      highlightsContainer.appendChild(card);
    });
  }

  // Manuscripts & Notes
  const msNote = document.getElementById("manuscripts-note");
  const msList = document.getElementById("manuscripts-list");
  if (data.manuscripts && msList) {
    msList.innerHTML = "";
    if (msNote) {
      if (data.manuscripts.note) {
        msNote.textContent = data.manuscripts.note;
      } else {
        msNote.style.display = "none";
      }
    }
    (data.manuscripts.groups || []).forEach(function (group) {
      const col = el("div", "sup-group");
      col.appendChild(el("h3", "sub-heading", group.heading));
      if (!group.items || !group.items.length) {
        col.appendChild(el("p", "empty-note", "Nothing posted yet."));
      } else {
        const list = el("ul", "sup-list");
        group.items.forEach(function (item) {
          const li = el("li", "sup-item");
          const head = el("div", "sup-head");
          head.appendChild(el("strong", "", item.title));
          if (item.meta) head.appendChild(el("span", "sup-meta", item.meta));
          li.appendChild(head);
          if (item.descriptionHtml) {
            const p = el("p", "sup-details");
            p.innerHTML = item.descriptionHtml;
            li.appendChild(p);
          } else if (item.description) {
            li.appendChild(el("p", "sup-details", item.description));
          }
          const linkRow = el("div", "pub-links");
          if (item.links && item.links.length) {
            item.links.forEach(function (l) {
              linkRow.appendChild(safeLink(l.label, l.url, "inline-link"));
            });
          }
          const metaParts = (item.meta || "").split("·");
          const authors = metaParts[0] ? metaParts[0].trim() : "";
          const dateStr = metaParts[1] ? metaParts[1].trim() : "";
          const yrMatch = dateStr.match(/\d{4}/);
          const yr = yrMatch ? yrMatch[0] : "";
          const arxivLink = (item.links || []).find(function (l) {
            return /arxiv\.org\/abs\//.test(l.url);
          });
          const eprint = arxivLink
            ? arxivLink.url.replace(/^.*arxiv\.org\/abs\//, "")
            : "";
          linkRow.appendChild(
            makeCopyBibButton(
              buildBibtex({
                entryType: "misc",
                title: item.title,
                authors: authors,
                year: yr,
                eprint: eprint,
                url: arxivLink ? arxivLink.url : "",
              })
            )
          );
          li.appendChild(linkRow);
          list.appendChild(li);
        });
        col.appendChild(list);
      }
      msList.appendChild(col);
    });
  }

  // Open Problems
  const opContainer = document.getElementById("open-problems-list");
  if (opContainer && data.openProblems && data.openProblems.length) {
    opContainer.innerHTML = "";
    data.openProblems.forEach(function (op) {
      const li = document.createElement("li");
      li.innerHTML = op.textHtml;
      opContainer.appendChild(li);
    });
  }

  // Publications + type filters + topic chips + search + collapsible earlier years
  const pubNote = document.getElementById("pub-note");
  const pubFilters = document.getElementById("pub-filters");
  const pubTopics = document.getElementById("pub-topics");
  const pubSearch = document.getElementById("pub-search");
  const pubList = document.getElementById("publications-list");
  const pubs = data.publications || [];
  const topics = data.publicationTopics || [];
  const types = ["All"].concat(
    Array.from(
      new Set(
        pubs
          .map(function (p) {
            return p.type;
          })
          .filter(Boolean)
      )
    )
  );
  const latestYear = pubs.reduce(function (max, p) {
    const y = parseInt(p.year, 10);
    return !isNaN(y) && y > max ? y : max;
  }, 0);

  let activeType = "All";
  let activeTopic = null;
  let searchQuery = "";
  let earlierOpen = false;

  function matchesTopic(pub, topic) {
    if (!topic) return true;
    const text = [
      pub.title || "",
      (pub.titleHtml || "").replace(/<[^>]+>/g, ""),
      pub.venue || "",
      pub.description || "",
    ]
      .join(" ")
      .toLowerCase();
    return (topic.keywords || []).some(function (kw) {
      return text.indexOf(kw.toLowerCase()) !== -1;
    });
  }

  function buildYearGroupEl(group) {
    const section = el("div", "year-group");
    section.appendChild(el("h3", "year-heading", group.year));

    group.items.forEach(function (pub) {
      const card = el("article", "pub-item");

      const top = el("div", "pub-top");
      const title = el("h4", "pub-title");
      if (pub.id) {
        title.appendChild(el("span", "pub-id", "[" + pub.id + "]"));
      }
      if (pub.titleHtml) {
        const span = document.createElement("span");
        span.innerHTML = pub.titleHtml;
        title.appendChild(span);
      } else {
        title.appendChild(document.createTextNode(pub.title));
      }
      top.appendChild(title);
      if (pub.type) {
        top.appendChild(
          el("span", "badge badge-" + pub.type.toLowerCase(), pub.type)
        );
      }
      card.appendChild(top);

      if (pub.authors) {
        card.appendChild(el("p", "pub-authors", pub.authors));
      }

      if (pub.venue) {
        card.appendChild(el("p", "pub-venue", pub.venue));
      }

      if (pub.description) {
        const details = el("details", "pub-details");
        details.appendChild(el("summary", "", "Summary"));
        details.appendChild(el("p", "", pub.description));
        card.appendChild(details);
      }

      const linkRow = el("div", "pub-links");
      if (pub.links && pub.links.length) {
        pub.links.forEach(function (l) {
          linkRow.appendChild(safeLink(l.label, l.url, "inline-link"));
        });
      }
      if (parseInt(pub.year, 10) >= 2024) {
        const plainTitle = pub.title || (pub.titleHtml || "").replace(/<[^>]+>/g, "");
        const firstUrl = pub.links && pub.links[0] ? pub.links[0].url : "";
        const isJour = pub.type === "Journal";
        linkRow.appendChild(
          makeCopyBibButton(
            buildBibtex({
              entryType: isJour ? "article" : "inproceedings",
              title: plainTitle,
              authors: pub.authors,
              venueField: isJour ? "journal" : "booktitle",
              venue: pub.venue,
              year: pub.year,
              url: firstUrl,
            })
          )
        );
      }
      if (linkRow.children.length) {
        card.appendChild(linkRow);
      }

      section.appendChild(card);
    });

    return section;
  }

  function groupByYear(list) {
    const groups = [];
    const seen = new Map();
    list.forEach(function (pub) {
      const y = pub.year || "Other";
      if (!seen.has(y)) {
        const arr = [];
        seen.set(y, arr);
        groups.push({ year: y, items: arr });
      }
      seen.get(y).push(pub);
    });
    return groups;
  }

  function renderPublications() {
    pubList.innerHTML = "";
    const q = searchQuery.trim().toLowerCase();
    const isFiltering = activeType !== "All" || activeTopic !== null || q.length > 0;

    const filtered = pubs.filter(function (p) {
      if (activeType !== "All" && p.type !== activeType) return false;
      if (!matchesTopic(p, activeTopic)) return false;
      if (!q) return true;
      const haystack = [
        p.id || "",
        p.title || "",
        (p.titleHtml || "").replace(/<[^>]+>/g, ""),
        p.authors || "",
        p.venue || "",
        p.year || "",
        p.description || "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (pubNote) {
      let note =
        "Showing " +
        filtered.length +
        " of " +
        pubs.length +
        " publication" +
        (pubs.length === 1 ? "" : "s");
      if (activeTopic) note += " · Topic: " + activeTopic.label;
      pubNote.innerHTML = data.publicationsNoteHtml
        ? note + " · " + data.publicationsNoteHtml
        : note;
    }

    if (!filtered.length) {
      pubList.appendChild(el("p", "section-note", "No matching publications found."));
      return;
    }

    if (isFiltering) {
      groupByYear(filtered).forEach(function (group) {
        pubList.appendChild(buildYearGroupEl(group));
      });
      return;
    }

    // Default view: most recent year(s) expanded (at least 4 papers if available), earlier years collapsible
    const allYearsDesc = Array.from(
      new Set(
        filtered
          .map(function (p) {
            return String(p.year || "");
          })
          .filter(Boolean)
      )
    ).sort(function (a, b) {
      return (parseInt(b, 10) || 0) - (parseInt(a, 10) || 0);
    });
    const expandedYears = new Set();
    let expandedCount = 0;
    for (let i = 0; i < allYearsDesc.length; i++) {
      const y = allYearsDesc[i];
      expandedYears.add(y);
      expandedCount += filtered.filter(function (p) {
        return String(p.year) === y;
      }).length;
      if (expandedCount >= 4) break;
    }
    const recent = filtered.filter(function (p) {
      return expandedYears.has(String(p.year));
    });
    const earlier = filtered.filter(function (p) {
      return !expandedYears.has(String(p.year));
    });

    groupByYear(recent).forEach(function (group) {
      pubList.appendChild(buildYearGroupEl(group));
    });

    if (earlier.length) {
      const years = earlier
        .map(function (p) {
          return parseInt(p.year, 10);
        })
        .filter(function (y) {
          return !isNaN(y);
        });
      const minY = Math.min.apply(null, years);
      const maxY = Math.max.apply(null, years);
      const range = minY === maxY ? String(minY) : minY + "–" + maxY;

      const details = el("details", "earlier-toggle");
      details.open = earlierOpen;
      const summary = el("summary", "");
      function updateSummaryLabel() {
        summary.textContent = details.open
          ? "Hide earlier publications (" + range + ")"
          : "Show earlier publications (" + range + " · " + earlier.length + " papers)";
      }
      updateSummaryLabel();
      details.addEventListener("toggle", function () {
        earlierOpen = details.open;
        updateSummaryLabel();
      });
      details.appendChild(summary);
      groupByYear(earlier).forEach(function (group) {
        details.appendChild(buildYearGroupEl(group));
      });
      pubList.appendChild(details);
    }
  }

  pubFilters.innerHTML = "";
  if (types.length > 1) {
    types.forEach(function (type) {
      const btn = el(
        "button",
        "filter-btn" + (type === activeType ? " active" : ""),
        type
      );
      btn.type = "button";
      btn.addEventListener("click", function () {
        activeType = type;
        Array.from(pubFilters.querySelectorAll(".filter-btn")).forEach(
          function (b) {
            b.classList.toggle("active", b.textContent === activeType);
          }
        );
        renderPublications();
      });
      pubFilters.appendChild(btn);
    });
  }

  if (pubTopics) {
    pubTopics.innerHTML = "";
    topics.forEach(function (topic) {
      const chip = el("button", "topic-chip", topic.label);
      chip.type = "button";
      chip.addEventListener("click", function () {
        activeTopic = activeTopic === topic ? null : topic;
        Array.from(pubTopics.querySelectorAll(".topic-chip")).forEach(
          function (c) {
            c.classList.toggle(
              "active",
              activeTopic !== null && c.textContent === activeTopic.label
            );
          }
        );
        renderPublications();
      });
      pubTopics.appendChild(chip);
    });
  }

  if (pubSearch) {
    pubSearch.addEventListener("input", function (e) {
      searchQuery = e.target.value;
      renderPublications();
    });
  }

  renderPublications();

  // Supervisions
  const supContainer = document.getElementById("supervisions-list");
  supContainer.innerHTML = "";
  function renderGroup(heading, people) {
    if (!people || !people.length) return;
    const col = el("div", "sup-group");
    col.appendChild(el("h3", "sub-heading", heading));
    const list = el("ul", "sup-list");
    people.forEach(function (person) {
      const li = el("li", "sup-item");
      const head = el("div", "sup-head");
      head.appendChild(el("strong", "", person.name));
      head.appendChild(
        el(
          "span",
          "sup-meta",
          [person.role, person.period].filter(Boolean).join(" · ")
        )
      );
      li.appendChild(head);
      if (person.details) {
        li.appendChild(el("p", "sup-details", person.details));
      }
      list.appendChild(li);
    });
    col.appendChild(list);
    supContainer.appendChild(col);
  }
  renderGroup("Current", data.supervisions && data.supervisions.current);
  renderGroup("Former", data.supervisions && data.supervisions.alumni);

  // Talks
  const talksList = document.getElementById("talks-list");
  talksList.innerHTML = "";
  (data.talks || []).forEach(function (talk) {
    const row = el("article", "row-item");
    row.appendChild(el("div", "row-date", talk.date || ""));
    const body = el("div", "row-body");
    body.appendChild(el("h3", "row-title", talk.title));
    const meta = [talk.event, talk.location].filter(Boolean).join(" · ");
    if (meta) body.appendChild(el("p", "row-meta", meta));
    row.appendChild(body);
    talksList.appendChild(row);
  });

  // Service
  const serviceContainer = document.getElementById("service-content");
  serviceContainer.innerHTML = "";
  (data.serviceHtml || []).forEach(function (html) {
    const p = document.createElement("p");
    p.innerHTML = html;
    serviceContainer.appendChild(p);
  });

  // Footer
  const footer = document.getElementById("footer-text");
  footer.textContent =
    data.profile.name +
    (data.lastUpdated ? " · Last updated " + data.lastUpdated : "");
})();
