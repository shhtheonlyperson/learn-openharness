import type { Metadata } from "next";
import { headers } from "next/headers";
import { JetBrains_Mono, Newsreader, Syne } from "next/font/google";
import { getHtmlLang, getPreferredLocale } from "@/lib/locale";
import { getStudyContent } from "@/lib/study-content";
import "./globals.css";

const headingFont = Syne({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const bodyFont = Newsreader({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const locale = getPreferredLocale(requestHeaders.get("accept-language"));
  const content = getStudyContent(locale);

  return {
    title: content.meta.title,
    description: content.meta.description,
    metadataBase: new URL(siteUrl),
    openGraph: {
      title: content.meta.title,
      description: content.meta.socialDescription,
      siteName: content.meta.title,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.socialDescription,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const locale = getPreferredLocale(requestHeaders.get("accept-language"));

  return (
    <html
      lang={getHtmlLang(locale)}
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} min-h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
