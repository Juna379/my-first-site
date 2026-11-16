import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://candoit30.vercel.app/"),
  title: "친구할까 영어랑",
  description: "매일 30분, 내 소소한 일상이 가장 확실한 영어 회화가 되는 곳 My Everyday Life, My English Story.",
  openGraph: {
    title: "친구할까 영어랑",
    description: "매일 30분, 내 소소한 일상이 가장 확실한 영어 회화가 되는 곳 My Everyday Life, My English Story.",
    url: "https://candoit30.vercel.app/",
    images: ["/og-coffee.jpg"],
    type: "website",
  },
  verification: {
    google: "6D96zIneZbrCNeMF_hQW3KN5PNaCUa1rII0cSp1OEI8",
    other: {
      "naver-site-verification": "522f17693d1dd6e635bfa941d66a1e00d4140b96",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
