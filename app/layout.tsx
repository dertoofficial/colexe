import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Colexe Studio — Photo Mosaic Editor",
  description: "Prepare, preview and export numbered photo mosaics for compact photo printers.",
  applicationName: "Colexe Studio",
  keywords: ["photo mosaic", "print layout", "photo tiles", "PDF export"]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
