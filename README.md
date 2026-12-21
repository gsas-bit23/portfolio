# Mateen Abbas — Portfolio

A static portfolio site for Mateen Abbas, a crypto builder working on Solana apps and AI agents. The 3D visuals, including the glass-and-neon hero scene and one scene for each project (Towack, Wump, Pumped or Dumped, Poolwise), were rendered with **Bob**, a small 3D modelling and rendering tool.

## Structure

- `index.html` — the page
- `styles.css` — styling
- `app.js` — interactions, including the switch to the interactive 3D hero
- `assets/` — Bob renders as WebP images
- `models/hero-artifact.glb` — interactive 3D hero model (loaded with three.js from `vendor/three/`)
- `previews/scripts/` — the Bob scene sources (`.pipe` files) used to render the visuals

## Run locally

Serve the folder with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

The site is plain static files and can be deployed as-is to any static host such as Vercel.
