import type { Metadata, Viewport } from "next";
import { Bebas_Neue, JetBrains_Mono, Outfit } from "next/font/google";
import {
  BRAND_BLUE,
  PERSON,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SHARE_DESCRIPTION,
  SITE_SHARE_TITLE,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

// Self-hosted at build time by next/font: no request to Google Fonts from the visitor's browser.
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  keywords: [
    "Melle Linschoten",
    "app developer",
    "Flutter developer",
    "Hapert",
    "HyCare",
    "ProtoForge",
    "cv",
    "portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "nl_NL",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_SHARE_TITLE,
    description: SITE_SHARE_DESCRIPTION,
    firstName: PERSON.givenName,
    lastName: PERSON.familyName,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_SHARE_TITLE,
    description: SITE_SHARE_DESCRIPTION,
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: BRAND_BLUE,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${outfit.variable} ${bebasNeue.variable} ${jetBrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
