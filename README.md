# Train Tracker Showcase (`Train-Tracker-React`)

Modern web showcase and interactive workbench for **[Train-Tracker-AI](https://github.com/VEDANT-PAI/Train-Tracker-AI)**.

## What's New in v2.0

- **Modernized Frontend Stack**:
  - Upgraded from React 18 / Vite 4 / Tailwind 3 / Material Tailwind 2 to **React 19.3**, **Vite 8.4**, **Tailwind CSS v4.3** (`@tailwindcss/vite`), **React Router 7.18**, and **Heroicons 2.2** — eliminating `--legacy-peer-deps` workarounds.
- **Interactive AI Detection Frame Inspector**:
  - Explore real `yolo26n.pt` bounding boxes over trackside camera scenes, switch models (`YOLO26n`, `YOLO11n`, `YOLOv8n`), tune confidence thresholds, and toggle COCO `train` class filtering.
- **IRCTC Schedule Explorer**:
  - Inspect normalized station timetables (`12056`, `12951`, `22436`) with live station filtering and JSON schema view.
- **Architecture & CLI Docs (`/docs`)**:
  - Copyable quickstart commands and full `main.py` CLI flag reference.
- **Automated Tests & CI**:
  - Configured with **Vitest** + **React Testing Library** and GitHub Actions CI.

## Getting Started

```bash
git clone https://github.com/VEDANT-PAI/Train-Tracker-React.git
cd Train-Tracker-React
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production build locally
- `npm test` — Run Vitest unit & integration tests
- `npm run format` — Check Prettier + Tailwind class formatting

## License

MIT License
