import { HeroSection } from "@/components/pinterest/hero-section";
import { HowToUseSection, SupportedFormatsSection, SupportedContentSection, SafetySection } from "@/components/pinterest/how-to-use-section";
import { TrustSection } from "@/components/pinterest/trust-section";
import { FeaturesSection } from "@/components/pinterest/features-section";
import { HowItWorksSection } from "@/components/pinterest/how-it-works-section";
import { DevicesSection } from "@/components/pinterest/devices-section";
import { VideoTutorialSection } from "@/components/pinterest/video-tutorial-section";
import { BlogPreviewSection } from "@/components/pinterest/blog-preview-section";
import { FAQSection } from "@/components/pinterest/faq-section";

export default function Home() {
  return (
    <>
      {/* Ad Space - Top Banner */}
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="w-full h-[60px] sm:h-[90px] bg-muted/20 rounded-xl border border-dashed border-border/50 flex items-center justify-center text-xs text-muted-foreground">
            Advertisement Space (728x90 Leaderboard)
          </div>
        </div>
      </div>

      {/* Hero Section - Main Download Tool */}
      <HeroSection />

      {/* How to Use - Step by Step with Images (RIGHT BELOW HERO) */}
      <HowToUseSection />

      {/* Supported Quality & Formats */}
      <SupportedFormatsSection />

      {/* What Else Can You Download */}
      <SupportedContentSection />

      {/* Trust Section - Why Choose PinGrab */}
      <TrustSection />

      {/* Features Section - Supported Tools */}
      <FeaturesSection />

      {/* How It Works - Quick 3-step Overview */}
      <HowItWorksSection />

      {/* Devices Section - Supported Platforms */}
      <DevicesSection />

      {/* Safety & Supported URLs */}
      <SafetySection />

      {/* In-content Ad */}
      <div className="max-w-3xl mx-auto px-4">
        <div className="w-full h-[250px] bg-muted/15 rounded-xl border border-dashed border-border/50 flex items-center justify-center text-xs text-muted-foreground">
          In-Content Ad (300x250 Medium Rectangle)
        </div>
      </div>

      {/* Video Tutorial + Extension Promo */}
      <VideoTutorialSection />

      {/* Blog Preview Section */}
      <BlogPreviewSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* SEO Content Block */}
      <section className="py-16 sm:py-20 px-4 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6 text-center">
            About <span className="text-pinterest-red">PinGrab</span> — The Best Pinterest Downloader
          </h2>
          <div className="prose prose-neutral max-w-none space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">PinGrab</strong> is the most powerful and user-friendly Pinterest video downloader available online. Whether you want to download Pinterest videos in HD, save Pinterest images in original quality, or grab animated GIFs, PinGrab handles it all with lightning speed and zero hassle.
            </p>
            <p>
              Our Pinterest downloader supports all Pinterest content types including standard pins, video pins, Idea Pins (formerly Story Pins), Pinterest reels, and GIFs. Simply paste the Pinterest URL into our download field and get instant access to your favorite content in the highest available quality.
            </p>
            <p>
              Unlike other Pinterest downloaders, PinGrab is completely free with no hidden charges, no registration requirements, and no watermarks on downloaded content. We respect your privacy and never store personal data. Our servers are optimized for speed, ensuring your downloads complete in seconds, not minutes.
            </p>
            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">
              How to Download Pinterest Videos Online
            </h3>
            <p>
              Downloading Pinterest videos has never been easier. Just copy the Pinterest video URL from your browser or the Pinterest app, paste it into PinGrab&apos;s download field, and click the download button. Our tool instantly processes the URL and provides multiple quality options including HD 720p, Full HD 1080p, and the original upload quality.
            </p>
            <p>
              PinGrab works on all devices — Android, iPhone, iPad, Windows, Mac, and Linux. No app installation is required. Just open your browser, visit PinGrab, and start downloading Pinterest content right away. It&apos;s that simple!
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
