"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine, Check, ChevronDown, Crop, Download, Eye, FileImage, FileText,
  Grid2X2, Home, ImagePlus, Layers, Palette, Printer,
  Settings2, ShieldCheck, SlidersHorizontal, Sparkles, Upload, WandSparkles
} from "lucide-react";
import { jsPDF } from "jspdf";
import { calculateLayout, splitImage, type MosaicLayout, type MosaicSettings, type Tile } from "@/lib/mosaic";

const defaults: MosaicSettings = {
  posterWidthCm: 30, posterHeightCm: 45, paperWidthMm: 50, paperHeightMm: 76,
  orientation: "auto", fit: "cover"
};

export default function HomePage() {
  const [settings, setSettings] = useState(defaults);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [layout, setLayout] = useState<MosaicLayout | null>(null);
  const [imageName, setImageName] = useState("");
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const [activeTool, setActiveTool] = useState("grid");
  const fileRef = useRef<HTMLInputElement>(null);
  const preview = tiles.slice(0, 36);

  function patch<K extends keyof MosaicSettings>(key: K, value: MosaicSettings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  async function processFile(file?: File) {
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      setError("Файл слишком большой. Максимальный размер — 25 МБ.");
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Поддерживаются JPG, PNG и WebP.");
      return;
    }
    setBusy(true);
    setError("");
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Не удалось прочитать изображение."));
        img.src = url;
      });
      if (img.naturalWidth * img.naturalHeight > 40_000_000) {
        throw new Error("Изображение слишком большое для обработки в браузере (лимит 40 Мп).");
      }
      const nextLayout = calculateLayout(settings);
      const nextTiles = splitImage(img, settings, nextLayout);
      setTiles(nextTiles);
      setLayout(nextLayout);
      setImageName(file.name);
      setSourceFile(file);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Неизвестная ошибка");
    } finally {
      URL.revokeObjectURL(url);
      setBusy(false);
    }
  }

  function recalculate() {
    if (!sourceFile) {
      setError("Сначала загрузите фотографию.");
      return;
    }
    void processFile(sourceFile);
  }

  function exportPdf() {
    if (!layout || !tiles.length) return;
    const landscape = layout.paperWidthMm > layout.paperHeightMm;
    const doc = new jsPDF({
      orientation: landscape ? "landscape" : "portrait",
      unit: "mm",
      format: [layout.paperWidthMm, layout.paperHeightMm],
      compress: true
    });
    tiles.forEach((tile, index) => {
      if (index) doc.addPage([layout.paperWidthMm, layout.paperHeightMm], landscape ? "landscape" : "portrait");
      doc.addImage(tile.dataUrl, "JPEG", 0, 0, layout.paperWidthMm, layout.paperHeightMm, undefined, "FAST");
    });
    doc.save("colexe-photo-mosaic.pdf");
  }

  function exportImages() {
    tiles.forEach((tile) => {
      const anchor = document.createElement("a");
      anchor.href = tile.dataUrl;
      anchor.download = `colexe-tile-${String(tile.index).padStart(3, "0")}.jpg`;
      anchor.click();
    });
  }

  const nav = [
    { label: "Проекты", icon: Home },
    { label: "Новая мозаика", icon: ImagePlus, active: true },
    { label: "Шаблоны", icon: Grid2X2 },
    { label: "Профили печати", icon: Printer },
    { label: "Экспорт", icon: Download },
    { label: "Настройки", icon: Settings2 }
  ];

  return (
    <main className="studio-shell">
      <aside className="sidebar">
        <Link className="brand" href="/" aria-label="Colexe Studio home">
          <span className="brand-mark" aria-hidden="true" />
          <span><strong>COLEXE</strong><small>STUDIO</small></span>
        </Link>
        <nav className="side-nav" aria-label="Главная навигация">
          {nav.map(({ label, icon: Icon, active }) => (
            <button key={label} className={`nav-item ${active ? "active" : ""}`} type="button" disabled={!active} aria-current={active ? "page" : undefined}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-printer">
          <div className="printer-visual"><Printer size={34} strokeWidth={1.25} /></div>
          <strong>Xiaomi Mi Portable</strong>
          <span>Photo Printer</span>
          <div className="connected"><i /> Профиль выбран</div>
        </div>
        <div className="sidebar-foot">
          <span className="sidebar-foot-mark">✦</span>
          <div><strong>Colexe Studio</strong><small>Рабочее пространство</small></div>
        </div>
      </aside>

      <section className="app-main">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><b>/</b><h1 className="page-heading">Редактор фотомозаики</h1></div>
          <div className="top-actions">
            <span className="draft-status"><i /> Черновик <ChevronDown size={14} /></span>
            <button className="export-top" onClick={exportPdf} disabled={!tiles.length}><Download size={16} /> Экспорт <ChevronDown size={14} /></button>
          </div>
        </header>

        <div className="workspace-grid">
          <section className="editor-column">
            <div className="workspace-intro">
              <div className="workspace-intro-copy">
                <span className="workspace-eyebrow"><Sparkles size={12} /> CREATIVE WORKSPACE</span>
                <h2>Превратите фотографию в большую историю.</h2>
                <p>Соберите точную фотомозаику — от первого кадра до готовых листов для печати.</p>
              </div>
              <div className="workspace-intro-art" aria-hidden="true">
                <span className="intro-tile intro-tile-one" />
                <span className="intro-tile intro-tile-two" />
                <span className="intro-tile intro-tile-three" />
                <span className="intro-tile intro-tile-four" />
              </div>
            </div>
            <div className="editor-toolbar">
              <div className="tool-group">
                <button className="tool-button selected"><SlidersHorizontal size={16} /> Выбор</button>
                <button className="tool-button" onClick={() => setActiveTool("crop")}><Crop size={16} /> Кадрирование</button>
                <button className="tool-button" onClick={() => setActiveTool("adjust")}><WandSparkles size={16} /> Коррекция</button>
                <button className="tool-button" onClick={() => setActiveTool("preview")}><Eye size={16} /> Просмотр</button>
              </div>
              <span className="zoom-label">100% <ChevronDown size={13} /></span>
            </div>

            <div className="canvas-stage">
              <div className="canvas-tools">
                {[
                  { id: "layers", icon: Layers, label: "Слои" },
                  { id: "grid", icon: Grid2X2, label: "Сетка" },
                  { id: "palette", icon: Palette, label: "Цвет" },
                  { id: "fit", icon: Crop, label: "Размер" },
                  { id: "adjust", icon: SlidersHorizontal, label: "Настройки" }
                ].map(({ id, icon: Icon, label }) => (
                  <button key={id} className={activeTool === id ? "canvas-tool active" : "canvas-tool"} onClick={() => setActiveTool(id)} aria-label={label}>
                    <Icon size={18} />
                  </button>
                ))}
              </div>
              {layout && tiles.length ? (
                <div className="mosaic-preview" style={{ gridTemplateColumns: `repeat(${layout.columns}, minmax(0, 1fr))` }}>
                  {preview.map((tile) => (
                    <div className="mosaic-tile" key={tile.index} style={{ aspectRatio: `${layout.paperWidthMm}/${layout.paperHeightMm}` }}>
                      <img src={tile.dataUrl} alt={`Фрагмент ${tile.index}`} />
                      <span>{String(tile.index).padStart(2, "0")}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <button
                  className={`empty-canvas ${drag ? "dragging" : ""}`}
                  onClick={() => fileRef.current?.click()}
                  onDragOver={(event) => { event.preventDefault(); setDrag(true); }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={(event) => { event.preventDefault(); setDrag(false); void processFile(event.dataTransfer.files[0]); }}
                  type="button"
                >
                  <span className="empty-icon"><Upload size={27} /></span>
                  <strong>Загрузите фотографию</strong>
                  <span>Перетащите файл сюда или нажмите, чтобы выбрать</span>
                  <small>JPG · PNG · WEBP</small>
                </button>
              )}
              <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(event) => { void processFile(event.target.files?.[0]); event.currentTarget.value = ""; }} />
            </div>

            <div className="filmstrip">
              <div className="filmstrip-heading"><strong>Фрагменты</strong><span>{layout ? `${layout.tileCount} листов` : "Предпросмотр появится здесь"}</span></div>
              <div className="filmstrip-items">
                {preview.length ? preview.slice(0, 12).map((tile) => (
                  <div className="film-item" key={tile.index}><img src={tile.dataUrl} alt="" /><span>{String(tile.index).padStart(2, "0")}</span></div>
                )) : <div className="filmstrip-empty">Загрузите фото, чтобы увидеть отдельные листы</div>}
              </div>
            </div>
            <div className="statusbar">
              <span><Check size={14} /> Обработка выполняется локально</span>
              <span><ShieldCheck size={14} /> Фото не отправляется на сервер</span>
              <span className="status-ready">{layout ? "Макет готов к экспорту" : "Ожидание изображения"}</span>
            </div>
          </section>

          <aside className="settings-panel">
            <div className="panel-title"><span className="panel-icon"><Settings2 size={19} /></span><div><strong>Параметры плаката</strong><small>Настройте будущую мозаику</small></div><span className="panel-premium-tag">STUDIO</span></div>
            <div className="settings-section">
              <label>Размер готового плаката <span className="unit-note">см</span></label>
              <div className="dimension-row">
                <input className="studio-input" type="number" min="5" max="500" step=".5" value={settings.posterWidthCm} onChange={(e) => patch("posterWidthCm", Number(e.target.value))} aria-label="Ширина плаката в сантиметрах" />
                <span>×</span>
                <input className="studio-input" type="number" min="5" max="500" step=".5" value={settings.posterHeightCm} onChange={(e) => patch("posterHeightCm", Number(e.target.value))} aria-label="Высота плаката в сантиметрах" />
              </div>
            </div>
            <div className="settings-section">
              <label><Printer size={15} /> Профиль принтера</label>
              <div className="profile-select"><span className="profile-dot" /> Xiaomi Mi Portable Photo Printer <ChevronDown size={15} /></div>
              <small className="field-hint">Профиль предварительный — точная область печати требует калибровки.</small>
            </div>
            <div className="settings-section">
              <label><FileImage size={15} /> Размер бумаги</label>
              <div className="dimension-row">
                <input className="studio-input" type="number" min="10" max="200" value={settings.paperWidthMm} onChange={(e) => patch("paperWidthMm", Number(e.target.value))} aria-label="Ширина бумаги в миллиметрах" />
                <span>×</span>
                <input className="studio-input" type="number" min="10" max="200" value={settings.paperHeightMm} onChange={(e) => patch("paperHeightMm", Number(e.target.value))} aria-label="Высота бумаги в миллиметрах" />
              </div>
              <small className="field-hint">Миллиметры · начальное значение 50 × 76</small>
            </div>
            <div className="settings-section">
              <label>Ориентация</label>
              <div className="segmented">
                <button className={settings.orientation !== "landscape" ? "chosen" : ""} onClick={() => patch("orientation", "portrait")}>Вертикальная</button>
                <button className={settings.orientation === "landscape" ? "chosen" : ""} onClick={() => patch("orientation", "landscape")}>Горизонтальная</button>
              </div>
              <button className="text-action" onClick={() => patch("orientation", "auto")}>Автоматически</button>
            </div>
            <div className="settings-section">
              <label>Заполнение фотографии</label>
              <select className="studio-input full-input" value={settings.fit} onChange={(e) => patch("fit", e.target.value as MosaicSettings["fit"])}>
                <option value="cover">Заполнить всю сетку</option>
                <option value="contain">Вписать целиком</option>
              </select>
            </div>
            <div className="layout-summary">
              <div><Grid2X2 size={17} /><span>Расчётная сетка</span><strong>{layout ? `${layout.columns} × ${layout.rows}` : "—"}</strong></div>
              <div><ImagePlus size={17} /><span>Количество листов</span><strong>{layout ? layout.tileCount : "—"}</strong></div>
              <div><Crop size={17} /><span>Итоговый размер</span><strong>{layout ? `${layout.actualWidthCm.toFixed(1)} × ${layout.actualHeightCm.toFixed(1)} см` : "—"}</strong></div>
            </div>
            <div className="calibration-warning"><Sparkles size={16} /><span>Фактические поля печати могут отличаться. Перед большим тиражом проверьте тестовый лист.</span></div>
            <button className="recalculate-button" onClick={recalculate} disabled={!sourceFile || busy}>{busy ? "Обработка…" : "Пересчитать мозаику"}</button>
            {error && <p className="error-message">{error}</p>}
            {layout && <div className="export-actions"><button onClick={exportImages}><FileImage size={15} /> JPG</button><button onClick={exportPdf}><FileText size={15} /> PDF <ArrowDownToLine size={14} /></button></div>}
          </aside>
        </div>
      </section>
    </main>
  );
}
