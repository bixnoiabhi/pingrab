"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowLeft, Mail } from "lucide-react";

interface LegalPagesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  page: string | null;
}

const pageTitles: Record<string, string> = {
  terms: "Terms of Service",
  privacy: "Privacy Policy",
  dmca: "DMCA Compliance",
  contact: "Contact Us",
  disclaimer: "Disclaimer",
};

function TermsContent() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">Last updated: December 15, 2024</p>

      <section>
        <h3 className="text-lg font-semibold mb-3">1. Acceptance of Terms</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          By accessing and using PinGrab (&quot;the Service&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, you may not use the Service. PinGrab reserves the right to modify these Terms at any time, and your continued use of the Service constitutes acceptance of any modifications.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">2. Description of Service</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab is a web-based tool that allows users to download publicly available content from Pinterest for personal, non-commercial use. The Service is provided &quot;as is&quot; and &quot;as available&quot; without any warranties of any kind, either express or implied.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">3. User Responsibilities</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-3">
          By using PinGrab, you agree to the following:
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
          <li>You will only download content that you have the right to download.</li>
          <li>You will respect the intellectual property rights of original content creators.</li>
          <li>You will not use the Service for any illegal or unauthorized purpose.</li>
          <li>You will not attempt to reverse-engineer, decompile, or disassemble the Service.</li>
          <li>You will not use automated scripts or bots to access the Service.</li>
          <li>You will not redistribute or sell downloaded content without proper authorization.</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">4. Intellectual Property</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          All content downloaded through PinGrab belongs to its respective original creators and copyright holders. PinGrab does not claim ownership of any downloaded content. Users are solely responsible for ensuring they have the right to download and use any content obtained through the Service. PinGrab is a tool that facilitates downloading and does not host, store, or distribute any Pinterest content.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">5. Limitation of Liability</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service. This includes, but is not limited to, damages for loss of profits, data, or other intangible losses. PinGrab&apos;s total liability shall not exceed the amount paid by you to use the Service, if any.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">6. Disclaimer</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The Service is provided on an &quot;as is&quot; and &quot;as available&quot; basis. PinGrab makes no warranties, expressed or implied, regarding the Service&apos;s reliability, accuracy, availability, or fitness for a particular purpose. PinGrab does not guarantee that the Service will be uninterrupted, error-free, or free of viruses or other harmful components.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">7. Termination</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab reserves the right to terminate or suspend access to the Service immediately, without prior notice, for any reason, including breach of these Terms. Upon termination, your right to use the Service will immediately cease.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">8. Changes to Terms</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab reserves the right to update or modify these Terms at any time without prior notice. Changes will be effective immediately upon posting on the website. Your continued use of the Service after any changes constitutes your acceptance of the new Terms.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">9. Governing Law</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law provisions. Any disputes arising under these Terms shall be resolved through binding arbitration.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">10. Contact</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          If you have any questions about these Terms, please contact us at legal@pingrab.com.
        </p>
      </section>
    </div>
  );
}

function PrivacyContent() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">Last updated: December 15, 2024</p>

      <section>
        <h3 className="text-lg font-semibold mb-3">1. Information We Collect</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-3">
          PinGrab is designed with privacy in mind. We collect minimal information necessary to provide the Service:
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
          <li><strong className="text-foreground">URLs submitted:</strong> We temporarily process the Pinterest URLs you submit to extract downloadable media. URLs are not stored permanently.</li>
          <li><strong className="text-foreground">IP Address:</strong> We collect IP addresses for rate limiting and abuse prevention. IP addresses are stored temporarily and are not linked to personal identities.</li>
          <li><strong className="text-foreground">Usage Data:</strong> We may collect anonymous usage statistics such as page views, feature usage, and general geographic location for analytics purposes.</li>
          <li><strong className="text-foreground">Cookies:</strong> We use essential cookies for service functionality and analytics cookies to improve the Service. You can disable cookies in your browser settings.</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">2. How We Use Information</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We use the information we collect solely to: (a) provide and maintain the Service, (b) prevent abuse and ensure security, (c) analyze usage patterns to improve the Service, and (d) comply with legal obligations. We do not sell, trade, or rent your personal information to third parties.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">3. Data Storage and Security</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We do not permanently store downloaded content, submitted URLs, or personal data. All data processing happens in real-time and is not persisted. We implement industry-standard security measures to protect the information transmitted through our Service, including HTTPS encryption.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">4. Third-Party Services</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab may use third-party services for analytics (e.g., Google Analytics) and advertising (e.g., Google AdSense). These services may collect anonymous data as described in their respective privacy policies. We do not share personal information with these services.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">5. Children&apos;s Privacy</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us immediately.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">6. Your Rights</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Depending on your jurisdiction, you may have the right to: (a) access the personal information we hold about you, (b) request correction or deletion of your data, (c) opt out of data collection, and (d) lodge a complaint with a data protection authority.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">7. Changes to Privacy Policy</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. We encourage you to review this Policy periodically.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">8. Contact</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          For privacy-related inquiries, contact us at privacy@pingrab.com.
        </p>
      </section>
    </div>
  );
}

