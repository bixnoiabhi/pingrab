"use client";

import { motion } from "framer-motion";
import {
  Video,
  Image,
  Film,
  PlayCircle,
  Clapperboard,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const toolFeatures = [
  {
    icon: Video,
    title: "Pinterest Video Downloader",
    description:
      "Download Pinterest videos in HD, Full HD, and 4K quality. Support for all video formats including MP4 and WEBM.",
    tag: "Most Popular",
  },
  {
    icon: Image,
    title: "Pinterest Image Downloader",
    description:
      "Save high-resolution Pinterest images in original quality. Download single images or entire collections in bulk.",
    tag: "HD Quality",
  },
  {
    icon: Film,
    title: "Pinterest GIF Downloader",
    description:
      "Download animated Pinterest GIFs in high quality. Preserve all animations and save them directly to your device.",
    tag: "Animated",
  },
  {
    icon: PlayCircle,
    title: "Pinterest to MP4 Converter",
    description:
      "Convert Pinterest videos to MP4 format with one click. Choose from multiple quality options for the perfect file size.",
    tag: "Converter",
  },
  {
    icon: Clapperboard,
    title: "Pinterest Reels Saver",
    description:
      "Save Pinterest Idea Pins and video reels with full audio. Download multi-page Idea Pins as complete packages.",
    tag: "New",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 sm:py-20 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Powerful Download <span className="text-pinterest-red">Tools</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to download and save Pinterest content in any format
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {toolFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={index === toolFeatures.length - 1 && toolFeatures.length % 3 === 2 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <Card className="h-full border-border/50 hover:border-pinterest-red/20 hover:shadow-lg transition-all duration-300 group bg-card hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-pinterest-red/10 flex items-center justify-center group-hover:bg-pinterest-red group-hover:scale-110 transition-all duration-300">
                      <feature.icon className="h-6 w-6 text-pinterest-red group-hover:text-white transition-colors" />
                    </div>
                    {feature.tag && (
                      <Badge
                        variant="secondary"
                        className="text-[10px] font-semibold bg-pinterest-red/10 text-pinterest-red"
                      >
                        {feature.tag}
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-pinterest-red transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <a
                    href="#download"
                    className="inline-flex items-center text-sm font-medium text-pinterest-red hover:text-pinterest-red-dark transition-colors group/link"
                  >
                    Try now
                    <ArrowRight className="h-3.5 w-3.5 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
