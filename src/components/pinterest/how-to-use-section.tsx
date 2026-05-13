"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Monitor,
  ChevronRight,
  Copy,
  Link2,
  Download,
  CheckCircle2,
  ExternalLink,
  Shield,
  BadgeCheck,
  Video,
  ImageIcon,
  Film,
  Music,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const mobileSteps = [
  {
    step: 1,
    title: "Open Pinterest App",
    description:
      "Open the Pinterest App and select the video, image, or GIF you want to download.",
    image: "/steps/mobile-open-app.png",
    tip: "Browse your feed or search for the content you want to save",
  },
  {
    step: 2,
    title: "Tap the ••• Menu",
    description:
      'Tap on the ••• icon at the top right corner of the Pinterest app. In the latest version, tap ••• at the bottom right corner. Then tap "Copy Link".',
    image: "/steps/mobile-copy-link.png",
    tip: "The three-dot menu gives you the option to copy the pin link",
  },
  {
    step: 3,
    title: "Paste the URL",
    description:
      "Paste the copied Pinterest URL in the Download Input Box on PinGrab, and tap on the Download button.",
    image: "/steps/mobile-paste-url.png",
    tip: "You can also use the Paste button to auto-fill the URL from clipboard",
  },
  {
    step: 4,
    title: "Download Your File",
    description:
      "You will see a preview of your download file. Tap on the Download button to save it to your device.",
    image: "/steps/mobile-download.png",
    tip: "Choose your preferred quality (HD, Full HD) before downloading",
  },
];

const desktopSteps = [
  {
    step: 1,
    title: "Open Pinterest Website",
    description:
      "Open the Pinterest website on your browser and select the video, image, or GIF you want to download.",
    image: "/steps/desktop-open.png",
    tip: "Works on Chrome, Firefox, Edge, Safari, and all modern browsers",
  },
  {
    step: 2,
    title: "Copy the URL",
    description:
      "Copy the Pinterest video URL from the browser address bar. You can also right-click the pin and select 'Copy link address'.",
    image: "/steps/desktop-copy-url.png",
    tip: "Supported formats: pinterest.com/pin/... or pin.it/...",
  },
  {
    step: 3,
    title: "Paste & Download",
    description:
      "Paste the URL in the PinGrab input box above and press the Download button. Your media will be processed instantly.",
    image: "/steps/desktop-paste-download.png",
    tip: "The processing usually takes less than 3 seconds",
  },
  {
    step: 4,
    title: "Save the File",
    description:
      "The video will be available for download. Drag it from the Downloads folder to your desired location.",
    image: "/steps/desktop-downloaded.png",
    tip: "Files are saved in MP4 format, compatible with all players",
  },
];

const supportedFormats = [
  { icon: Video, label: "HD 720p", description: "Clear, fast downloads" },
  { icon: Video, label: "Full HD 1080p", description: "Sharp, detailed quality" },
  { icon: Video, label: "2K & 4K", description: "If available in pin" },
  { icon: Film, label: "MP4 Format", description: "Universal compatibility" },
  { icon: Headphones, label: "MP3 Audio", description: "Audio extraction" },
];

const supportedContent = [
  { icon: Video, label: "Pinterest Videos", desc: "Standard video pins" },
  { icon: ImageIcon, label: "Pinterest Images", desc: "Photos & infographics" },
  { icon: Film, label: "Pinterest GIFs", desc: "Animated GIF pins" },
  { icon: Video, label: "Pinterest Reels", desc: "Short video content" },
  { icon: Film, label: "Idea Pins", desc: "Multi-step tutorials" },
  { icon: Music, label: "Audio Tracks", desc: "Extract audio from clips" },
];

