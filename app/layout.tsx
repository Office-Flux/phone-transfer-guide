import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { BottomNav } from "@/components/BottomNav";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "乗り換えガイド | 機種変更チェックリスト",
  description:
    "おサイフケータイ・電子マネー・ゲームなどの引き継ぎ忘れを防ぐ、機種変更チェックリストアプリ。",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f766e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${dmSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <div className="mx-auto min-h-full w-full max-w-lg pb-24">
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
