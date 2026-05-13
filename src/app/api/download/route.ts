import { NextRequest, NextResponse } from "next/server";

// Rate limiting store (in-memory)
const rateLimiter = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 30;
const RATE_WINDOW = 60 * 1000;

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimiter.get(ip);
  if (!record || now > record.resetTime) {
    rateLimiter.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }
  if (record.count >= RATE_LIMIT) return false;
  record.count++;
  return true;
}

/**
 * Resolve pin.it short URLs by following redirects
 */
async function resolveShortUrl(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    // response.url will be the final URL after redirects
    if (response.url && response.url !== url) {
      return response.url;
    }
    // If HEAD didn't work, try GET and check redirect
    const getResponse = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });
    return getResponse.url || url;
  } catch {
    return url;
  }
}

/**
 * Extract meta tag content from HTML
 */
function extractMeta(html: string, property: string): string | null {
  // Try property="og:xxx"
  const regex1 = new RegExp(
    `<meta[^>]+property=["']${property.replace(".", "\\.")}["'][^>]+content=["']([^"']+)["']`,
    "i"
  );
  const match1 = html.match(regex1);
  if (match1) return match1[1];

  // Try content first, property second (reverse attribute order)
  const regex2 = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${property.replace(".", "\\.")}["']`,
    "i"
  );
  const match2 = html.match(regex2);
  if (match2) return match2[1];

  // Try name="xxx"
  const regex3 = new RegExp(
    `<meta[^>]+name=["']${property.replace(".", "\\.")}["'][^>]+content=["']([^"']+)["']`,
    "i"
  );
  const match3 = html.match(regex3);
  if (match3) return match3[3];

  return null;
}

/**
 * Extract all video URLs from HTML source
 */
function extractVideoUrls(html: string): string[] {
  const videos: string[] = [];
  const seen = new Set<string>();

  // Pattern 1: v1.pinimg.com/videos URLs
  const pinimgPattern = /https:\/\/v[12]\.pinimg\.com\/videos\/[^\s"'<>]+/gi;
  const pinimgMatches = html.match(pinimgPattern) || [];
  for (const url of pinimgMatches) {
    const clean = url.replace(/\\u002F/g, "/").replace(/&amp;/g, "&");
    if (!seen.has(clean)) {
      seen.add(clean);
      videos.push(clean);
    }
  }

  // Pattern 2: og:video meta tag
  const ogVideo = extractMeta(html, "og:video") || extractMeta(html, "og:video:url");
  if (ogVideo && !seen.has(ogVideo)) {
    seen.add(ogVideo);
    videos.push(ogVideo);
  }
  const ogVideoSecure = extractMeta(html, "og:video:secure_url");
  if (ogVideoSecure && !seen.has(ogVideoSecure)) {
    seen.add(ogVideoSecure);
    videos.push(ogVideoSecure);
  }

  // Pattern 3: JSON embedded video URLs
  const jsonPatterns = [
    /"url":\s*"(https:\/\/v[12]\.pinimg\.com\/videos\/[^"]+)"/gi,
    /"video_url":\s*"(https?:\/\/[^"]+)"/gi,
    /"streamUrl":\s*"(https?:\/\/[^"]+)"/gi,
  ];

  for (const pattern of jsonPatterns) {
    const matches = html.matchAll(pattern);
    for (const match of matches) {
      const clean = match[1].replace(/\\u002F/g, "/").replace(/&amp;/g, "&");
      if (!seen.has(clean)) {
        seen.add(clean);
        videos.push(clean);
      }
    }
  }

  return videos;
}

/**
 * Extract image URLs from HTML
 */
