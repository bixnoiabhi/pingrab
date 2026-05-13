// Pinterest URL validation and processing utilities

export interface PinterestMedia {
  type: "video" | "image" | "gif";
  url: string;
  thumbnail: string;
  width: number;
  height: number;
  duration?: number;
  quality?: string;
  size?: string;
}

export interface PinterestPin {
  id: string;
  title: string;
  description: string;
  author: {
    name: string;
    username: string;
    avatar: string;
  };
  media: PinterestMedia[];
  tags: string[];
  createdAt: string;
}

/**
 * Validate if a URL is a valid Pinterest URL
 */
export function isValidPinterestUrl(url: string): boolean {
  const patterns = [
    /^https?:\/\/(www\.)?pinterest\.com\/pin\/\d+/i,
    /^https?:\/\/(www\.)?pinterest\.com\/[a-zA-Z0-9_]+\/[a-zA-Z0-9_-]+/i,
    /^https?:\/\/pin\.it\//i,
    /^https?:\/\/(www\.)?pinterest\.co\.\w+\/pin\/\d+/i,
    /^https?:\/\/(www\.)?pinterest\.com\/[a-zA-Z0-9_]+\/(pins|boards)/i,
  ];
  
  return patterns.some((pattern) => pattern.test(url.trim()));
}

/**
 * Extract pin ID from Pinterest URL
 */
export function extractPinId(url: string): string | null {
  const patterns = [
    /\/pin\/(\d+)/,
    /pin\.it\/([a-zA-Z0-9]+)/,
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  
  return null;
}

/**
 * Detect media type from URL
 */
export function detectMediaType(url: string): "video" | "image" | "gif" {
  const lower = url.toLowerCase();
  if (lower.includes(".gif")) return "gif";
  if (lower.includes("/videos/") || lower.includes(".mp4") || lower.includes("video")) return "video";
  return "image";
}

/**
 * Sanitize Pinterest URL
 */
export function sanitizeUrl(url: string): string {
  let sanitized = url.trim();
  
  // Add protocol if missing
  if (!sanitized.startsWith("http://") && !sanitized.startsWith("https://")) {
    sanitized = "https://" + sanitized;
  }
  
  // Remove trailing slashes
  sanitized = sanitized.replace(/\/+$/, "");
  
  // Remove query params that aren't needed
  sanitized = sanitized.split("?")[0];
  
  return sanitized;
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

/**
 * Format video duration
 */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Generate download filename
 */
export function generateFilename(pin: PinterestPin, media: PinterestMedia): string {
  const sanitized = pin.title
    .replace(/[^a-zA-Z0-9\s-_]/g, "")
    .replace(/\s+/g, "-")
    .substring(0, 50);
  
  const ext = media.type === "video" ? "mp4" : media.type === "gif" ? "gif" : "jpg";
  return `${sanitized}.${ext}`;
}
