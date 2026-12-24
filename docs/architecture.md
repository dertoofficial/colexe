# Colexe Studio — scalable platform architecture

## Product direction

Colexe is a print-production workspace: users create mosaic projects, configure printer/paper profiles, calculate tile layouts, review numbered sheets, and export print-ready files. The current repository is a **browser-first MVP**. This document describes the production architecture and an incremental path; it does not claim that cloud services are already implemented.

## Architecture decision: modular monolith + asynchronous workers

Start with a modular monolith rather than premature microservices. One deployable Next.js application owns the product API and UI. Heavy or long-running work is moved to background workers. Modules have explicit boundaries and communicate through application contracts.

```mermaid
flowchart TB
  U[Creator / Browser] --> CDN[CDN + WAF]
  CDN --> WEB[Next.js App Router]
  WEB --> AUTH[Identity & Workspace]
  WEB --> API[Application API]
  API --> PROJECTS[Projects Module]
  API --> PROFILES[Printer Profiles Module]
  API --> EXPORTS[Export Orchestrator]
  PROJECTS --> PG[(PostgreSQL)]
  PROFILES --> PG
  EXPORTS --> PG
  EXPORTS --> OBJ[(S3-compatible Object Storage)]
  EXPORTS --> Q[(Redis / BullMQ)]
  Q --> WORKER[Image Processing Workers]
  WORKER --> OBJ
  WORKER --> PG
  WEB --> OBS[OpenTelemetry]
  API --> OBS
  WORKER --> OBS
```

## Technology choices

| Layer | Production direction | Responsibility |
|---|---|---|
| Web | Next.js App Router, React, TypeScript | Workspace UI, server rendering, authenticated application routes |
| UI system | Tailwind CSS, accessible component primitives, Storybook | Design tokens, reusable controls, visual regression |
| Domain | TypeScript modules, Zod contracts | Mosaic geometry, print constraints, project rules |
| API | Route Handlers initially; typed service layer | Authenticated commands and queries |
| Database | PostgreSQL + Prisma | Users, workspaces, projects, print profiles, export metadata |
| Queue | Redis + BullMQ | Durable export jobs, retries, progress and concurrency limits |
| Media | S3-compatible object storage | Original assets and generated exports; signed URLs |
| Image engine | Dedicated Node worker; Sharp where supported | Resize, color conversion, tile generation, PDF assembly |
| Observability | OpenTelemetry + structured logs + error tracking | Traces, metrics, errors and job diagnostics |
| Delivery | Docker, GitHub Actions, managed container platform | Reproducible builds, CI, staged releases |

## Domain boundaries

- **Identity & tenancy** — user identity, workspace membership, roles and authorization.
- **Projects** — project lifecycle, source asset references, dimensions and revisions.
- **Mosaic engine** — deterministic layout calculation, crop strategy, tile numbering and print geometry. Pure domain code; no database or framework imports.
- **Printer profiles** — device model, paper dimensions, printable area, margins, orientation and calibration version. Profiles must distinguish nominal paper size from verified printable area.
- **Media** — upload policy, MIME validation, object lifecycle, signed access.
- **Exports** — export requests, job state, artifact metadata, retention and download authorization.
- **Billing (later)** — plans, quotas and entitlements; never mix billing checks into image geometry.

## Data flow: export

1. Browser requests an export for a project revision.
2. API validates workspace membership, settings and quota.
3. API stores an export record and enqueues a job.
4. Worker fetches the source asset, calculates the immutable layout snapshot and renders tiles/PDF.
5. Worker writes artifacts to object storage and updates job status.
6. Browser polls or subscribes to job progress, then downloads a short-lived signed URL.

The export job must be idempotent. Use a stable idempotency key derived from project revision + settings + output format. Retries must not create duplicate artifacts.

## Reliability and security

- Enforce workspace-scoped authorization on every project, asset and export lookup (prevent IDOR).
- Validate file signatures, MIME type, dimensions and decoded pixel count; enforce upload and decompression limits.
- Use signed upload/download URLs, private buckets, encryption at rest and lifecycle cleanup.
- Never trust client-provided print dimensions or calculated tile counts; validate on the server.
- Apply queue concurrency limits, bounded retries with backoff, dead-letter handling and job timeouts.
- Keep secrets in the deployment secret manager; commit only `.env.example`.
- Record audit events for membership, profile and export changes.
- Add database backups, restore drills, rate limits and abuse monitoring before public launch.

## Print accuracy policy

The 50 × 76 mm profile is only a starting assumption for the Xiaomi Mi Portable Photo Printer. A production profile must separately record nominal media size, measured printable area, safe margins, borderless behavior and calibration revision. Do not promise exact physical output until validated with test prints on the exact printer, paper and driver settings.

## Repository evolution

The current codebase is intentionally kept deployable as a small MVP. Add infrastructure in vertical slices:

1. Extract and test domain contracts and geometry.
2. Add PostgreSQL/Prisma persistence for projects and profiles.
3. Add identity and workspace tenancy.
4. Add private object storage and signed uploads.
5. Move expensive exports to BullMQ workers.
6. Add observability, quotas, audit log and operational runbooks.

Do not split modules into separate microservices until independent scaling, ownership or release cadence justifies the operational cost.
