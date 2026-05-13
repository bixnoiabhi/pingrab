// SEO utility functions for generating metadata, schema, and sitemap data

import { Metadata } from "next";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  author?: string;
  keywords?: string[];
}

/**
 * Generate SEO-optimized metadata
 */
export function generateSEO({
  title,
  description,
  path = "",
  image = "/og-image.png",
  type = "website",
  publishedTime,
  author = "PinGrab Team",
  keywords = [],
}: SEOProps): Metadata {
  const baseUrl = "https://pingrab.com";
  const fullUrl = `${baseUrl}${path}`;
  const pageTitle = title
    ? `${title} | PinGrab`
    : "PinGrab - Free Pinterest Video, Image & GIF Downloader HD";
  const pageDescription =
    description ||
    "Download Pinterest videos, images, GIFs & reels in HD quality for free. No watermark, no signup required.";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "Pinterest downloader",
      "Pinterest video downloader",
      "Pinterest image downloader",
      "download Pinterest videos",
      ...keywords,
    ],
    authors: [{ name: author }],
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: fullUrl,
      siteName: "PinGrab",
      images: [{ url: image, width: 1200, height: 630, alt: title || "PinGrab" }],
      locale: "en_US",
      type: type === "article" ? "article" : "website",
      ...(publishedTime && { publishedTime }),
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [image],
    },
    alternates: {
      canonical: path || "/",
      languages: {
        en: `${baseUrl}/en${path}`,
        hi: `${baseUrl}/hi${path}`,
        fr: `${baseUrl}/fr${path}`,
        de: `${baseUrl}/de${path}`,
        es: `${baseUrl}/es${path}`,
        pt: `${baseUrl}/pt${path}`,
        id: `${baseUrl}/id${path}`,
      },
    },
  };
}

/**
 * Generate FAQ schema markup
 */
export function generateFAQSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Generate Breadcrumb schema
 */
export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `https://pingrab.com${item.url}`,
    })),
  };
}

/**
 * Generate Article schema
 */
export function generateArticleSchema({
  title,
  description,
  url,
  image,
  author = "PinGrab Team",
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  url: string;
  image: string;
  author?: string;
  publishedTime: string;
  modifiedTime?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    image: `https://pingrab.com${image}`,
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "PinGrab",
      logo: {
        "@type": "ImageObject",
        url: "https://pingrab.com/logo.png",
      },
    },
    url: `https://pingrab.com${url}`,
    datePublished: publishedTime,
    dateModified: modifiedTime || publishedTime,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://pingrab.com${url}`,
    },
  };
}

/**
 * Generate sitemap entries
 */
export function generateSitemapEntries() {
  const baseUrl = "https://pingrab.com";
  const locales = ["en", "hi", "fr", "de", "es", "pt", "id"];

  const staticPages = [
    { path: "/", priority: 1.0, changeFrequency: "daily" },
    { path: "/video-downloader", priority: 0.9, changeFrequency: "weekly" },
    { path: "/image-downloader", priority: 0.9, changeFrequency: "weekly" },
    { path: "/gif-downloader", priority: 0.9, changeFrequency: "weekly" },
    { path: "/pinterest-to-mp4", priority: 0.9, changeFrequency: "weekly" },
    { path: "/save-pinterest-reels", priority: 0.9, changeFrequency: "weekly" },
  ];

  const entries: { url: string; lastModified: string; changeFrequency: string; priority: number }[] = [];

  for (const page of staticPages) {
    // Default English page
    entries.push({
      url: `${baseUrl}${page.path}`,
      lastModified: new Date().toISOString(),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    });

    // Localized pages
    for (const locale of locales) {
      entries.push({
        url: `${baseUrl}/${locale}${page.path}`,
        lastModified: new Date().toISOString(),
        changeFrequency: page.changeFrequency,
        priority: page.priority * 0.9,
      });
    }
  }

  return entries;
}

/**
 * Generate robots.txt content
 */
export function generateRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: https://pingrab.com/sitemap.xml

# Crawl-delay for bots
Crawl-delay: 1
`;
}
