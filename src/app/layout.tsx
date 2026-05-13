import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import { ClientShell } from "@/components/layout/client-shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PinGrab - Free Pinterest Video, Image & GIF Downloader HD",
    template: "%s | PinGrab - Pinterest Downloader",
  },
  description:
    "Download Pinterest videos, images, GIFs & reels in HD quality for free. No watermark, no signup required. Fast, secure Pinterest media downloader works on all devices.",
  keywords: [
    "Pinterest video downloader",
    "Pinterest image downloader",
    "Pinterest GIF downloader",
    "Pinterest to MP4",
    "Save Pinterest reels",
    "Download Pinterest videos online",
    "Pinterest downloader HD",
    "Pinterest video saver",
    "Pinterest media downloader",
    "PinGrab",
    "download Pinterest",
    "Pinterest saver",
    "Pinterest reel downloader",
    "Pinterest video download",
    "Pinterest GIF download",
    "Pinterest image saver",
  ],
  authors: [{ name: "PinGrab Team" }],
  creator: "PinGrab",
  publisher: "PinGrab",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://pingrab.com"),
  alternates: {
    canonical: "/",
    languages: {
      en: "/en",
      hi: "/hi",
      fr: "/fr",
      de: "/de",
      es: "/es",
      pt: "/pt",
      id: "/id",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pingrab.com",
    siteName: "PinGrab",
    title: "PinGrab - Free Pinterest Video, Image & GIF Downloader HD",
    description:
      "Download Pinterest videos, images, GIFs & reels in HD quality for free. No watermark, no signup. Fast & secure.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PinGrab - Pinterest Downloader",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PinGrab - Free Pinterest Video Downloader",
    description:
      "Download Pinterest videos, images & GIFs in HD. Free, fast, no watermark.",
    images: ["/og-image.png"],
    creator: "@pingrab",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://pingrab.com/#website",
      url: "https://pingrab.com",
      name: "PinGrab",
      description:
        "Free Pinterest Video, Image & GIF Downloader in HD quality",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://pingrab.com/?url={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://pingrab.com/#organization",
      name: "PinGrab",
      url: "https://pingrab.com",
      logo: {
        "@type": "ImageObject",
        url: "https://pingrab.com/logo.png",
        width: 200,
        height: 60,
      },
      sameAs: [],
    },
    {
      "@type": "WebPage",
      "@id": "https://pingrab.com/#webpage",
      url: "https://pingrab.com",
      name: "PinGrab - Free Pinterest Video, Image & GIF Downloader HD",
      isPartOf: { "@id": "https://pingrab.com/#website" },
      about: { "@id": "https://pingrab.com/#organization" },
      description:
        "Download Pinterest videos, images, GIFs & reels in HD quality for free.",
    },
    {
      "@type": "SoftwareApplication",
      name: "PinGrab Pinterest Downloader",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        ratingCount: "12847",
        bestRating: "5",
        worstRating: "1",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ClientShell>{children}</ClientShell>
          <Toaster richColors position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
