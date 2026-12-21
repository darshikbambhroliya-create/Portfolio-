"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import Image from "next/image";
const HeroSection = () => {
  return (
    <section className="container mx-auto px-6 pt-32 pb-20 md:pt-40 md:pb-24 border-b border-border">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-7 space-y-7">
          <div className="flex items-center gap-3">
            <span className="hanko-seal w-1.5 h-5 inline-block" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
              開発者 · Full Stack Developer
            </span>
          </div>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.06] tracking-tight text-foreground">
            Hi, I&apos;m{" "}
            <span className="text-primary block sm:inline">
              Darshik Bambhroliya
            </span>
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed border-l-2 border-primary/70 pl-5">
            Crafting thoughtful, high-performance web applications shaped by
            clean architecture, calm visual balance, and careful attention to
            detail.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              variant="default"
              className="gap-2.5 h-11 px-6 font-mono uppercase tracking-[0.12em] text-[11px]"
              nativeButton={false}
              render={<a href="#contact" />}>
              <Mail className="h-3.5 w-3.5" />
              Contact Me
            </Button>

            <Button
              variant="outline"
              className="gap-2.5 h-11 px-6 font-mono uppercase tracking-[0.12em] text-[11px] border-border hover:border-primary hover:text-primary"
              nativeButton={false}
              render={
                <a
                  href="https://github.com/darshikbambhroliya-create"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }>
              <SiGithub size={16} />
              GitHub
            </Button>
          </div>

          <div className="pt-6 border-t border-border/70 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <span>Surat, Gujarat</span>
            <span>·</span>
            <span>BCA Graduate</span>
            <span>·</span>
            <span>Available for Opportunities</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="md:col-span-5">
          <figure className="jp-frame p-6 sm:p-8">
            <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-primary" />
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-primary" />
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/70 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span>序 · Introduction</span>
              <span className="hanko-seal w-5 h-5 inline-flex items-center justify-center text-[9px] font-semibold">
                印
              </span>
            </div>
            <div className="relative overflow-hidden border border-border bg-[#f7f4ee] aspect-square">
              <Image
                src={"https://ik.imagekit.io/m7gyno7ty/hero-jp.jpg"}
                alt="Japanese sumi-e illustration of a developer desk with laptop, matcha tea, pine branch, mountains, and vermilion sun"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                priority
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span>二〇二六 · Portfolio</span>
              <span className="text-foreground/80">Vol. 2026</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
