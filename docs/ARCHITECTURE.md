# Architecture — Libretas Amar

## High-Level Overview
A single-page application (SPA) focused on high-fidelity scroll interactions and 3D product showcase.

## Tech Stack
- **Framework:** Vite (Vanilla Template)
- **Logic:** JavaScript (ES6) + **Three.js** (WebGL Rendering)
- **Styling:** CSS3 (Custom Variables, Sticky Layouts)
- **Assets:** Local PNG textures extracted from source PDFs.

## System Design
- **3D Engine:** Three.js scene with custom geometry to represent the notebook. Controlled via scroll progress.
- **Narrative Scroll:** Sticky container logic that drives both the 3D model and text overlays.
- **Asset Pipeline:** Automated extraction of high-res textures from designer PDFs to the `public/` folder.

## Directory Structure
- `src/main.js`: Entry point and scroll management.
- `src/three-scene.js`: 3D rendering and animation logic.
- `src/style.css`: Global styles and narrative layout.
- `public/`: Processed assets (cover_flat.png, interior_flat.png).

## Integration Points
- **PDF Source:** Master design files for high-fidelity textures.
- **Narrative Doc:** Source for storytelling flow (`nota-amar-guia`).
