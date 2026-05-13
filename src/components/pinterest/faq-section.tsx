"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqItems = [
  {
    question: "Is PinGrab Pinterest video downloader free?",
    answer: "Yes, PinGrab is completely free to use. You can download unlimited Pinterest videos, images, and GIFs without any charges, hidden fees, or signup requirements. We believe everyone should have access to free tools for downloading Pinterest content.",
  },
  {
    question: "How do I download Pinterest videos?",
    answer: "Downloading Pinterest videos with PinGrab is simple: 1) Open Pinterest and find the video you want to download. 2) Copy the video URL from your browser's address bar or use the share button. 3) Paste the URL in PinGrab's download field. 4) Click 'Download' and choose your preferred quality. 5) The video will be saved to your device instantly.",
  },
  {
    question: "What video quality options are available?",
    answer: "PinGrab offers multiple quality options for downloading Pinterest videos. You can download videos in HD (720p), Full HD (1080p), and the original quality uploaded by the creator. For images, you get the highest resolution available. We always prioritize giving you the best possible quality.",
  },
  {
    question: "Can I download Pinterest videos on my phone?",
    answer: "Absolutely! PinGrab is fully optimized for mobile devices. You can download Pinterest videos on both Android and iPhone. Simply open your mobile browser (Chrome, Safari, Firefox), visit PinGrab, paste your Pinterest link, and download. No app installation is required.",
  },
  {
    question: "Is it safe to use PinGrab?",
    answer: "Yes, PinGrab is 100% safe and secure. We use HTTPS encryption to protect your data. We don't store any personal information, don't require account registration, and don't install any malware or tracking software. Your privacy and security are our top priorities.",
  },
  {
    question: "Can I download Pinterest GIFs?",
    answer: "Yes! PinGrab fully supports Pinterest GIF downloads. You can download animated GIFs from Pinterest in their original quality with all animations preserved. Just paste the GIF's Pinterest URL and click download.",
  },
  {
    question: "How do I download Pinterest images?",
    answer: "To download Pinterest images: 1) Find the image on Pinterest. 2) Copy the image URL or pin link. 3) Paste it in PinGrab's download field. 4) Click download to save the image in its original high resolution. You can also download images from Pinterest boards and collections.",
  },
  {
    question: "Can I download Pinterest Idea Pins / Reels?",
    answer: "Yes, PinGrab supports downloading Pinterest Idea Pins (now called Idea Pins/Video Pins) and Reels. Multi-page Idea Pins are downloaded as complete packages so you get all the pages. Audio is preserved for video-based Idea Pins.",
  },
  {
    question: "Do downloaded videos have watermarks?",
    answer: "No, all videos, images, and GIFs downloaded through PinGrab are completely watermark-free. You get the original content exactly as it was uploaded by the creator on Pinterest.",
  },
  {
    question: "What Pinterest URL formats are supported?",
    answer: "PinGrab supports all Pinterest URL formats including: pinterest.com/pin/... (standard pins), pin.it/... (shortened URLs), pinterest.com/username/... (profile pins), and Pinterest mobile app URLs. Just copy and paste any Pinterest link and we'll handle the rest.",
  },
];

export function FAQSection() {
  // Generate JSON-LD for FAQ schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pinterest-red/10 text-pinterest-red text-sm font-medium mb-4">
            <HelpCircle className="h-4 w-4" />
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Frequently Asked <span className="text-pinterest-red">Questions</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Got questions? We have answers. Find everything you need to know about PinGrab.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border border-border/50 rounded-xl px-6 data-[state=open]:border-pinterest-red/30 data-[state=open]:shadow-sm transition-all bg-card/50"
              >
                <AccordionTrigger className="text-left text-sm sm:text-base font-medium hover:no-underline py-4 [&>svg]:text-pinterest-red">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* JSON-LD FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </div>
    </section>
  );
}
