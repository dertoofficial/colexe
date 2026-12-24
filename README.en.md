# Colexe Studio — English documentation

[Русская версия](./README.ru.md) · [Project overview](./README.md) · [Proprietary License](./LICENSE)

Colexe Studio converts a photograph into a numbered set of print-ready tiles for compact photo printers.

## Features
- JPEG, PNG and WebP input.
- Browser-local image processing.
- Automatic row and column calculation.
- Configurable poster and paper dimensions.
- Portrait, landscape and automatic orientation.
- Cover and contain fitting modes.
- Numbered tile preview.
- Individual JPEG and multi-page PDF export.

## Search keywords
Photo mosaic maker, photo mosaic editor, poster tile splitter, printable photo tiles, photo poster printing, JPEG tile export, multi-page PDF print layout, compact photo printer, browser-based image processing.

## Technology
Next.js 15, React 19, TypeScript, Tailwind CSS v4, Zod, jsPDF and Vitest. Prisma, PostgreSQL and Redis are included as infrastructure scaffolding.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Quality checks
```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Printer profile
The 50 × 76 mm Xiaomi Mi Portable setting is a preliminary nominal-media preset, not a guarantee of printable-area accuracy. Validate margins and scaling with a test print on the exact device and paper.

## Privacy
Image processing and export currently happen locally in the browser. No server-side photo upload is configured. Never commit .env files, tokens, passwords, user photos or customer data. Use .env.example as a template.

## Architecture status
This is a browser-first MVP. The Prisma schema and Docker Compose services are scaffolding; authentication, cloud storage, persistent projects and background workers are not connected to the UI yet. See [docs/architecture.md](./docs/architecture.md).

## Commercial status
The license permits downloading, local installation, running, testing and private modifications for personal, non-commercial use. Redistribution of source code or modified versions, commercial use and public hosting require separate written permission. Trademarks belong to their respective owners.
