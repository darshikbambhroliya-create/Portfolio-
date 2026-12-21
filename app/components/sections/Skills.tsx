"use client";

import { motion } from "framer-motion";
import { technologies } from "@/app/constant";
import Image from "next/image";

const secondaryCategories = [
  { index: "二", key: "Backend & APIs" },
  { index: "三", key: "Databases" },
  { index: "四", key: "DevOps & Workflow" },
] as const;

type TechItem = (typeof technologies)[number];

const TechTile = ({ tech }: { tech: TechItem }) => (
  <div className="group flex items-center gap-3.5 p-4 border border-border/80 bg-background/60 hover:bg-card hover:border-primary/60 transition-all duration-200">
    <div className="w-10 h-10 shrink-0 border border-border bg-card flex items-center justify-center group-hover:border-primary/40 transition-colors">
      <Image
        src={tech.logo}
        alt={tech.name}
        width={24}
        height={24}
        className={
          tech.name === "Next.js"
            ? "object-contain dark:invert opacity-85 group-hover:opacity-100 transition-opacity"
            : "object-contain opacity-85 group-hover:opacity-100 transition-opacity"
        }
      />
    </div>
    <div className="min-w-0">
      <p className="font-sans text-sm font-medium tracking-tight text-foreground group-hover:text-primary transition-colors truncate">
        {tech.name}
      </p>
      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground truncate mt-0.5">
        {tech.role}
      </p>
    </div>
  </div>
);

const Skills = () => {
  const frontend = technologies.filter((t) => t.category === "Frontend");

  return (
    <section
      id="skills"
      className="container mx-auto px-6 py-24 scroll-mt-16 border-b border-border">
      {/* Split Editorial Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary mb-3">
            一 · 技術 · Technical Stack
          </p>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
            Skills &amp; <span className="text-primary">Technologies</span>
          </h2>
        </div>

        <p className="text-sm text-muted-foreground max-w-sm leading-relaxed md:text-right">
          The core tools and technologies I rely on to design, build, and ship
          production web applications.
        </p>
      </motion.div>

      {/* Architectural Grouped Ledger */}
      <div className="border border-border bg-card">
        {/* Primary Row: Frontend */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="p-6 sm:p-8 border-b border-border">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-semibold text-primary">
                一
              </span>
              <span className="h-3 w-px bg-border" />
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                Frontend
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              0{frontend.length} Tools
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {frontend.map((tech) => (
              <TechTile key={tech.name} tech={tech} />
            ))}
          </div>
        </motion.div>

        {/* Secondary Row: Backend, Databases, DevOps */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
          {secondaryCategories.map((cat, idx) => {
            const items = technologies.filter((t) => t.category === cat.key);
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-6 sm:p-8 flex flex-col">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] font-semibold text-primary">
                      {cat.index}
                    </span>
                    <span className="h-3 w-px bg-border" />
                    <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                      {cat.key}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    0{items.length}
                  </span>
                </div>

                <div className="flex flex-col gap-3 flex-1">
                  {items.map((tech) => (
                    <TechTile key={tech.name} tech={tech} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
