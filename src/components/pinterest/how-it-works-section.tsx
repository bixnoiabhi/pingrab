"use client";

import { motion } from "framer-motion";
import { Copy, ClipboardPaste, Download, ArrowDown } from "lucide-react";

const steps = [
  {
    step: 1,
    icon: Copy,
    title: "Copy Pinterest URL",
    description:
      "Open Pinterest and find the video, image, or GIF you want to download. Copy the URL from the address bar or share button.",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
  },
  {
    step: 2,
    icon: ClipboardPaste,
    title: "Paste the Link",
    description:
      "Paste the copied Pinterest URL into the download field above. Click the 'Paste' button or use Ctrl+V (Cmd+V on Mac).",
    color: "from-pinterest-red to-orange-500",
    bgColor: "bg-pinterest-red/10",
  },
  {
    step: 3,
    icon: Download,
    title: "Download & Enjoy",
    description:
      "Click the 'Download' button and your media will be processed instantly. Choose your preferred quality and save to your device.",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            How It <span className="text-pinterest-red">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Download Pinterest content in just 3 simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/20 via-pinterest-red/20 to-green-500/20 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {/* Step number circle */}
                <div className="relative inline-flex mb-6">
                  <div
                    className={`w-20 h-20 rounded-2xl ${step.bgColor} flex items-center justify-center relative z-10 shadow-lg`}
                  >
                    <step.icon className="h-9 w-9 text-foreground" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-pinterest-red text-white flex items-center justify-center text-sm font-bold shadow-md z-20">
                    {step.step}
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>

                {/* Arrow between steps (mobile) */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <ArrowDown className="h-6 w-6 text-muted-foreground/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
