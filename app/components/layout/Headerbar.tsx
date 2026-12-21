"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download, X, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ModeToggle } from "@/components/ui/toggle-mode";

const handleDownload = () => {
  window.open("/resume.pdf", "_blank");
};

const HeaderBar = () => {
  const [isMobile, setMobile] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const MenuItems = [
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#project" },
    { label: "Education", href: "#studies" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-border"
          : "bg-background/80 backdrop-blur-sm border-border/50"
      }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link
            className="flex items-center gap-3 font-sans text-lg sm:text-xl font-semibold tracking-tight text-foreground hover:text-primary transition-colors"
            href="/">
            <span
              aria-hidden="true"
              className="hanko-seal w-7 h-7 inline-flex items-center justify-center font-mono text-xs font-semibold">
              D
            </span>
            <span>
              Darshik{" "}
              <span className="text-muted-foreground font-normal">
                Bambhroliya
              </span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {MenuItems.map((items) => (
              <a
                className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground hover:text-primary transition-colors"
                href={items.href}
                key={items.href}>
                {items.label}
              </a>
            ))}

            <div className="h-4 w-px bg-border" />

            <Button
              variant="default"
              size="lg"
              className="gap-2 font-mono uppercase tracking-[0.12em] text-[11px] px-4 h-9"
              onClick={handleDownload}>
              <Download className="w-3.5 h-3.5" />
              Resume
            </Button>

            <ModeToggle />
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobile(!isMobile)}
            aria-label={isMobile ? "Close menu" : "Open menu"}
            aria-expanded={isMobile}>
            {isMobile ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-border bg-background overflow-hidden">
            <nav className="container mx-auto px-6 py-5 flex flex-col gap-4">
              {MenuItems.map((items) => (
                <a
                  href={items.href}
                  key={items.href}
                  onClick={() => setMobile(false)}
                  className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground hover:text-primary transition-colors py-1 border-b border-border/40">
                  {items.label}
                </a>
              ))}

              <div className="flex items-center justify-between pt-1">
                <Button
                  variant="default"
                  size="sm"
                  className="gap-2 h-9 px-4 font-mono uppercase tracking-[0.12em] text-[11px]"
                  onClick={() => {
                    handleDownload();
                    setMobile(false);
                  }}>
                  <Download className="w-3.5 h-3.5" />
                  Resume
                </Button>

                <ModeToggle />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default HeaderBar;
