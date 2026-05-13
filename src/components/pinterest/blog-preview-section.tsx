"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const blogPosts = [
  {
    id: "how-to-download-pinterest-videos",
    title: "How to Download Pinterest Videos in 2024 — Complete Guide",
    excerpt: "Learn the easiest methods to download Pinterest videos in HD quality. Step-by-step guide for Android, iPhone, and desktop users.",
    date: "Dec 15, 2024",
    readTime: "5 min",
    category: "Tutorial",
    image: "https://picsum.photos/seed/blog1/600/400",
  },
  {
    id: "pinterest-downloader-android",
    title: "Best Pinterest Downloader for Android — Top 5 Apps & Methods",
    excerpt: "Discover the best Pinterest downloader apps and methods for Android. Compare features, quality, and ease of use.",
    date: "Dec 10, 2024",
    readTime: "4 min",
    category: "Android",
    image: "https://picsum.photos/seed/blog2/600/400",
  },
  {
    id: "save-pinterest-reels-hd",
    title: "How to Save Pinterest Reels in HD Quality — Quick Tutorial",
    excerpt: "Save Pinterest Idea Pins and Reels in stunning HD quality. Complete tutorial with screenshots for beginners.",
    date: "Dec 5, 2024",
    readTime: "3 min",
    category: "Tutorial",
    image: "https://picsum.photos/seed/blog3/600/400",
  },
  {
    id: "best-pinterest-downloader-tools",
    title: "Top 10 Pinterest Downloader Tools Compared — 2024 Edition",
    excerpt: "We tested and compared the top Pinterest downloader tools available online. Find out which one is the best for your needs.",
    date: "Nov 28, 2024",
    readTime: "8 min",
    category: "Reviews",
    image: "https://picsum.photos/seed/blog4/600/400",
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

export function BlogPreviewSection() {
  return (
    <section id="blog" className="py-16 sm:py-20 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Latest from Our <span className="text-pinterest-red">Blog</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tips, tutorials, and guides to help you get the most out of Pinterest
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={itemVariants}>
              <Card className="h-full border-border/50 hover:border-pinterest-red/20 hover:shadow-lg transition-all duration-300 group bg-card overflow-hidden hover:-translate-y-1">
                <div className="aspect-[3/2] overflow-hidden bg-muted">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-4 sm:p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge
                      variant="secondary"
                      className="text-[10px] font-semibold bg-pinterest-red/10 text-pinterest-red"
                    >
                      {post.category}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold leading-snug mb-2 line-clamp-2 group-hover:text-pinterest-red transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                    <a
                      href="#"
                      className="inline-flex items-center text-xs font-medium text-pinterest-red hover:text-pinterest-red-dark transition-colors group/link"
                    >
                      Read more
                      <ArrowRight className="h-3 w-3 ml-1 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
