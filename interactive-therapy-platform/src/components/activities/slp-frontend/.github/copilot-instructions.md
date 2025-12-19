# Copilot instructions for slp-frontend

This repo is a small React + Vite single-page authoring app (no backend here). Keep guidance concise and specific to local patterns so an AI agent can be productive immediately.

Key points
- Run & build: use `npm run dev` (Vite) for local dev, `npm run build` to build, `npm run preview` to verify the production bundle. See `package.json` scripts.
- UI framework: Material UI + Emotion. Theme is in `src/theme/theme.js` and wrapped at the top level in `src/App.jsx`.
- Navigation: there is no router; page switching is driven by local state in `src/App.jsx` and `src/layouts/MainLayout.jsx`. Change pages by updating the `currentPage` state or the `onNavigate` callback.
- Canvas and drag/drop: the interactive board uses Fabric.js in `src/components/CanvasBoard.jsx`. Dragged cards are transferred via `dataTransfer` as JSON (`application/json`) from `CreateBoard` -> `CanvasBoard`.
- Speech: text-to-speech is handled by `src/utils/speakText.js` via the Web Speech API (browser-only). The function is exported as a named export `speakText`.
- Card objects: `CreateBoard.jsx` composes `AACCard`, `AddCardModal`, and passes card objects `{ id, labelEnglish, labelNative, image }`. `CanvasBoard` generates SVG placeholders when `image` is missing.

Project-specific conventions and patterns
- Single-state navigation: prefer updating `currentPage` instead of adding a router unless you intentionally add route URLs. See `App.jsx` for the switch pattern used throughout.
- MUI styling: use the theme and `sx` prop; many components rely on theme breakpoints (see `MainLayout.jsx`). Follow existing `sx` style shapes rather than adding separate CSS files.
- Fabric canvas lifecycle: `CanvasBoard.jsx` initializes and disposes a Fabric canvas inside a `useEffect`. When changing canvas behavior, follow the same pattern (init in effect; dispose on cleanup; use refs for DOM nodes).
- Drag/drop contract: the drag source uses `e.dataTransfer.setData('application/json', JSON.stringify(card))`. Consumers expect that exact MIME and JSON shape.
- Speech voice selection: `speakText` prefers locale-specific voices (tries `en-IN`/`ta-IN` then broad matches). Keep that approach when adding new locales.

Integration points & external deps
- Fabric.js (`fabric`) — core canvas drawing and grouping. See `src/components/CanvasBoard.jsx`.
- MUI (`@mui/material`, `@mui/icons-material`) + Emotion — UI components and theming.
- Browser Web Speech API — no npm package; code assumes running in a browser.

Typical agent tasks and examples
- Add a new toolbar action that exports the current canvas to PNG: look at `CanvasBoard.jsx` to get the fabric canvas instance (`fabricCanvas` state). Use `fabricCanvas.toDataURL()` and add a new Button in `CreateBoard.jsx` action bar.
- Make cards removable: locate card groups in `CanvasBoard.jsx` (fabric Group objects) and add a context menu or 'delete' keyboard handler that removes the selected group via `fabricCanvas.remove(obj)`.
- Add persisted save/load: serialize cards using Fabric's `canvas.toJSON()` and reconstruct with `fabric.util.enlivenObjects`. Update `CreateBoard.jsx` to call save and restore files.

Notes for code edits
- Preserve existing prop shapes and dataTransfer MIME (`application/json`) to avoid breaking drag/drop.
- Prefer small, incremental PRs that change one UI area at a time (Canvas logic is delicate). When modifying Fabric behavior, run the dev server and test resize + drag/drop manually.
- No tests are present in the repo; run and manually verify UI flows after changes unless you add unit/integration tests.

Files to inspect for context
- `package.json` — scripts and deps
- `src/App.jsx` — top-level page selection
- `src/layouts/MainLayout.jsx` — sidebar/menu and layout patterns
- `src/pages/CreateBoard.jsx` — card palette, action bar, and where Drag start is set
- `src/components/CanvasBoard.jsx` — Fabric logic, slots/grid, drop handling
- `src/utils/speakText.js` — TTS helper

If anything here is unclear or you want more examples (e.g., specific code snippets for export/save/load), tell me which area to expand and I will iterate.