function DMCAContent() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">Last updated: December 15, 2024</p>

      <section>
        <h3 className="text-lg font-semibold mb-3">1. DMCA Policy</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab respects the intellectual property rights of others and expects its users to do the same. In accordance with the Digital Millennium Copyright Act of 1998 (&quot;DMCA&quot;), we will respond expeditiously to claims of copyright infringement committed using our Service.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">2. Reporting Copyright Infringement</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-3">
          If you believe that your copyrighted work has been accessed or used through our Service in a way that constitutes copyright infringement, please send a DMCA takedown notice to dmca@pingrab.com with the following information:
        </p>
        <ul className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
          <li>A description of the copyrighted work that you claim has been infringed.</li>
          <li>A description of where the allegedly infringing material is located on the Service (URL or reference).</li>
          <li>Your contact information (name, address, telephone number, and email address).</li>
          <li>A statement that you have a good faith belief that the use is not authorized by the copyright owner.</li>
          <li>A statement, under penalty of perjury, that the information in the notice is accurate and that you are authorized to act on behalf of the copyright owner.</li>
          <li>Your physical or electronic signature.</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">3. Counter-Notification</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          If you believe that your content was removed or disabled as a result of a mistake or misidentification, you may send a counter-notification to dmca@pingrab.com. Your counter-notification must include: identification of the material removed, your contact information, a statement under penalty of perjury that you have a good faith belief that the material was removed in error, and your consent to jurisdiction.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">4. Repeat Infringers</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          In accordance with the DMCA, we reserve the right to terminate access for users who are repeat infringers of copyright.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">5. Important Disclaimer</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab is a tool that helps users download publicly available content from Pinterest. We do not host, store, or distribute any content. We do not index, cache, or retain copies of Pinterest content. Our Service acts as a technical conduit between the user and Pinterest&apos;s public servers. All content remains the property of its original creators and copyright holders.
        </p>
      </section>
    </div>
  );
}

function ContactContent() {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold mb-3">Get in Touch</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We&apos;d love to hear from you! Whether you have a question about our Service, need technical support, or want to report an issue, our team is here to help. Please use one of the methods below to reach us.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4">Contact Methods</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border/50">
            <Mail className="h-5 w-5 text-pinterest-red mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-semibold">Email Support</h4>
              <p className="text-sm text-muted-foreground">support@pingrab.com</p>
              <p className="text-xs text-muted-foreground mt-1">We respond within 24-48 hours</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border/50">
            <Mail className="h-5 w-5 text-pinterest-red mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-semibold">Legal &amp; DMCA</h4>
              <p className="text-sm text-muted-foreground">legal@pingrab.com</p>
              <p className="text-xs text-muted-foreground mt-1">For copyright and legal inquiries</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border/50">
            <Mail className="h-5 w-5 text-pinterest-red mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-semibold">Business Inquiries</h4>
              <p className="text-sm text-muted-foreground">business@pingrab.com</p>
              <p className="text-xs text-muted-foreground mt-1">Partnerships and advertising</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Frequently Asked Questions</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Before contacting us, you might find your answer in our FAQ section. We&apos;ve compiled answers to the most common questions about PinGrab, downloading Pinterest content, and troubleshooting.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Report a Bug</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Found a bug or issue? Please email us at support@pingrab.com with a description of the problem, the Pinterest URL you were trying to download, and your browser/device information. Screenshots are helpful!
        </p>
      </section>
    </div>
  );
}

function DisclaimerContent() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">Last updated: December 15, 2024</p>

      <section>
        <h3 className="text-lg font-semibold mb-3">General Disclaimer</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The information provided by PinGrab (&quot;the Service&quot;) is for general informational purposes only. While we strive to keep the Service accurate and up-to-date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the Service or the information, products, services, or related graphics contained on the Service for any purpose.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Not Affiliated with Pinterest</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab is not affiliated with, endorsed by, or connected to Pinterest, Inc. in any way. Pinterest and all related trademarks are the property of Pinterest, Inc. The use of the Pinterest name is purely for descriptive purposes to indicate the source of content that the Service is designed to download.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Content Responsibility</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab does not host, store, create, or distribute any content. The Service merely provides a technical tool for downloading publicly available content from Pinterest. All content accessed through PinGrab belongs to its respective creators and copyright holders. Users are solely responsible for ensuring that their use of downloaded content complies with applicable laws and the rights of content owners.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Fair Use</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          PinGrab encourages users to respect intellectual property rights. Downloaded content should be used in accordance with fair use principles and applicable copyright laws. Users should seek permission from content creators before using downloaded content for commercial purposes, redistribution, or public display.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Service Availability</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The Service may be temporarily unavailable due to maintenance, server issues, or changes to Pinterest&apos;s platform. PinGrab does not guarantee uninterrupted access to the Service. We are not responsible for any loss or damage arising from Service unavailability.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">External Links</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The Service may contain links to external websites. PinGrab is not responsible for the content, accuracy, or practices of these external sites. The inclusion of any link does not imply endorsement by PinGrab.
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Limitation</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          In no event shall PinGrab be liable for any special, indirect, or consequential damages arising out of or in connection with the use of the Service. Your use of the Service is at your sole risk.
        </p>
      </section>
    </div>
  );
}

function getPageContent(page: string) {
  switch (page) {
    case "terms":
      return <TermsContent />;
    case "privacy":
      return <PrivacyContent />;
    case "dmca":
      return <DMCAContent />;
    case "contact":
      return <ContactContent />;
    case "disclaimer":
      return <DisclaimerContent />;
    default:
      return <p className="text-muted-foreground">Page not found.</p>;
  }
}

export function LegalPagesModal({ open, onOpenChange, page }: LegalPagesModalProps) {
  if (!page) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-2xl p-0">
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-border/50 sticky top-0 bg-background z-10">
          <SheetTitle className="flex items-center gap-2">
            <button
              onClick={() => onOpenChange(false)}
              className="p-1 rounded-lg hover:bg-muted transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            {pageTitles[page] || "Page"}
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-80px)]">
          <div className="px-6 py-6 max-w-none">
            {getPageContent(page)}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