function extractImageUrls(html: string): string[] {
  const images: string[] = [];
  const seen = new Set<string>();

  // og:image
  const ogImage = extractMeta(html, "og:image");
  if (ogImage) {
    const clean = ogImage.replace(/\\u002F/g, "/").replace(/&amp;/g, "&");
    if (!seen.has(clean)) {
      seen.add(clean);
      images.push(clean);
    }
  }
  const ogImageSecure = extractMeta(html, "og:image:secure_url");
  if (ogImageSecure) {
    const clean = ogImageSecure.replace(/\\u002F/g, "/").replace(/&amp;/g, "&");
    if (!seen.has(clean)) {
      seen.add(clean);
      images.push(clean);
    }
  }

  // pinimg.com image URLs
  const pinimgPattern = /https:\/\/i\.pinimg\.com\/(736x|564x|474x|236x|originals)\/[^\s"'<>]+/gi;
  const pinimgMatches = html.match(pinimgPattern) || [];
  for (const url of pinimgMatches) {
    const clean = url.replace(/\\u002F/g, "/").replace(/&amp;/g, "&");
    if (!seen.has(clean)) {
      seen.add(clean);
      images.push(clean);
    }
  }

  return images;
}

/**
 * Main function to process a Pinterest URL and extract media
 */
async function processPinterestUrl(
  url: string
): Promise<{
  success: boolean;
  data?: {
    id: string;
    title: string;
    description: string;
    author: { name: string; username: string; avatar: string };
    media: Array<{
      type: "video" | "image" | "gif";
      url: string;
      thumbnail: string;
      width: number;
      height: number;
      duration?: number;
      quality?: string;
      size?: string;
    }>;
    tags: string[];
    createdAt: string;
  };
  error?: string;
}> {
  // Resolve short URLs first
  let resolvedUrl = url;
  if (url.includes("pin.it")) {
    resolvedUrl = await resolveShortUrl(url);
  }

  // Fetch the Pinterest page
  const response = await fetch(resolvedUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9",
      "Cache-Control": "no-cache",
    },
    redirect: "follow",
  });

  if (!response.ok) {
    return {
      success: false,
      error: `Pinterest returned status ${response.status}. The pin may be private, deleted, or the URL may be incorrect.`,
    };
  }

  const html = await response.text();

  // Extract metadata
  const title = extractMeta(html, "og:title") || extractMeta(html, "twitter:title") || "Pinterest Content";
  const description =
    extractMeta(html, "og:description") ||
    extractMeta(html, "twitter:description") ||
    extractMeta(html, "description") ||
    "";
  const thumbnail =
    extractMeta(html, "og:image") ||
    extractMeta(html, "twitter:image") ||
    "";

  // Extract media
  const videoUrls = extractVideoUrls(html);
  const imageUrls = extractImageUrls(html);

  const media: Array<{
    type: "video" | "image" | "gif";
    url: string;
    thumbnail: string;
    width: number;
    height: number;
    duration?: number;
    quality?: string;
    size?: string;
  }> = [];

  // If we found videos, add them as video media
  if (videoUrls.length > 0) {
    // Filter: skip .m3u8 (HLS streaming manifests) and keep only .mp4
    const mp4Videos = [...new Set(videoUrls)].filter(
      (v) => v.endsWith(".mp4") && !v.includes(".m3u8")
    );

    // Pick the best quality options (limit to 3 to avoid clutter)
    const videoEntries: { url: string; quality: string }[] = [];

    for (const vUrl of mp4Videos) {
      let quality = "Original";
      if (vUrl.includes("/1080p/") || vUrl.includes("1080p")) quality = "Full HD 1080p";
      else if (vUrl.includes("/720p/") || vUrl.includes("720p")) quality = "HD 720p";
      else if (vUrl.includes("_t1")) quality = "High Quality";
      else if (vUrl.includes("_t2")) quality = "Medium Quality";
      else if (vUrl.includes("_t3")) quality = "Low Quality";
      else if (vUrl.includes("_t4")) quality = "Lowest Quality";

      videoEntries.push({ url: vUrl, quality });
    }

    // Deduplicate by quality label, prefer first occurrence
    const seenQualities = new Set<string>();
    for (const entry of videoEntries) {
      if (seenQualities.has(entry.quality)) continue;
      seenQualities.add(entry.quality);

      media.push({
        type: "video",
        url: entry.url,
        thumbnail: thumbnail || "",
        width: entry.quality.includes("1080") ? 1080 : 720,
        height: entry.quality.includes("1080") ? 1920 : 1280,
        duration: undefined,
        quality: entry.quality,
        size: undefined,
      });

      if (media.length >= 4) break; // Max 4 quality options
    }
  }

  // If we found images, add them as image media
  if (imageUrls.length > 0 && media.length === 0) {
    // Remove duplicates, take top ones
    const uniqueImages = [...new Set(imageUrls)].slice(0, 3);

    uniqueImages.forEach((imageUrl, index) => {
      const isGif = imageUrl.toLowerCase().includes(".gif");
      media.push({
        type: isGif ? "gif" : "image",
        url: imageUrl,
        thumbnail: imageUrl,
        width: index === 0 ? 1200 : 800,
        height: index === 0 ? 1800 : 1200,
        quality: index === 0 ? "Original" : "Medium",
        size: undefined,
      });
    });
  }

  // If no media found at all
  if (media.length === 0) {
    return {
      success: false,
      error:
        "Could not extract downloadable media from this Pinterest URL. The pin may be private, a board link (not a single pin), or the content type may not be supported. Please make sure you are pasting a direct pin URL.",
    };
  }

  // Extract pin ID
  const pinIdMatch = resolvedUrl.match(/\/pin\/(\d+)/);
  const pinId = pinIdMatch ? pinIdMatch[1] : `pin_${Date.now()}`;

  return {
    success: true,
    data: {
      id: pinId,
      title: title.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
      description: description.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
      author: {
        name: "Pinterest Creator",
        username: "creator",
        avatar: thumbnail || "",
      },
      media,
      tags: ["pinterest", "download"],
      createdAt: new Date().toISOString(),
    },
  };
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const clientIp = getClientIp(request);
    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        { success: false, error: "Rate limit exceeded. Please try again in a minute." },
        { status: 429, headers: { "Retry-After": "60" } }
      );
    }

    const body = await request.json();
    const { url } = body;

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { success: false, error: "Please provide a valid Pinterest URL." },
        { status: 400 }
      );
    }

    const trimmedUrl = url.trim();
    const pinterestPatterns = [
      /^https?:\/\/(www\.)?pinterest\.com\/pin\/\d+/i,
      /^https?:\/\/pin\.it\//i,
      /^https?:\/\/(www\.)?pinterest\.co\.\w+\/pin\/\d+/i,
      /^https?:\/\/(www\.)?pinterest\.[a-z.]+\/pin\/\d+/i,
    ];

    const isValidPinterest = pinterestPatterns.some((p) => p.test(trimmedUrl));

    if (!isValidPinterest) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid Pinterest URL. Please provide a valid Pinterest pin URL (e.g., https://pinterest.com/pin/123456 or https://pin.it/abc123).",
        },
        { status: 400 }
      );
    }

    let sanitizedUrl = trimmedUrl;
    if (!sanitizedUrl.startsWith("http")) {
      sanitizedUrl = "https://" + sanitizedUrl;
    }

    // Actually process the Pinterest URL
    const result = await processPinterestUrl(sanitizedUrl);

    return NextResponse.json(result, {
      status: result.success ? 200 : 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Download API error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to process this Pinterest URL. The site may be temporarily blocking requests, or the pin may be unavailable. Please try again or use a different Pinterest URL.",
      },
      { status: 200 }
    );
  }
}
