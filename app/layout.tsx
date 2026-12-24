import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Colexe Studio — Photo Mosaic & Poster Tile Editor",
    template: "%s | Colexe Studio"
  },
  description: "Create a large photo mosaic from one image. Calculate poster tiles, preview numbered print sheets, and export JPEG or PDF for compact photo printers. Создание фотомозаики из одной фотографии.",
  applicationName: "Colexe Studio",
  keywords: [
    "photo mosaic", "photo mosaic maker", "photo tile splitter", "poster printing",
    "printable photo tiles", "photo poster editor", "JPEG export", "PDF print layout",
    "фотомозаика", "редактор фотомозаики", "разделить фото на листы",
    "печать фотоплаката", "мозаика из фотографий", "Xiaomi Mi Portable Photo Printer"
  ],
  category: "photo editing",
  icons: { icon: "/brand/colexe-mark.svg", shortcut: "/brand/colexe-mark.svg" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    title: "Colexe Studio — Photo Mosaic & Poster Tile Editor",
    description: "Turn one photo into a numbered print mosaic. Plan the poster, preview tiles, and export JPEG or PDF.",
    siteName: "Colexe Studio",
    locale: "en_US",
    images: [{ url: "/brand/repo-cover.svg", width: 1200, height: 630, alt: "Colexe Studio photo mosaic editor" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Colexe Studio — Photo Mosaic Editor",
    description: "Create, preview and export numbered photo mosaic tiles for compact photo printers."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
