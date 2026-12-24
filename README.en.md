<div align="center">

<img src="./public/brand/repo-cover.svg" alt="Colexe Studio — photo mosaic editor" width="100%" />

# COLEXE STUDIO

### One photograph. A wall-sized story.

**Turn a photo into a carefully planned set of printable tiles.**

[Project overview](./README.md) · [Русская версия](./README.ru.md) · [License](./LICENSE) · [Architecture](./docs/architecture.md)

<img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-17151F?logo=nextdotjs&logoColor=white" />
<img alt="React 19" src="https://img.shields.io/badge/React-19-17151F?logo=react&logoColor=61DAFB" />
<img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-17151F?logo=typescript&logoColor=3178C6" />
<img alt="Vitest" src="https://img.shields.io/badge/tests-Vitest-17151F?logo=vitest&logoColor=9BCE63" />
<img alt="License" src="https://img.shields.io/badge/license-proprietary-BDA6D1" />

**PLAN** · **SPLIT** · **PREVIEW** · **PRINT**

</div>

---

## The idea

A compact photo printer is made for small prints. Colexe Studio helps turn those prints into something bigger.

Choose a photograph, set the final poster dimensions and paper format, then let the editor calculate a numbered tile layout. Inspect the result before exporting the pieces you need.

## The workspace

<div align="center">
  <img src="./public/brand/readme-product-preview.svg" alt="Colexe Studio workspace illustration" width="100%" />
  <sub>Product-interface illustration</sub>
</div>

## From photo to poster

1. **Choose** — bring in a JPEG, PNG or WebP image.
2. **Configure** — set poster dimensions, paper size and orientation.
3. **Inspect** — review the numbered grid and individual tiles.
4. **Export** — save separate JPEG tiles or a multi-page PDF.

## Current capabilities

- Browser-local image decoding, tile processing and export.
- Automatic row and column calculation from poster and paper dimensions.
- Portrait, landscape and automatic paper orientation.
- Cover and contain image fitting.
- Numbered mosaic preview and thumbnail filmstrip.
- Individual JPEG and multi-page PDF export.
- Responsive graphite workspace with restrained lavender accents.

## Run locally

The current MVP can be downloaded and run on your own machine for personal, non-commercial evaluation.

```bash
git clone https://github.com/dertoofficial/colexe.git
cd colexe
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Project commands

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm test           # Vitest
npm run build      # Production build
```

## Technology

| Layer | Tools |
|---|---|
| Application | Next.js 15, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Validation | Zod |
| Print generation | jsPDF |
| Tests | Vitest |
| Infrastructure foundations | Prisma, PostgreSQL, Redis |

## Print accuracy

The Xiaomi Mi Portable 50 × 76 mm profile is a **preliminary nominal-media preset**, not a verified printable-area calibration. Actual margins, borderless behavior and driver scaling vary by printer, paper and print path.

Make a test print and verify alignment before producing a full poster.

## Privacy

Image decoding, tile processing and export currently run locally in the browser. No server-side photo-upload API is configured.

This describes the current MVP implementation, not a guarantee about future versions. Avoid committing private photos, credentials, tokens or customer data.

## Project status

Colexe Studio is an evolving **browser-first MVP**. The Prisma schema and Docker Compose PostgreSQL/Redis services are development foundations; authentication, persistent projects, cloud object storage and background export workers are not yet integrated into the UI.

See the [architecture notes](./docs/architecture.md) for the intended direction and incremental plan.

## License

**Proprietary · All rights reserved.**

The [license](./LICENSE) permits local installation, running, testing and private modifications for personal, non-commercial use. Redistribution, commercial use and public hosted services require separate written permission. Third-party dependencies remain under their respective licenses.

---

<div align="center">

<img src="./public/brand/colexe-mark.svg" width="42" alt="Colexe mark" />

**Made for photos worth making bigger.**

<sub>Colexe Studio · Plan a little. Print a lot.</sub>

</div>
