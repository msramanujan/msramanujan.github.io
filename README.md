# Academic Homepage

A lightweight, zero-build static homepage migrated from `https://ramanujanms.faculty.bio`.

## Files

- `content.js` — **the only file you need to edit** to update your bio, links, publications, students/postdocs, talks, service, or events.
- `index.html` — page structure.
- `styles.css` — styling (responsive, automatic light/dark mode, print-friendly).
- `app.js` — renders `content.js` into the page and powers the publication type filter.

## Preview Locally

Double-click `index.html` to open it in any browser, or run a local server:

```bash
python3 -m http.server 8000
```

and visit `http://localhost:8000`.

## Before Leaving faculty.bio

1. **Save your profile photo locally:** Currently `profile.photo` in `content.js` still points to faculty.bio's Cloudinary URL. Save your photo as `assets/photo.jpg` (or `.webp`) and update `photo: "assets/photo.jpg"` in `content.js`.
2. **Fill in a few placeholders:**
   - Uncomment and fill in your Email, DBLP, Google Scholar, or ORCID links in `profile.links`.
   - Add the author list for the SODA 2026 paper (`Augmenting to 4-vertex connectivity is fixed-parameter tractable`).
   - Optionally add `links: [{ label: "PDF", url: "..." }, { label: "arXiv", url: "..." }]` to any publication.

## Hosting Options

Because there is no build step, you can upload these 4 files (plus `assets/`) anywhere:

- **GitHub Pages (free):** Create a repo named `<username>.github.io`, push these files, and enable Pages in Settings.
- **Warwick webspace:** Copy the files directly into your department public HTML directory.
- **Netlify / Cloudflare Pages:** Drag and drop the folder or connect the Git repo.