function StepCard({
  step,
  title,
  description,
  image,
  tip,
  index,
}: {
  step: number;
  title: string;
  description: string;
  image: string;
  tip: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Card className="overflow-hidden border-border/50 hover:border-pinterest-red/20 hover:shadow-xl transition-all duration-300 bg-card h-full">
        {/* Step image */}
        <div className="relative aspect-[16/10] bg-muted overflow-hidden">
          <img
            src={image}
            alt={`Step ${step}: ${title}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Step number badge */}
          <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-pinterest-red text-white flex items-center justify-center text-sm font-bold shadow-lg">
            {step}
          </div>
        </div>
        <CardContent className="p-4 sm:p-5">
          <h3 className="text-base font-bold mb-2 group-hover:text-pinterest-red transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
          {tip && (
            <div className="mt-3 flex items-start gap-2 px-3 py-2 rounded-lg bg-pinterest-red/5 border border-pinterest-red/10">
              <span className="text-xs font-bold text-pinterest-red shrink-0 mt-0.5">
                TIP
              </span>
              <span className="text-xs text-muted-foreground leading-relaxed">
                {tip}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function HowToUseSection() {
  return (
    <section className="py-16 sm:py-20 px-4 bg-muted/20" id="how-to-use">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <Badge
            variant="secondary"
            className="px-4 py-1.5 text-sm font-medium bg-pinterest-red/10 text-pinterest-red border-pinterest-red/20 mb-4"
          >
            Easy to Use
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            How to{" "}
            <span className="text-pinterest-red">Download Pinterest Videos</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Follow these simple steps to download any Pinterest video, image, or GIF in HD
            quality — works on both mobile and desktop
          </p>
        </motion.div>

        {/* Mobile / Desktop Tabs */}
        <Tabs defaultValue="mobile" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-10 bg-muted/50 p-1 h-12 rounded-xl">
            <TabsTrigger
              value="mobile"
              className="rounded-lg text-sm font-semibold gap-2 data-[state=active]:bg-pinterest-red data-[state=active]:text-white data-[state=active]:shadow-md transition-all"
            >
              <Smartphone className="h-4 w-4" />
              Mobile App
            </TabsTrigger>
            <TabsTrigger
              value="desktop"
              className="rounded-lg text-sm font-semibold gap-2 data-[state=active]:bg-pinterest-red data-[state=active]:text-white data-[state=active]:shadow-md transition-all"
            >
              <Monitor className="h-4 w-4" />
              Desktop Browser
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mobile">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mobileSteps.map((step, index) => (
                <StepCard key={`mobile-${step.step}`} {...step} index={index} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="desktop">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {desktopSteps.map((step, index) => (
                <StepCard key={`desktop-${step.step}`} {...step} index={index} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

export function SupportedFormatsSection() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Supported{" "}
            <span className="text-pinterest-red">Quality & Formats</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the right format and resolution for your needs — whether you&apos;re on
            mobile data or Wi-Fi
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          {supportedFormats.map((format) => (
            <div
              key={format.label}
              className="flex flex-col items-center text-center p-4 sm:p-5 rounded-xl bg-card border border-border/50 hover:border-pinterest-red/20 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-pinterest-red/10 flex items-center justify-center mb-3 group-hover:bg-pinterest-red/15 group-hover:scale-110 transition-all">
                <format.icon className="h-6 w-6 text-pinterest-red" />
              </div>
              <h3 className="text-sm font-semibold mb-1">{format.label}</h3>
              <p className="text-xs text-muted-foreground">{format.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function SupportedContentSection() {
  return (
    <section className="py-16 sm:py-20 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            What Else Can You{" "}
            <span className="text-pinterest-red">Download</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Aside from standard videos, PinGrab also helps you download many other types
            of Pinterest content
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          {supportedContent.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center p-4 rounded-xl bg-card border border-border/50 hover:border-pinterest-red/20 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-pinterest-red/10 flex items-center justify-center mb-2.5 group-hover:bg-pinterest-red group-hover:scale-110 transition-all">
                <item.icon className="h-5 w-5 text-pinterest-red group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-sm font-semibold mb-0.5">{item.label}</h3>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function SafetySection() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Is PinGrab{" "}
            <span className="text-pinterest-red">Safe</span> to Use?
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          {/* Safety features */}
          <div className="space-y-4">
            {[
              {
                icon: Shield,
                title: "No Login Required",
                desc: "It doesn't ask for login or Pinterest credentials",
              },
              {
                icon: Shield,
                title: "No Tracking",
                desc: "It doesn't track you or show intrusive pop-up ads",
              },
              {
                icon: Monitor,
                title: "Browser-Based",
                desc: "Works directly through your browser — no app needed",
              },
              {
                icon: BadgeCheck,
                title: "Privacy-First",
                desc: "We believe in privacy-first tools that are easy to use and respectful of user data",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/50"
              >
                <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Supported URLs + User review */}
          <div className="space-y-6">
            {/* Supported URLs */}
            <Card className="border-border/50">
              <CardContent className="p-5">
                <h3 className="text-sm font-bold mb-3">Supported URL Formats</h3>
                <div className="space-y-2">
                  {[
                    "https://in.pinterest.com/pin/795377984215165340/",
                    "https://pin.it/60m8aXr85",
                    "https://www.pinterest.com/pin/123456789/",
                    "https://pinterest.com/pin/987654321/",
                  ].map((url) => (
                    <div
                      key={url}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 text-xs font-mono"
                    >
                      <Link2 className="h-3.5 w-3.5 text-pinterest-red shrink-0" />
                      <span className="truncate text-muted-foreground">{url}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* User testimonial */}
            <Card className="border-pinterest-red/20 bg-gradient-to-br from-pinterest-red/5 to-orange-500/5">
              <CardContent className="p-5">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm italic text-foreground leading-relaxed mb-3">
                  &ldquo;I saved a Pinterest cooking video in HD using PinGrab. Now I don&apos;t
                  need to open the app every time I want to watch it.&rdquo;
                </p>
                <p className="text-xs text-muted-foreground font-medium">
                  — Verified User
                </p>
              </CardContent>
            </Card>

            {/* Update notice */}
            <div className="px-4 py-3 rounded-xl bg-muted/30 border border-border/50">
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Important:</strong> PinGrab does not host
                any Pinterest videos, images, or GIFs on our servers. All media content is
                delivered directly from Pinterest&apos;s CDN servers. PinGrab is not affiliated
                with Pinterest. Kindly read our{" "}
                <button
                  onClick={() => {
                    const event = new CustomEvent("open-legal-page", {
                      detail: "terms",
                    });
                    window.dispatchEvent(event);
                  }}
                  className="text-pinterest-red hover:underline"
                >
                  Terms of Service
                </button>{" "}
                before using this service.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
