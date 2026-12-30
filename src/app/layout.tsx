import type { Metadata, Viewport } from "next";
import { PwaRegister } from "@/components/PwaRegister";
import "./globals.css";

export const metadata: Metadata = {
  title: "TahsinQu — SMPIT Al Banna",
  description:
    "Aplikasi Manajemen Tahsin Metode Ilman Wa Ruuhan SMPIT Al Banna",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "TahsinQu",
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f766e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
