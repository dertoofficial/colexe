# Colexe — Photo Mosaic Studio

A modular Next.js application for preparing large photo mosaics from pocket-printer-sized photo tiles.

## Stack
- Next.js App Router + React + TypeScript
- Tailwind CSS v4
- Isolated typed domain layer for mosaic calculation
- jsPDF for multi-page PDF export at configured paper dimensions
- Lucide icons and Vitest domain tests

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
npm test
```

## Printer profile
The editable default paper profile is 50 × 76 mm, intended as a starting point for Xiaomi Mi Portable Photo Printer. Exact printable area, margins, firmware and driver scaling must be validated with a physical test print. Printer-driver calibration is not yet implemented.

## Local infrastructure scaffold

A local PostgreSQL + Redis environment is described in `docker-compose.yml`. Copy `.env.example` to `.env` before wiring database/queue integrations. The initial multi-tenant Prisma data model is in `prisma/schema.prisma`; it is a foundation, not yet connected to the running UI.

Start local services with:

```bash
docker compose up -d
```

## Architecture
- `app/`: routes, layout and global design system.
- `docs/architecture.md`: target platform architecture, module boundaries, export workflow and reliability plan.
- `prisma/schema.prisma`: initial workspace/project/printer-profile/export data model.
- `lib/mosaic.ts`: deterministic layout calculation and browser canvas tiling.
- Client-side processing: uploaded images stay in the browser; no image upload API is configured.
- PDF export: each tile is placed on a custom-size PDF page matching configured paper dimensions.

## Deployment
Deploy as a Node.js Next.js app on Vercel or another Next.js-compatible host. Use `npm run build`.
