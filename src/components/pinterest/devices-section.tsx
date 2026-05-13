"use client";

import { motion } from "framer-motion";
import { Smartphone, Laptop, Tablet, Monitor } from "lucide-react";

const devices = [
  {
    icon: Smartphone,
    name: "Android",
    description: "Works on all Android phones and tablets with Chrome, Firefox, and Samsung Internet",
  },
  {
    icon: Smartphone,
    name: "iPhone / iPad",
    description: "Compatible with Safari and Chrome on all iOS devices including latest models",
  },
  {
    icon: Laptop,
    name: "Desktop",
    description: "Full support for Windows, macOS, and Linux with Chrome, Firefox, Edge, and Safari",
  },
  {
    icon: Tablet,
    name: "Tablet",
    description: "Optimized for iPad, Android tablets, and all tablet screen sizes",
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
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export function DevicesSection() {
  return (
    <section className="py-16 sm:py-20 px-4 bg-muted/20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Works on <span className="text-pinterest-red">All Devices</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Download Pinterest content on any device, anywhere, anytime
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {devices.map((device) => (
            <motion.div key={device.name} variants={itemVariants}>
              <div className="text-center p-6 rounded-2xl bg-card border border-border/50 hover:border-pinterest-red/20 hover:shadow-md transition-all duration-300 group h-full">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-pinterest-red/10 flex items-center justify-center mb-4 group-hover:bg-pinterest-red/15 group-hover:scale-110 transition-all duration-300">
                  <device.icon className="h-8 w-8 text-pinterest-red" />
                </div>
                <h3 className="font-semibold mb-1">{device.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {device.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
