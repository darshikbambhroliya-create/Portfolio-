"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { technologies, type Technology } from "@/app/constant";
import Image from "next/image";
import {
  Bot,
  Brain,
  Code2,
  Database,
  FileSearch,
  MessageSquareCode,
  Plug,
  Sparkles,
  Webhook,
} from "lucide-react";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
} from "@icons-pack/react-simple-icons";

const KANJI_NUMERALS = [
  "一",
  "二",
  "三",
  "四",
  "五",
  "六",
  "七",
  "八",
  "九",
  "十",
];

type IconComponent = ComponentType<{ className?: string }>;

const ICON_MAP: Record<string, IconComponent> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwindcss: SiTailwindcss,
  shadcn: SiShadcnui,
  html5: SiHtml5,
  css3: SiCss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  rest: Webhook,
  prisma: SiPrisma,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  sql: Database,
  redis: SiRedis,
  llms: Brain,
  agents: Bot,
  mcp: Plug,
  rag: FileSearch,
  langchain: SiLangchain,
  prompt: MessageSquareCode,
  genai: Sparkles,
  docker: SiDocker,
  git: SiGit,
  github: SiGithub,
};

const DARK_INVERT_NAMES = new Set([
  "next.js",
  "express",
  "express.js",
  "prisma",
  "prisma orm",
  "vercel",
  "github",
  "shadcn",
]);

const getGridColsClass = (count: number) => {
  if (count <= 1) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  if (count === 2) return "grid-cols-1 sm:grid-cols-2";
  if (count === 3) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
};

const formatCount = (count: number) => String(count).padStart(2, "0");

const TechTile = ({ tech }: { tech: Technology }) => {
  const Icon = tech.iconKey ? ICON_MAP[tech.iconKey] : undefined;
  const shouldInvertDark =
    tech.invertDark ?? DARK_INVERT_NAMES.has(tech.name.toLowerCase());

  return (
    <div className="group flex items-center gap-3.5 p-3.5 border border-border/80 bg-background/60 hover:bg-card hover:border-primary/60 transition-all duration-200">
      <div className="w-10 h-10 shrink-0 border border-border bg-card flex items-center justify-center group-hover:border-primary/40 transition-colors">
        {Icon ? (
          <Icon className="w-[18px] h-[18px] text-foreground/80 group-hover:text-primary transition-colors" />
        ) : tech.logo ? (
          <Image
            src={tech.logo}
            alt={tech.name}
            width={22}
            height={22}
            className={
              shouldInvertDark
                ? "object-contain dark:invert opacity-85 group-hover:opacity-100 transition-opacity"
                : "object-contain opacity-85 group-hover:opacity-100 transition-opacity"
            }
          />
        ) : (
          <Code2 className="w-[18px] h-[18px] text-foreground/75 group-hover:text-primary transition-colors" />
        )}
      </div>
      <div className="min-w-0">
        <p className="font-sans text-sm font-medium tracking-tight text-foreground group-hover:text-primary transition-colors truncate">
          {tech.name}
        </p>
        {tech.role ? (
          <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground truncate mt-0.5">
            {tech.role}
          </p>
        ) : null}
      </div>
    </div>
  );
};

const Skills = () => {
  const grouped = technologies.reduce<
    Array<{ category: string; items: Technology[] }>
  >((acc, tech) => {
    const category = tech.category?.trim() || "Other";
    const existing = acc.find((group) => group.category === category);
    if (existing) {
      existing.items.push(tech);
    } else {
      acc.push({ category, items: [tech] });
    }
    return acc;
  }, []);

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
          {formatCount(technologies.length)} core technologies and tools I use
          to design, build, and ship full-stack and AI-powered web applications.
        </p>
      </motion.div>

      {/* Auto-Adaptive Japanese Index Ledger */}
      <div className="border border-border bg-card divide-y divide-border">
        {grouped.map((group, idx) => {
          const numeral = KANJI_NUMERALS[idx] ?? formatCount(idx + 1);
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8 items-start">
              {/* Left Category Rail */}
              <div className="md:col-span-3 flex md:flex-col items-center md:items-start justify-between gap-2 md:pt-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {numeral}
                  </span>
                  <span className="h-3 w-px bg-border" aria-hidden="true" />
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-foreground">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground md:pl-6">
                  {formatCount(group.items.length)}{" "}
                  {group.items.length === 1 ? "Tool" : "Tools"}
                </span>
              </div>

              {/* Right Auto-Sized Tech Grid */}
              <div
                className={`md:col-span-9 grid ${getGridColsClass(
                  group.items.length
                )} gap-3`}>
                {group.items.map((tech) => (
                  <TechTile key={`${group.category}-${tech.name}`} tech={tech} />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
