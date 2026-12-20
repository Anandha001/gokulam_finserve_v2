"use client";

import type { ReactNode } from "react";
import { AppProvider } from "@/components/AppProvider";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ServiceDrawer } from "@/components/ServiceDrawer";
import { ScrollProgressBar } from "@/components/ui";

/**
 * Single client shell. Owns the app state provider, reading progress bar, sticky navbar,
 * skip-to-content link, service drawer and footer.
 */
export function FinserveApp({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <ServiceDrawer />
    </AppProvider>
  );
}
