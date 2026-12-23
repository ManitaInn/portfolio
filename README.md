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
styles.css    all styling (colors, font sizes and spacing live in :root at the top)
script.js     footer year
images/       your photo and project screenshots
resume.pdf    add your résumé here
```

## Customising

- **Photo:** add `images/me.jpg`, then uncomment the `<img class="avatar">` line at the top of the hero.
- **Project screenshots:** in each `.shot`, replace the `<span class="shot-label">` with
  `<img src="images/finext.png" alt="…">`.
- **Project links:** uncomment the `project-links` line under each project and fill in the URLs.
- **Skills:** edit the two `.chips` lists in the About panel.
- **Accent colour:** change `--accent` in `styles.css`.
- **Font sizes:** change the `--fs-*` values in `styles.css`; every size on the site uses them.

## Deploy to GitHub Pages

1. Create a new repository named `YOUR-USERNAME.github.io` (for a site at the root URL)
   or any name, e.g. `portfolio`.
2. Upload these files (or `git push` them) to the `main` branch.
3. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. Your site goes live at `https://YOUR-USERNAME.github.io/` (or `/portfolio/`) within a minute or two.
