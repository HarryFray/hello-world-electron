# Hello World Electron

A small learning project for Electron with **Vite**, **React**, and **TypeScript**. The goal is to understand how an Electron app is organized and how the three process layers work together.

## Quick start

```bash
npm install
npm run dev        # development with hot reload
npm run build      # production build to out/
npm run start      # run the built app
```

## Project structure

```text
src/
├── main/           # Main process (Node.js) — app lifecycle, windows, IPC handlers
│   └── index.ts
├── preload/        # Preload script — secure bridge between main and renderer
│   └── index.ts
└── renderer/       # Renderer process (React UI in Chromium)
    ├── index.html
    └── src/
        ├── main.tsx
        └── App.tsx
```

Build output goes to `out/`:

- `out/main/index.js` — Electron entry (`package.json` `"main"`)
- `out/preload/index.js` — injected into each `BrowserWindow`
- `out/renderer/` — bundled React app

## The three layers

### Main process (`src/main/`)

Runs in Node.js. It owns the application lifecycle: creating windows, handling OS events, and registering IPC handlers. Only the main process can use Node APIs directly.

Start here when you want to add menus, file dialogs, or system integrations.

### Preload script (`src/preload/`)

Runs in a privileged context before the renderer loads. It uses `contextBridge` to expose a small, typed API to the React app via `window.api`.

The renderer cannot access Node or `ipcRenderer` directly when `contextIsolation` is enabled. The preload script is the safe bridge.

### Renderer process (`src/renderer/`)

Your React UI. It behaves like a normal web app, but talks to Electron only through APIs exposed on `window` by the preload script.

## IPC example in this repo

This app includes a minimal round-trip:

1. **Renderer** — `App.tsx` calls `window.api.ping()`
2. **Preload** — `src/preload/index.ts` forwards the call with `ipcRenderer.invoke('ping')`
3. **Main** — `src/main/index.ts` handles it with `ipcMain.handle('ping', ...)`
4. **Response** — the result is returned to React and shown on screen

Trace that flow in those three files to see how processes communicate.

## Dev vs production

| Mode | How the UI loads |
|------|------------------|
| **Dev** (`npm run dev`) | Vite dev server at `http://localhost:...` with HMR |
| **Prod** (`npm run build` + `npm run start`) | Static files from `out/renderer/index.html` |

`electron-vite` handles this switch in `src/main/index.ts` using `is.dev` and `ELECTRON_RENDERER_URL`.

## Where to experiment next

- Add more IPC channels in `src/preload/index.ts` and `src/main/index.ts`
- Create an application menu in the main process
- Open native file dialogs with `dialog.showOpenDialog`
- Package the app with `npm run build:mac` / `build:win` / `build:linux` (uses `electron-builder`)

## Learn more

- [electron-vite docs](https://electron-vite.org/)
- [Electron docs](https://www.electronjs.org/docs/latest/)
