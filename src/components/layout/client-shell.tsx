"use client";

import { useState, useCallback, useEffect } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { LegalPagesModal } from "./legal-pages-modal";

export function ClientShell({ children }: { children: React.ReactNode }) {
  const [legalPage, setLegalPage] = useState<string | null>(null);

  const openLegalPage = useCallback((page: string) => {
    setLegalPage(page);
  }, []);

  const closeLegalPage = useCallback(() => {
    setLegalPage(null);
  }, []);

  // Listen for custom events from deep within the component tree
  useEffect(() => {
    const handler = (e: Event) => {
      const page = (e as CustomEvent).detail;
      if (typeof page === "string") {
        setLegalPage(page);
      }
    };
    window.addEventListener("open-legal-page", handler);
    return () => window.removeEventListener("open-legal-page", handler);
  }, []);

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer onOpenLegalPage={openLegalPage} />
      <LegalPagesModal
        open={legalPage !== null}
        onOpenChange={(open) => {
          if (!open) setLegalPage(null);
        }}
        page={legalPage}
      />
    </>
  );
}
