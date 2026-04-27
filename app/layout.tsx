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
  title: "洋麺店 KASANe｜三宮駅徒歩1分の和風出汁パスタ",
  description:
    "神戸・三宮の洋麺店 KASANe。和風出汁を活かしたスープ系パスタを、ランチ・ディナーで楽しめます。Instagram予約・電話予約に対応。",
  keywords: ["神戸 レストラン", "神戸 デート", "神戸 ディナー", "三宮 パスタ"],
  openGraph: {
    title: "洋麺店 KASANe｜三宮駅徒歩1分の和風出汁パスタ",
    description:
      "神戸・三宮の洋麺店 KASANe。和風出汁を活かしたスープ系パスタを、ランチ・ディナーで楽しめます。Instagram予約・電話予約に対応。",
    url: "https://kasane-mu.vercel.app/",
    siteName: "洋麺店 KASANe",
    images: [
      {
        url: "/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "洋麺店 KASANe",
      },
    ],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "洋麺店 KASANe｜三宮駅徒歩1分の和風出汁パスタ",
    description:
      "神戸・三宮の洋麺店 KASANe。和風出汁を活かしたスープ系パスタを、ランチ・ディナーで楽しめます。Instagram予約・電話予約に対応。",
    images: ["/ogp.jpg"],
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
