import { describe,expect,it } from "vitest";
import { calculateLayout } from "./mosaic";
describe("calculateLayout",()=>{
 it("calculates portrait tiles for the default Xiaomi paper profile",()=>{const result=calculateLayout({posterWidthCm:30,posterHeightCm:45,paperWidthMm:50,paperHeightMm:76,orientation:"auto",fit:"cover"});expect(result.columns).toBe(6);expect(result.rows).toBe(6);expect(result.tileCount).toBe(36);});
 it("rotates the paper for landscape projects",()=>{const result=calculateLayout({posterWidthCm:45,posterHeightCm:30,paperWidthMm:50,paperHeightMm:76,orientation:"auto",fit:"cover"});expect(result.paperWidthMm).toBe(76);expect(result.paperHeightMm).toBe(50);});
 it("rejects invalid dimensions",()=>{expect(()=>calculateLayout({posterWidthCm:0,posterHeightCm:30,paperWidthMm:50,paperHeightMm:76,orientation:"auto",fit:"cover"})).toThrow();});
});
