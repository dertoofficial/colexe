import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Colexe — Photo Mosaic Studio", description: "Prepare large photo mosaics for pocket photo printers.", applicationName: "Colexe" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><body>{children}</body></html>; }
