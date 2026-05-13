"use client";

import { motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  BadgeDollarSign,
  Lock,
  Smartphone,
  Infinity,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const trustFeatures = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Download videos in seconds with our optimized servers worldwide",
  },
  {
    icon: ShieldCheck,
    title: "No Watermark",
    description: "Get clean, original quality videos without any watermarks added",
  },
  {
    icon: BadgeDollarSign,
    title: "Free Forever",
    description: "No hidden charges, no signup required. Always completely free",
  },
  {
    icon: Lock,
    title: "Secure & Private",
    description: "Your data stays safe. We never store personal information",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: "Works perfectly on Android, iPhone, and all device types",
  },
  {
    icon: Infinity,
    title: "Unlimited Downloads",
    description: "Download as many Pinterest videos as you want with no limits",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function TrustSection() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Why Choose <span className="text-pinterest-red">PinGrab</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Trusted by millions of users worldwide for fast, safe, and free Pinterest downloads
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {trustFeatures.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Card className="h-full border-border/50 hover:border-pinterest-red/20 hover:shadow-md transition-all duration-300 group bg-card/50">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-pinterest-red/10 flex items-center justify-center mb-4 group-hover:bg-pinterest-red/15 group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="h-6 w-6 text-pinterest-red" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
