# SDD Maturity Model Web App

This project is a full React web app that publishes all existing SDD maturity visualizations as navigable pages.

It includes:
- A homepage index linking every TSX-based page.
- Route-based React pages for all original `.tsx` files.
- Standalone HTML wrappers for the SVG diagrams.
- PNG files are intentionally ignored and not wired into the app.

## Tech Stack

- React 19
- React Router
- Vite
- TypeScript
- Recharts

## Project Structure

- `src/main.tsx`: App entrypoint.
- `src/App.tsx`: Routes + homepage index links.
- `src/styles.css`: Shared app-level styles.
- `public/svg/*.svg`: Serviceable SVG assets.
- `public/svg/*.html`: HTML wrappers for each SVG.
- Root `*.tsx`: Existing visualization components now routed into the app.

## Prerequisites

- Node.js 20+ recommended
- npm 10+ recommended

## Install Dependencies

```bash
npm install
```

## Run the App (Development)

```bash
npm run dev
```

Then open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

The production output is generated in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Routes

### Main index
- `/`

### React pages
- `/change-management`
- `/cost-curve`
- `/governance-compliance`
- `/level-6`
- `/maturity-comparison`
- `/maturity-flow-diagrams`
- `/maturity-workflows`
- `/tools-comparison`
- `/tools-landscape`

### Standalone SVG HTML wrappers
- `/svg/maturity_model.html`
- `/svg/openspec_workflow.html`
- `/svg/speckit_workflow.html`
- `/svg/bmad_workflow.html`

## Notes

- The original root `.tsx` files are imported directly as route pages.
- The standalone SVG wrappers are plain HTML files under `public/svg` so they can be opened directly and embedded where needed.
- PNG assets in the repository are intentionally not referenced.
