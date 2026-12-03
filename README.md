# Portfolio

My personal portfolio site, built with plain HTML, CSS and JavaScript (no build step).

**Live:** https://manitainn.github.io/portfolio/

## Run locally

Open `index.html` in your browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server
```

## Structure

```
index.html    page content
styles.css    all styling (colors live in :root at the top)
script.js     skills fade-in + project filter
images/       your photo, project screenshots, skill logos
resume.pdf    add your résumé here
```

## Customising

- **Text:** replace everything in `[brackets]` in `index.html`.
- **Photo:** add `images/me.jpg`, then swap the `.photo-placeholder` div for
  `<img src="images/me.jpg" alt="Photo of Your Name">`.
- **Project screenshots:** put `<img src="images/project-1.png" alt="">` inside each `.project-shot`.
- **Team vs personal:** set `data-type="team"` or `data-type="personal"` on each `<article class="project">`.
- **Skill logos:** replace the letters in a `.skill-icon` with `<img src="images/python.svg" alt="">`.
  Download official logos from each project's own site and follow their brand guidelines.
- **Accent colour:** change `--accent` in `styles.css`.

## Deploy to GitHub Pages

1. Create a new repository named `YOUR-USERNAME.github.io` (for a site at the root URL)
   or any name, e.g. `portfolio`.
2. Upload these files (or `git push` them) to the `main` branch.
3. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. Your site goes live at `https://YOUR-USERNAME.github.io/` (or `/portfolio/`) within a minute or two.
