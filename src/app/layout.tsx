import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Playfair_Display, Great_Vibes, Nunito_Sans } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollHelpers from "@/components/ScrollHelpers";
import { SITE_URL, SUPABASE_URL, BUCKET } from "@/lib/supabase";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito-sans",
  display: "swap",
});

const DEFAULT_OG_IMAGE = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/checklist.jpg`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Budget Wedding — Ideas, Budgets & Checklists",
    template: "%s — The Budget Wedding",
  },
  description:
    "The Budget Wedding — beautiful wedding ideas, real budget breakdowns, free checklists and the 2026 Pinterest trends, without the $34,200 price tag.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "The Budget Wedding — Ideas, Budgets & Checklists",
    description:
      "The Budget Wedding — beautiful wedding ideas, real budget breakdowns, free checklists and the 2026 Pinterest trends, without the $34,200 price tag.",
    type: "website",
    url: SITE_URL,
    siteName: "The Budget Wedding",
    locale: "en_US",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Wedding planning checklist with timeline and budget notes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Budget Wedding — Ideas, Budgets & Checklists",
    description:
      "The Budget Wedding — beautiful wedding ideas, real budget breakdowns, free checklists and the 2026 Pinterest trends, without the $34,200 price tag.",
    images: [DEFAULT_OG_IMAGE],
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
      className={`${playfair.variable} ${greatVibes.variable} ${nunitoSans.variable}`}
    >
      <head>
        <link rel="icon" href="data:," />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2SJCVX19KV"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2SJCVX19KV');
          `}
        </Script>
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3076310103347341"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        <Header />
        <main className="wrap">{children}</main>
        <Footer />
        <ScrollHelpers />
              <Analytics />
      </body>
    </html>
  );
}
