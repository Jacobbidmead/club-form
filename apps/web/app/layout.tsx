import type { Metadata } from "next";
import localFont from "next/font/local";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { getNavPages } from "@/utils/queries/page";
import { getSiteSettings } from "@/utils/queries/siteSettings";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteTitle = settings?.siteTitle ?? "Club Form";

  return {
    title: { default: siteTitle, template: `%s | ${siteTitle}` },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, pages] = await Promise.all([getSiteSettings(), getNavPages()]);

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Header settings={settings} pages={pages} />
        <main>{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
