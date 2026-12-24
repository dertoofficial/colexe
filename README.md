# Colexe Studio

<p align="center">
  <img src="./public/brand/repo-cover.svg" alt="Colexe Studio — Photo Mosaic Workspace" width="100%" />
</p>

**Photo mosaic preparation for compact photo printers.**  
**Подготовка фотомозаик для компактных фотопринтеров.**

<p align="center">
  <strong>Plan · Split · Preview · Print</strong><br/>
  <sub>Планируйте · Разделяйте · Проверяйте · Печатайте</sub>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-111111?logo=nextdotjs" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149eca?logo=react" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" />
  <img alt="Tests" src="https://img.shields.io/badge/tests-Vitest-6e9f18?logo=vitest" />
  <img alt="License" src="https://img.shields.io/badge/license-proprietary%20%7C%20all%20rights%20reserved-9883b1" />
  <img alt="Status" src="https://img.shields.io/badge/status-browser--first%20MVP-6f657d" />
</p>

<p align="center">
  <a href="./README.ru.md">Русская документация</a> ·
  <a href="./README.en.md">English documentation</a> ·
  <a href="./LICENSE">Proprietary License</a>
</p>

---

## English

Colexe Studio turns a single photograph into a numbered set of print-sized tiles. Configure the poster and paper dimensions, inspect the mosaic layout, and export individual JPEG tiles or a multi-page PDF.

#<p align="center">
  <img src="./public/brand/colexe-mosaic.svg" alt="Abstract lilac mosaic tile artwork" width="88%" />
</p>

## Product capabilities

- Browser-local image processing for JPEG, PNG and WebP.
- Automatic tile-grid calculation from poster and paper dimensions.
- Portrait, landscape and automatic paper orientation.
- Cover and contain image fitting.
- Numbered tile preview and filmstrip.
- JPEG tile and multi-page PDF export.
- Responsive dark interface with a restrained graphite and lavender visual system.

### Search keywords

Photo mosaic maker, photo mosaic editor, poster tile splitter, printable photo tiles, photo poster printing, JPEG tile export, multi-page PDF print layout, compact photo printer, browser-based image processing, фотомозаика, редактор фотомозаики, разделить фото на листы, печать фотоплаката.

## Technology

Next.js App Router · React · TypeScript · Tailwind CSS v4 · Zod · jsPDF · Vitest · Prisma schema · PostgreSQL and Redis development scaffold.

### Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

### Printer accuracy

The 50 × 76 mm Xiaomi Mi Portable profile is a **preliminary nominal-media preset**, not a verified printable-area calibration. Actual margins, borderless behavior and driver scaling depend on the exact printer, media and print path. Always validate with a test sheet before producing a full poster.

### Privacy

Image decoding, tiling and export currently run in the browser. The application does not configure an image-upload API. Do not add secrets, private photographs, customer information or production credentials to the repository.

### Architecture status

The current product is a browser-first MVP. The Prisma schema and Docker Compose PostgreSQL/Redis services are development foundations; authentication, persistent project storage, object storage and background export workers are not yet connected to the UI.

See [docs/architecture.md](./docs/architecture.md) for the target modular-monolith architecture and incremental delivery plan.

### License and commercial use

**Proprietary — All Rights Reserved. This is not an open-source project.** Viewing this public repository does not grant permission to run, copy, modify, redistribute, sublicense, integrate, or commercially deploy the software. All such use requires a separate written license signed by the rights holder. See the full [LICENSE](./LICENSE) before accessing or using the source code. Product names and printer trademarks belong to their respective owners; no affiliation or endorsement is implied.

---

## Русский

Colexe Studio превращает одну фотографию в пронумерованный набор листов для печати. Настройте размеры плаката и бумаги, проверьте раскладку мозаики и экспортируйте отдельные JPEG-фрагменты или многостраничный PDF.

### Возможности

- Локальная обработка изображений в браузере: JPEG, PNG и WebP.
- Автоматический расчёт сетки по размерам плаката и бумаги.
- Вертикальная, горизонтальная и автоматическая ориентация.
- Режимы заполнения «обрезать по размеру» и «вписать целиком».
- Предпросмотр пронумерованных фрагментов и лента миниатюр.
- Экспорт отдельных JPEG и многостраничного PDF.
- Адаптивный тёмный интерфейс в графитовой и приглушённой лавандовой гамме.

### Технологии

Next.js App Router · React · TypeScript · Tailwind CSS v4 · Zod · jsPDF · Vitest · схема Prisma · заготовка инфраструктуры PostgreSQL и Redis.

### Быстрый запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

### Проверки качества

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

### Точность печати

Профиль Xiaomi Mi Portable с размером 50 × 76 мм — это **предварительная настройка номинального формата бумаги**, а не проверенная калибровка области печати. Реальные поля, печать без рамок и масштабирование зависят от конкретного принтера, бумаги и способа отправки на печать. Перед печатью всего плаката обязательно проверьте тестовый лист.

### Конфиденциальность

Декодирование фотографии, разделение на фрагменты и экспорт сейчас выполняются в браузере. API для загрузки фотографий на сервер не настроен. Не добавляйте в репозиторий секреты, личные фотографии, данные клиентов и рабочие учётные данные.

### Статус архитектуры

Сейчас это браузерный MVP. Схема Prisma и Docker Compose с PostgreSQL/Redis — заготовки для разработки; авторизация, постоянное хранение проектов, объектное хранилище и фоновые задачи экспорта ещё не подключены к интерфейсу.

Целевая архитектура и план развития описаны в [docs/architecture.md](./docs/architecture.md).

### Коммерческое использование

Репозиторий распространяется как проприетарный исходный код. Сам факт доступа к репозиторию не предоставляет разрешения копировать, распространять, передавать по сублицензии или коммерчески развёртывать исходный код без отдельного письменного соглашения. Названия продуктов и товарные знаки производителей принтеров принадлежат их владельцам; проект не заявляет об их поддержке или аффилированности.

---

<p align="center">
  <sub>Built for careful print preparation · Создан для точной подготовки к печати</sub>
</p>
