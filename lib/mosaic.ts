import { z } from "zod";

const settingsSchema = z.object({
  posterWidthCm: z.number().finite().min(5).max(500),
  posterHeightCm: z.number().finite().min(5).max(500),
  paperWidthMm: z.number().finite().min(10).max(200),
  paperHeightMm: z.number().finite().min(10).max(200),
  orientation: z.enum(["auto", "portrait", "landscape"]),
  fit: z.enum(["cover", "contain"]),
  maxTiles: z.number().int().positive().max(400).optional()
});

export type MosaicSettings = {
  posterWidthCm: number;
  posterHeightCm: number;
  paperWidthMm: number;
  paperHeightMm: number;
  orientation: "auto" | "portrait" | "landscape";
  fit: "cover" | "contain";
  maxTiles?: number;
};

export type MosaicLayout = {
  columns: number;
  rows: number;
  paperWidthMm: number;
  paperHeightMm: number;
  actualWidthCm: number;
  actualHeightCm: number;
  tileCount: number;
};

export type Tile = { index: number; row: number; column: number; dataUrl: string };

export const MAX_TOTAL_TILE_PIXELS = 80_000_000;
const MAX_TILE_WIDTH = 1200;

export function getTileRasterSize(layout: Pick<MosaicLayout, "paperWidthMm" | "paperHeightMm" | "tileCount">) {
  const aspectRatio = layout.paperHeightMm / layout.paperWidthMm;
  const pixelBudget = Math.max(1, Math.floor(MAX_TOTAL_TILE_PIXELS / layout.tileCount));
  const width = Math.max(1, Math.min(MAX_TILE_WIDTH, Math.floor(Math.sqrt(pixelBudget / aspectRatio))));
  const height = Math.max(1, Math.floor(width * aspectRatio));

  return { width, height };
}

export function calculateLayout(settings: MosaicSettings): MosaicLayout {
  const parsed = settingsSchema.safeParse(settings);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Некорректные настройки.");
  }

  const { posterWidthCm, posterHeightCm } = parsed.data;
  let paperWidthMm = parsed.data.paperWidthMm;
  let paperHeightMm = parsed.data.paperHeightMm;
  const portrait = parsed.data.orientation === "portrait"
    || (parsed.data.orientation === "auto" && posterHeightCm >= posterWidthCm);

  if ((portrait && paperWidthMm > paperHeightMm) || (!portrait && paperWidthMm < paperHeightMm)) {
    [paperWidthMm, paperHeightMm] = [paperHeightMm, paperWidthMm];
  }

  const columns = Math.max(1, Math.ceil(posterWidthCm / (paperWidthMm / 10)));
  const rows = Math.max(1, Math.ceil(posterHeightCm / (paperHeightMm / 10)));
  const tileCount = columns * rows;

  if (tileCount > (parsed.data.maxTiles ?? 400)) {
    throw new Error("Слишком много фрагментов. Уменьшите размер плаката или увеличьте размер бумаги.");
  }

  return {
    columns,
    rows,
    paperWidthMm,
    paperHeightMm,
    actualWidthCm: columns * paperWidthMm / 10,
    actualHeightCm: rows * paperHeightMm / 10,
    tileCount
  };
}

export function splitImage(
  image: HTMLImageElement,
  settings: MosaicSettings,
  layout: MosaicLayout
): Tile[] {
  if (!image.naturalWidth || !image.naturalHeight) {
    throw new Error("Исходное изображение не загружено или повреждено.");
  }

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas недоступен в этом браузере.");

  const targetWidth = 2400;
  const targetHeight = Math.max(1, Math.round(targetWidth * layout.actualHeightCm / layout.actualWidthCm));
  const pixelScale = Math.min(1, Math.sqrt(24_000_000 / (targetWidth * targetHeight)));
  canvas.width = Math.max(1, Math.round(targetWidth * pixelScale));
  canvas.height = Math.max(1, Math.round(targetHeight * pixelScale));
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const scale = settings.fit === "cover"
    ? Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight)
    : Math.min(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  ctx.drawImage(image, (canvas.width - drawWidth) / 2, (canvas.height - drawHeight) / 2, drawWidth, drawHeight);

  const tiles: Tile[] = [];
  for (let row = 0; row < layout.rows; row += 1) {
    for (let column = 0; column < layout.columns; column += 1) {
      const x1 = Math.round(column * canvas.width / layout.columns);
      const y1 = Math.round(row * canvas.height / layout.rows);
      const x2 = Math.round((column + 1) * canvas.width / layout.columns);
      const y2 = Math.round((row + 1) * canvas.height / layout.rows);
      const tileCanvas = document.createElement("canvas");
      const tileSize = getTileRasterSize(layout);
      tileCanvas.width = tileSize.width;
      tileCanvas.height = tileSize.height;
      const tileContext = tileCanvas.getContext("2d");
      if (!tileContext) throw new Error("Не удалось создать фрагмент.");

      tileContext.drawImage(
        canvas,
        x1, y1, x2 - x1, y2 - y1,
        0, 0, tileCanvas.width, tileCanvas.height
      );
      tiles.push({
        index: tiles.length + 1,
        row,
        column,
        dataUrl: tileCanvas.toDataURL("image/jpeg", 0.95)
      });
    }
  }
  return tiles;
}
