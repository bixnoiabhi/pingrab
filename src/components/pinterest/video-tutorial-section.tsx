"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function VideoTutorialSection() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Watch & <span className="text-pinterest-red">Learn</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See how easy it is to download Pinterest videos with our quick tutorial
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <Card className="overflow-hidden border-border/50 shadow-lg">
            <div className="aspect-video bg-muted relative group cursor-pointer">
              <img
                src="https://picsum.photos/seed/tutorial-thumb/800/450"
                alt="How to download Pinterest videos tutorial"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-pinterest-red/90 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="h-7 w-7 sm:h-8 sm:w-8 text-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 rounded text-white text-xs font-medium">
                2:45
              </div>
            </div>
            <CardContent className="p-4 sm:p-5">
              <h3 className="font-semibold text-base mb-1">
                How to Download Pinterest Videos — Step by Step Tutorial
              </h3>
              <p className="text-sm text-muted-foreground">
                Learn how to download any Pinterest video, image, or GIF in HD quality using PinGrab.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
