# AFTERGLOW — A Museum of Things That Never Existed

An original experimental digital museum: impossible artifacts, atmospheric interactions, tiny secrets, and a visitor wall for leaving a trace.

## Features

- Immersive editorial landing page with animated abstract sculpture
- Six original CSS-generated artifact artworks
- Category filtering and accessible artifact detail modal
- Save artifacts to a personal cabinet (localStorage)
- Random curator whispers
- Visitor trace wall stored locally in the browser
- Daylight / blue-hour atmosphere toggle
- Cursor-reactive glow, subtle grain, motion and responsive layouts
- Hidden keyboard easter egg: type `after`
- Reduced-motion support and mobile layouts
- No build step, framework, API key, or backend required

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, you can also use VS Code Live Server.

## Deploy with GitHub Pages

1. Create a public repository named `afterglow-museum`.
2. Upload `index.html`, `styles.css`, `script.js`, and this README to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.

## Project structure

```text
afterglow-museum/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Notes

Visitor traces and saved artifacts are stored in the visitor's browser using localStorage. They are not shared between visitors. A shared community wall would require a backend and moderation layer.

Typography is loaded from Google Fonts when online; the site remains usable with fallback fonts when offline.

## License

MIT
