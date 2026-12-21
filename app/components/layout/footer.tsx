import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import { Heart } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-8 relative" id="about">
      <div className="h-[2px] w-full bg-gradient-to-r from-primary via-primary/40 to-transparent" />
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary mb-3">
              結 · Contact &amp; Colophon
            </p>
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="hanko-seal w-7 h-7 inline-flex items-center justify-center font-mono text-xs font-semibold">
                D
              </span>
              <h3 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                Darshik{" "}
                <span className="text-muted-foreground font-normal">
                  Bambhroliya
                </span>
              </h3>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md">
              Full Stack Developer crafting calm, performant web experiences
              with clarity, reliability, and care for every detail.
            </p>

            <div id="contact" className="flex gap-3 scroll-mt-24">
              <a
                href="https://github.com/darshikbambhroliya-create"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-10 h-10 border border-border bg-background hover:border-primary hover:text-primary transition-colors">
                <SiGithub className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/darshit-bambhroliya-13b518345/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 border border-border bg-background hover:border-primary hover:text-primary transition-colors">
                <FaLinkedinIn className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/Darshik8677"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="inline-flex items-center justify-center w-10 h-10 border border-border bg-background hover:border-primary hover:text-primary transition-colors">
                <SiX className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground mb-5">
              目次 · Index
            </h4>

            <ul className="space-y-3">
              {[
                { kanji: "一", label: "Skills", href: "#skills" },
                { kanji: "二", label: "Projects", href: "#project" },
                { kanji: "三", label: "Education", href: "#studies" },
                { kanji: "四", label: "Contact", href: "#contact" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-3 font-sans text-sm text-foreground/85 hover:text-primary transition-colors">
                    <span className="font-mono text-[11px] text-primary/80">
                      {item.kanji}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-14 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p className="flex items-center gap-1.5">
            Built with
            <Heart className="w-3.5 h-3.5 text-primary" />
            using Next.js, Geist &amp; JetBrains Mono
          </p>

          <p className="font-mono uppercase tracking-[0.12em] text-[11px]">
            © Darshik Bambhroliya · 感謝
          </p>
        </div>
      </div>
    </footer>
  );
}
