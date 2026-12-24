<div align="center">

<img src="./public/brand/repo-cover.svg" alt="Colexe Studio — Photo Mosaic Workspace" width="100%" />

# COLEXE STUDIO

### One photo. A wall-sized story.

**Turn a photograph into a carefully planned set of printable tiles.**

[Русский](./README.ru.md) · [English](./README.en.md) · [License](./LICENSE) · [Architecture](./docs/architecture.md)

<br/>

<img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-17151F?logo=nextdotjs&logoColor=white" />
<img alt="React 19" src="https://img.shields.io/badge/React-19-17151F?logo=react&logoColor=61DAFB" />
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-17151F?logo=typescript&logoColor=3178C6" />
<img alt="Vitest" src="https://img.shields.io/badge/tests-Vitest-17151F?logo=vitest&logoColor=9BCE63" />
<img alt="License" src="https://img.shields.io/badge/license-proprietary-BDA6D1" />

<br/><br/>

**PLAN** &nbsp;·&nbsp; **SPLIT** &nbsp;·&nbsp; **PREVIEW** &nbsp;·&nbsp; **PRINT**

</div>

---

## The idea

A compact photo printer is great for moments. Colexe Studio helps turn those small prints into something bigger.

Choose a photograph, define the final poster size and the paper format, then let the editor calculate a numbered tile layout. Preview the result before exporting the pieces you need.

No complicated desktop publishing workflow. Just a photo, a layout, and a print plan.

## The workspace

<div align="center">
  <img src="./public/brand/readme-product-preview.svg" alt="Colexe Studio workspace concept showing the mosaic preview, poster settings and export panel" width="100%" />
  <sub>Product-interface illustration · Иллюстрация интерфейса продукта</sub>
</div>

## From photo to poster

<table>
<tr>
<td width="25%" valign="top">

**01 — Choose**

Bring in a JPEG, PNG or WebP image.

</td>
<td width="25%" valign="top">

**02 — Configure**

Set poster dimensions, paper size and orientation.

</td>
<td width="25%" valign="top">

**03 — Inspect**

Review the numbered grid and individual tiles.

</td>
<td width="25%" valign="top">

**04 — Export**

Save separate JPEG tiles or a multi-page PDF.

</td>
</tr>
</table>

## What it can do today

- **Image input** — JPEG, PNG and WebP.
- **Browser-local processing** — image decoding, tile generation and export currently happen in the browser.
- **Automatic layout** — calculate rows and columns from poster and paper dimensions.
- **Orientation control** — portrait, landscape or automatic paper orientation.
- **Image fitting** — cover or contain.
- **Tile inspection** — numbered mosaic preview and a thumbnail filmstrip.
- **Print exports** — individual JPEG files and a multi-page PDF.
- **Responsive workspace** — dark graphite surfaces with a restrained lavender accent system.

## Run it locally

You can download the repository and run the current MVP on your own machine for personal, non-commercial evaluation.

```bash
git clone https://github.com/dertoofficial/colexe.git
cd colexe
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Useful commands

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm test           # Vitest
npm run build      # Production build
```

## Built with

| Layer | Tools |
|---|---|
| Application | Next.js 15, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Validation | Zod |
| Print generation | jsPDF |
| Tests | Vitest |
| Infrastructure foundations | Prisma, PostgreSQL, Redis |

## A note on print accuracy

The Xiaomi Mi Portable 50 × 76 mm profile is a **preliminary nominal-media preset**, not a verified printable-area calibration. Actual printable margins, borderless behavior and driver scaling vary by printer, paper and print path.

Please make a test print and verify alignment before producing a full poster.

## Privacy by design — current implementation

Image decoding, tile processing and export currently run locally in the browser. The application does not currently configure a server-side photo-upload API.

This describes the current MVP implementation, not a promise about every future version. Avoid committing private photos, credentials, tokens or customer data.

## Project status

Colexe Studio is an evolving **browser-first MVP**. The Prisma schema and Docker Compose PostgreSQL/Redis services are development foundations; authentication, persistent projects, cloud object storage and background export workers are not yet integrated into the UI.

The [architecture notes](./docs/architecture.md) describe the intended direction and incremental plan.

## License

**Proprietary · All rights reserved.**

The [license](./LICENSE) permits local installation, running, testing and private modifications for personal, non-commercial use. Redistribution, commercial use and public hosted services require separate written permission. Third-party dependencies remain under their respective licenses.

---

<div align="center">

<img src="./public/brand/colexe-mark.svg" width="42" alt="Colexe mark" />

**Made for photos worth making bigger.**

<sub>Colexe Studio · Plan a little. Print a lot.</sub>

</div>
