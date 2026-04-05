import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader, Syne } from "next/font/google";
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

export const metadata: Metadata = {
  title: "OpenHarness Study",
  description:
    "A study website for HKUDS/OpenHarness, designed as a long-form architecture walkthrough inspired by ccunpacked.dev.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "OpenHarness Study",
    description:
      "A long-form study website that maps the OpenHarness runtime, loop, tools, permissions, memory, and coordination model.",
    siteName: "OpenHarness Study",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenHarness Study",
    description:
      "A long-form study website that maps the OpenHarness runtime and architecture.",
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
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} min-h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
