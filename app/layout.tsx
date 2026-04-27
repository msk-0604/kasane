import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const notoSerif = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kasane-kobe-demo.vercel.app"),
  title: "洋麺店 KASANe | 三宮駅徒歩1分の和風出汁パスタ",
  description:
    "洋麺店 KASANe は三宮駅徒歩1分。和風出汁が香るスープ系パスタと落ち着いたカウンター席で、神戸のランチ・ディナーをゆったり楽しめます。",
  keywords: ["神戸 レストラン", "神戸 デート", "神戸 ディナー", "三宮 パスタ"],
  openGraph: {
    title: "洋麺店 KASANe | 三宮駅徒歩1分の和風出汁パスタ",
    description:
      "和風出汁の余韻が広がるスープパスタを、三宮駅徒歩1分で。ランチからディナーまで楽しめる洋麺店 KASANe。",
    url: "https://kasane-kobe-demo.vercel.app",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSans.variable} ${notoSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
