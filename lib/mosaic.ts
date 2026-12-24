import { z } from "zod";

const settingsSchema = z.object({ posterWidthCm:z.number().positive().max(500), posterHeightCm:z.number().positive().max(500), paperWidthMm:z.number().positive().max(200), paperHeightMm:z.number().positive().max(200), orientation:z.enum(["auto","portrait","landscape"]), fit:z.enum(["cover","contain"]), maxTiles:z.number().int().positive().max(1000).optional() });

export type MosaicSettings = { posterWidthCm:number; posterHeightCm:number; paperWidthMm:number; paperHeightMm:number; orientation:"auto"|"portrait"|"landscape"; fit:"cover"|"contain"; maxTiles?:number };
export type MosaicLayout = { columns:number; rows:number; paperWidthMm:number; paperHeightMm:number; actualWidthCm:number; actualHeightCm:number; tileCount:number };
export type Tile = { index:number; row:number; column:number; dataUrl:string };
export function calculateLayout(settings:MosaicSettings):MosaicLayout {
 const parsed=settingsSchema.safeParse(settings); if(!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Некорректные настройки.");
 const {posterWidthCm:w,posterHeightCm:h}=parsed.data; let pw=parsed.data.paperWidthMm,ph=parsed.data.paperHeightMm;
 if(![w,h,pw,ph].every(Number.isFinite)||w<=0||h<=0||pw<=0||ph<=0) throw new Error("Все размеры должны быть положительными числами.");
 const portrait=parsed.data.orientation==="portrait"||(parsed.data.orientation==="auto"&&h>=w);
 if(portrait&&pw>ph||!portrait&&pw<ph)[pw,ph]=[ph,pw];
 const columns=Math.max(1,Math.ceil(w/(pw/10))),rows=Math.max(1,Math.ceil(h/(ph/10))),tileCount=columns*rows;
 if(tileCount>(parsed.data.maxTiles??400)) throw new Error("Слишком много фрагментов. Уменьшите размер плаката или увеличьте размер бумаги.");
 return {columns,rows,paperWidthMm:pw,paperHeightMm:ph,actualWidthCm:columns*pw/10,actualHeightCm:rows*ph/10,tileCount};
}
export function splitImage(image:HTMLImageElement,settings:MosaicSettings,layout:MosaicLayout):Tile[] {
 const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d"); if(!ctx)throw new Error("Canvas недоступен в этом браузере.");
 canvas.width=2400;canvas.height=Math.round(2400*layout.actualHeightCm/layout.actualWidthCm);
 ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
 const scale=settings.fit==="cover"?Math.max(canvas.width/image.naturalWidth,canvas.height/image.naturalHeight):Math.min(canvas.width/image.naturalWidth,canvas.height/image.naturalHeight);
 const dw=image.naturalWidth*scale,dh=image.naturalHeight*scale;ctx.drawImage(image,(canvas.width-dw)/2,(canvas.height-dh)/2,dw,dh);
 const result:Tile[]=[];
 for(let row=0;row<layout.rows;row++)for(let column=0;column<layout.columns;column++){
  const x=Math.round(column*canvas.width/layout.columns),y=Math.round(row*canvas.height/layout.rows),x2=Math.round((column+1)*canvas.width/layout.columns),y2=Math.round((row+1)*canvas.height/layout.rows);
  const part=document.createElement("canvas");part.width=1200;part.height=Math.round(1200*layout.paperHeightMm/layout.paperWidthMm);
  const partCtx=part.getContext("2d");if(!partCtx)throw new Error("Не удалось создать фрагмент.");
  partCtx.drawImage(canvas,x,y,x2-x,y2-y,0,0,part.width,part.height);
  result.push({index:result.length+1,row,column,dataUrl:part.toDataURL("image/jpeg",.95)});
 }
 return result;
}
