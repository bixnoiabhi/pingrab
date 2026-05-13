"use client";

import {
  Pin,
  Heart,
  Mail,
  Globe,
  Github,
  Twitter,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface FooterProps {
  onOpenLegalPage: (page: string) => void;
}

const toolLinks = [
  { label: "Video Downloader", href: "#download" },
  { label: "Image Downloader", href: "#download" },
  { label: "GIF Downloader", href: "#download" },
  { label: "Reels Saver", href: "#download" },
  { label: "Pinterest to MP4", href: "#download" },
];

const resourceLinks = [
  { label: "Blog", href: "#blog" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

const legalLinks = [
  { label: "Terms of Service", page: "terms" },
  { label: "Privacy Policy", page: "privacy" },
  { label: "DMCA Compliance", page: "dmca" },
  { label: "Contact Us", page: "contact" },
  { label: "Disclaimer", page: "disclaimer" },
];

export function Footer({ onOpenLegalPage }: FooterProps) {
  return (
    <footer className="bg-muted/30 border-t border-border/50 mt-auto">
      {/* Ad Space */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="w-full h-[90px] bg-muted/20 rounded-xl border border-dashed border-border/50 flex items-center justify-center text-xs text-muted-foreground">
          Advertisement Space (728x90 Leaderboard)
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-pinterest-red text-white">
                <Pin className="h-5 w-5 rotate-45" />
              </div>
              <span className="text-xl font-bold">
                Pin<span className="text-pinterest-red">Grab</span>
              </span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              The fastest and most reliable Pinterest video, image & GIF downloader. Download Pinterest content in HD quality for free.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-background border border-border flex items-center justify-center hover:bg-muted/50 hover:border-pinterest-red/30 transition-colors" aria-label="Twitter">
                <Twitter className="h-4 w-4 text-muted-foreground" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-background border border-border flex items-center justify-center hover:bg-muted/50 hover:border-pinterest-red/30 transition-colors" aria-label="GitHub">
                <Github className="h-4 w-4 text-muted-foreground" />
              </a>
              <button
                onClick={() => onOpenLegalPage("contact")}
                className="w-9 h-9 rounded-lg bg-background border border-border flex items-center justify-center hover:bg-muted/50 hover:border-pinterest-red/30 transition-colors cursor-pointer"
                aria-label="Email"
              >
                <Mail className="h-4 w-4 text-muted-foreground" />
              </button>
              <a href="#" className="w-9 h-9 rounded-lg bg-background border border-border flex items-center justify-center hover:bg-muted/50 hover:border-pinterest-red/30 transition-colors" aria-label="Website">
                <Globe className="h-4 w-4 text-muted-foreground" />
              </a>
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Tools</h3>
            <ul className="space-y-2.5">
              {toolLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-pinterest-red transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Resources</h3>
            <ul className="space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-pinterest-red transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Legal</h3>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => onOpenLegalPage(link.page)}
                    className="text-sm text-muted-foreground hover:text-pinterest-red transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} PinGrab. All rights reserved. Not affiliated with Pinterest.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {legalLinks.slice(0, 3).map((link) => (
              <button
                key={link.page}
                onClick={() => onOpenLegalPage(link.page)}
                className="hover:text-pinterest-red transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-pinterest-red fill-pinterest-red" /> for Pinterest lovers
          </div>
        </div>
      </div>
    </footer>
  );
}
