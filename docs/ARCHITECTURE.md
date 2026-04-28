# Architecture — Libretas Amar

## High-Level Overview
A single-page application (SPA) focused on high-fidelity scroll interactions.

## Tech Stack
- **Framework:** Vite (Vanilla Template)
- **Logic:** JavaScript (ES6)
- **Styling:** CSS3 (Custom Variables, Flexbox, Grid, Transform-based Parallax)
- **Assets:** External (GDrive) + Local (Icons/SVG)

## System Design
- **Parallax Engine:** Uses `requestAnimationFrame` or `IntersectionObserver` with CSS `transform: translate3d` for performance.
- **Asset Loader:** Utility to convert GDrive sharing links into direct download links for `<img>` tags.
- **Data Layer:** Simple JSON-based config for notebook details, potentially fetched from Google Docs export.

## Directory Structure
- `src/main.js`: Entry point.
- `src/parallax.js`: Scroll logic.
- `src/styles.css`: Global styles + Stitch overrides.
- `public/`: Static assets.

## Integration Points
- **Google Stitch:** Source for visual UI and initial HTML structure.
- **Google Drive:** Storage for high-res notebook photos.
- **Google Docs:** Source for pricing and descriptions.
