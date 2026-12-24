import { describe, expect, it } from "vitest";
import { calculateLayout, getTileRasterSize, MAX_TOTAL_TILE_PIXELS } from "./mosaic";

const defaults = {
  posterWidthCm: 30,
  posterHeightCm: 45,
  paperWidthMm: 50,
  paperHeightMm: 76,
  orientation: "auto" as const,
  fit: "cover" as const
};

describe("calculateLayout", () => {
  it("calculates the default portrait mosaic", () => {
    const result = calculateLayout(defaults);
    expect(result).toMatchObject({ columns: 6, rows: 6, tileCount: 36 });
    expect(result.actualWidthCm).toBeCloseTo(30);
    expect(result.actualHeightCm).toBeCloseTo(45.6);
  });

  it("rotates paper dimensions for landscape projects", () => {
    const result = calculateLayout({ ...defaults, posterWidthCm: 45, posterHeightCm: 30 });
    expect(result).toMatchObject({ paperWidthMm: 76, paperHeightMm: 50 });
  });

  it("honours an explicit portrait orientation", () => {
    const result = calculateLayout({ ...defaults, posterWidthCm: 45, posterHeightCm: 30, orientation: "portrait" });
    expect(result.paperWidthMm).toBe(50);
    expect(result.paperHeightMm).toBe(76);
  });

  it("rejects invalid dimensions", () => {
    expect(() => calculateLayout({ ...defaults, posterWidthCm: 0 })).toThrow();
    expect(() => calculateLayout({ ...defaults, paperWidthMm: 201 })).toThrow();
  });

  it("rejects layouts that exceed the tile safety limit", () => {
    expect(() => calculateLayout({ ...defaults, posterWidthCm: 500, posterHeightCm: 500 })).toThrow(/Слишком много фрагментов/);
  });

  it("honours a lower custom tile limit", () => {
    expect(() => calculateLayout({ ...defaults, maxTiles: 10 })).toThrow(/Слишком много фрагментов/);
  });
});

describe("getTileRasterSize", () => {
  it("keeps total exported tile pixels within the memory budget", () => {
    const layout = calculateLayout({
      ...defaults,
      posterWidthCm: 200,
      posterHeightCm: 200,
      paperWidthMm: 10,
      paperHeightMm: 200,
      orientation: "landscape"
    });
    const size = getTileRasterSize(layout);
    expect(size.width).toBeGreaterThan(0);
    expect(size.height).toBeGreaterThan(0);
    expect(size.width * size.height * layout.tileCount).toBeLessThanOrEqual(MAX_TOTAL_TILE_PIXELS);
  });

  it("preserves the paper aspect ratio", () => {
    const layout = calculateLayout(defaults);
    const size = getTileRasterSize(layout);
    expect(size.width / size.height).toBeCloseTo(layout.paperWidthMm / layout.paperHeightMm, 2);
  });
});
