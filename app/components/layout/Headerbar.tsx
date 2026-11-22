"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download, X, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ModeToggle } from "@/components/ui/toggle-mode";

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
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Projects", href: "#project" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : ""
      }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link className="text-xl px-4 font-bold" href="/">
            <h1 className="text-primary">Darshik Bambhroliya</h1>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {MenuItems.map((items) => (
              <a
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                href={items.href}
                key={items.href}>
                {items.label}
              </a>
            ))}

            <Button variant="default" size="lg" className="gap-2">
              <Download className="w-4 h-4" />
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
              <Menu className="w-7 h-7" />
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
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {MenuItems.map((items) => (
                <a
                  href={items.href}
                  key={items.href}
                  onClick={() => setMobile(false)}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {items.label}
                </a>
              ))}

              <div className="flex items-center justify-between">
                <Button variant="default" size="sm" className="gap-2 h-9">
                  <Download className="w-4 h-4" />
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
