"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  ClipboardPaste,
  Loader2,
  Check,
  AlertCircle,
  X,
  Video,
  Image as ImageIcon,
  Film,
  ArrowDown,
  Zap,
  ExternalLink,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { isValidPinterestUrl } from "@/lib/pinterest";

interface MediaItem {
  type: "video" | "image" | "gif";
  url: string;
  thumbnail: string;
  width: number;
  height: number;
  duration?: number;
  quality?: string;
  size?: string;
}

interface DownloadResult {
  id: string;
  title: string;
  description: string;
  author: { name: string; username: string; avatar: string };
  media: MediaItem[];
  tags: string[];
  createdAt: string;
}

type DownloadState = "idle" | "loading" | "success" | "error";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function HeroSection() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<DownloadState>("idle");
  const [result, setResult] = useState<DownloadResult | null>(null);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch {
      // Clipboard API not available
    }
  }, []);

  const handleDownload = useCallback(async () => {
    if (!url.trim()) {
      setError("Please enter a Pinterest URL");
      setState("error");
      return;
    }

    if (!isValidPinterestUrl(url)) {
      setError(
        "Please enter a valid Pinterest URL. Supported formats: pinterest.com/pin/..., pin.it/..."
      );
      setState("error");
      return;
    }

    setState("loading");
    setError("");
    setProgress(0);
    setResult(null);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + Math.random() * 20, 85));
    }, 200);

    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await response.json();

      clearInterval(progressInterval);
      setProgress(100);

      if (data.success && data.data && data.data.media && data.data.media.length > 0) {
        setTimeout(() => {
          setResult(data.data);
          setState("success");
        }, 300);
      } else {
        setError(
          data.error ||
            "Could not extract media from this Pinterest URL. Make sure it's a direct pin URL (not a board or profile link) and that the pin is publicly accessible."
        );
        setState("error");
      }
    } catch {
      clearInterval(progressInterval);
      setError("Network error. Please check your internet connection and try again.");
      setState("error");
    }
  }, [url]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleDownload();
    }
  };

  const resetState = () => {
    setState("idle");
    setResult(null);
    setError("");
    setProgress(0);
  };

  return (
    <section
      id="download"
      className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 pt-24 pb-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 animate-gradient bg-gradient-to-br from-pinterest-red/5 via-background to-orange-500/5" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pinterest-red/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />

      <motion.div
        className="w-full max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <Badge
            variant="secondary"
            className="px-4 py-1.5 text-sm font-medium bg-pinterest-red/10 text-pinterest-red border-pinterest-red/20"
          >
            <Zap className="h-3.5 w-3.5 mr-1.5" />
            #1 Pinterest Downloader — 100% Free
          </Badge>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6"
        >
          <span className="text-foreground">Pinterest </span>
          <span className="bg-gradient-to-r from-pinterest-red to-orange-500 bg-clip-text text-transparent">
            Video Downloader
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Download Pinterest videos, images, GIFs & reels in{" "}
          <span className="font-semibold text-foreground">HD quality</span>. No watermark,
          no signup — completely{" "}
          <span className="font-semibold text-pinterest-red">free forever</span>.
        </motion.p>

        {/* Download Card */}
        <motion.div variants={itemVariants}>
          <Card className="max-w-2xl mx-auto shadow-xl border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-4 sm:p-6">
              {/* Input Row */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => {
                      setUrl(e.target.value);
                      if (state === "error") resetState();
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Paste Pinterest URL here (e.g., pin.it/abc or pinterest.com/pin/123)"
                    className="w-full h-12 sm:h-14 px-4 pr-12 text-sm sm:text-base rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-pinterest-red/30 focus:border-pinterest-red/50 transition-all placeholder:text-muted-foreground/60"
                    disabled={state === "loading"}
                    aria-label="Pinterest URL input"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg hover:bg-muted"
                    onClick={handlePaste}
                    aria-label="Paste from clipboard"
                  >
                    <ClipboardPaste className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>

                <motion.div whileTap={{ scale: 0.97 }}>
                  <Button
                    onClick={handleDownload}
                    disabled={state === "loading"}
                    className="h-12 sm:h-14 w-full sm:w-auto px-8 bg-pinterest-red hover:bg-pinterest-red-dark text-white text-base font-semibold shadow-lg shadow-pinterest-red/25 hover:shadow-xl hover:shadow-pinterest-red/30 transition-all rounded-xl"
                  >
                    {state === "loading" ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Download className="h-5 w-5 mr-2" />
                        Download
                      </>
                    )}
                  </Button>
                </motion.div>
              </div>

              {/* Error message */}
              <AnimatePresence>
                {state === "error" && error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-start gap-2 mt-3 px-3 py-2.5 text-sm text-destructive bg-destructive/10 rounded-lg"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{error}</span>
                    <button
                      onClick={resetState}
                      className="ml-auto hover:opacity-70 shrink-0"
                      aria-label="Dismiss error"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Progress bar */}
              <AnimatePresence>
                {state === "loading" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-muted-foreground">
                        Fetching Pinterest media...
                      </span>
                      <span className="text-xs font-medium text-pinterest-red">
                        {Math.round(progress)}%
                      </span>
                    </div>
                    <Progress value={progress} className="h-2 [&>div]:bg-pinterest-red" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Download results */}
              <AnimatePresence>
                {state === "success" && result && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-6"
                  >
                    {/* Result header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                          <Check className="h-3.5 w-3.5 text-green-600" />
                        </div>
                        <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                          Media found! {result.media.length} download option{result.media.length > 1 ? "s" : ""} available
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetState}
                        className="text-xs"
                      >
                        <X className="h-3.5 w-3.5 mr-1" />
                        Clear
                      </Button>
                    </div>

                    {/* Media result card */}
                    <div className="space-y-3">
                      {/* Main media card */}
                      <div className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-muted/50 border border-border/50">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-muted shrink-0">
                          {result.media[0]?.thumbnail ? (
                            <img
                              src={result.media[0].thumbnail}
                              alt={result.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              {result.media[0]?.type === "video" ? (
                                <Video className="h-8 w-8 text-muted-foreground/40" />
                              ) : result.media[0]?.type === "gif" ? (
                                <Film className="h-8 w-8 text-muted-foreground/40" />
                              ) : (
                                <ImageIcon className="h-8 w-8 text-muted-foreground/40" />
                              )}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold truncate leading-snug">
                            {result.title}
                          </h3>
                          {result.description && (
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                              {result.description}
                            </p>
                          )}
                          <Badge
                            variant="outline"
                            className="mt-1.5 text-[10px]"
                          >
                            {result.media[0]?.type === "video" ? "Video" : result.media[0]?.type === "gif" ? "GIF" : "Image"}
                          </Badge>
                        </div>
                      </div>

                      {/* Download buttons */}
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-muted-foreground px-1">
                          Click to download:
                        </p>
                        {result.media.map((media, index) => (
                          <motion.a
                            key={`${media.url}-${index}`}
                            href={media.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-pinterest-red text-white hover:bg-pinterest-red-dark transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                              {media.type === "video" ? (
                                <Video className="h-4 w-4" />
                              ) : media.type === "gif" ? (
                                <Film className="h-4 w-4" />
                              ) : (
                                <ImageIcon className="h-4 w-4" />
                              )}
                            </div>
                            <div className="flex-1 text-left min-w-0">
                              <div className="text-sm font-medium">
                                {media.quality || "Original Quality"}
                              </div>
                              <div className="text-[11px] text-white/70">
                                {media.type === "video"
                                  ? `${media.width}x${media.height}`
                                  : `${media.width}x${media.height}`}
                                {media.size ? ` · ${media.size}` : ""}
                              </div>
                            </div>
                            <Download className="h-4 w-4 opacity-70 group-hover:opacity-100 transition-opacity shrink-0" />
                          </motion.a>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>

        {/* Supported format badges */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-2 mt-8"
        >
          <span className="text-sm text-muted-foreground mr-1">Supports:</span>
          {[
            { icon: Video, label: "Videos" },
            { icon: ImageIcon, label: "Images" },
            { icon: Film, label: "GIFs" },
            { icon: ArrowDown, label: "MP4" },
          ].map((format) => (
            <Badge
              key={format.label}
              variant="outline"
              className="px-3 py-1 text-xs font-medium gap-1"
            >
              <format.icon className="h-3 w-3" />
              {format.label}
            </Badge>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-6 sm:gap-10 mt-8 text-center"
        >
          {[
            { value: "10M+", label: "Downloads" },
            { value: "4.9★", label: "Rating" },
            { value: "150+", label: "Countries" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-xl sm:text-2xl font-bold text-foreground">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
