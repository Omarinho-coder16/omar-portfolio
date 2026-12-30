import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Omar Mohamed | Programmer and Developer",
  description:
    "Portfolio of Omar Mohamed, a programmer and developer with 2 years of experience.",
  applicationName: "Omar Mohamed Portfolio",
  openGraph: {
    title: "Omar Mohamed | Programmer and Developer",
    description:
      "Portfolio of Omar Mohamed, a programmer and developer with 2 years of experience.",
    type: "website",
    siteName: "Omar Mohamed Portfolio",
    images: [{ url: "/og.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omar Mohamed | Programmer and Developer",
    description:
      "Portfolio of Omar Mohamed, a programmer and developer with 2 years of experience.",
    images: ["/og.svg"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
