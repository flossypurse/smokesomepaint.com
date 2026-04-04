import type { Metadata } from "next";
import Script from "next/script";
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
  title: "Smoke Some Paint — Preview Paint Colors with AI",
  description:
    "Upload a photo of your car, room, or furniture. Pick a color. See a realistic AI preview before you commit. Used by auto shops, painters, and DIYers.",
  keywords: [
    "paint color visualizer",
    "car paint preview",
    "house paint preview",
    "AI paint tool",
    "color preview",
    "auto body paint",
    "room paint visualizer",
  ],
  openGraph: {
    title: "Smoke Some Paint — Preview Paint Colors with AI",
    description:
      "Upload a photo. Pick a color. See a realistic AI preview before you commit.",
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
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-HRYKC4G26Z" strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-HRYKC4G26Z');`}
      </Script>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
