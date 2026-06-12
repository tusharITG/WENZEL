# Wenzel TCG — Homepage

Static marketing homepage for **Wenzel TCG** ("Ripped Live"). Everything lives in a single
self-contained [`index.html`](index.html) (inline CSS + JS, no build step). Hosted on Vercel.

## Local preview

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy (Vercel)

Zero-config static site:

1. Import the GitHub repo (`tusharITG/WENZEL`) at https://vercel.com/new
2. **Framework Preset:** `Other` — no build command, no install step
3. **Root Directory:** repository root → **Deploy**

`vercel.json` enables clean URLs and sets baseline security headers. Every push to `main`
triggers a production deploy; pull requests get preview URLs automatically.

## Design-time tooling (not shipped)

`tweaks-panel.jsx` and `wenzel-tweaks.jsx` powered a live "Tweaks" editor panel (accent color,
fonts, live-state) used while designing the page. The production `index.html` no longer loads
them — the React/Babel CDN tags and the panel mount were removed so visitors get a clean page.
To re-enable locally, add the React + ReactDOM + `@babel/standalone` script tags and the two
`<script type="text/babel">` includes back before `</body>`.
