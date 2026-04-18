import { Toaster } from "@/components/ui/sonner";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: ReactNode;
  /** When true, renders a full-bleed hero without extra padding-top */
  heroPage?: boolean;
}

export function Layout({ children, heroPage = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className={heroPage ? "flex-1" : "flex-1 pt-16 md:pt-20"}>
        {children}
      </main>
      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}
