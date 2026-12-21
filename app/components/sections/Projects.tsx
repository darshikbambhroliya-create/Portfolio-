"use client";
import React from "react";
import { motion } from "framer-motion";

import Image from "next/image";

import { Check, ExternalLink } from "lucide-react";
import { projects } from "@/app/constant";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiGithub } from "@icons-pack/react-simple-icons";

const Projects = () => {
  return (
    <section
      id="project"
      className="container mx-auto px-6 py-24 scroll-mt-16 border-b border-border">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary mb-3">
            二 · 作品 · Selected Work
          </p>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Explore selected projects showcasing my work across full-stack
            development, from e-commerce platforms to AI-powered applications.
          </p>
          <div className="jp-divider mt-6">
            <span className="hanko-seal w-2 h-2 rotate-45 inline-block" aria-hidden="true" />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="h-full">
            <Card className="group rounded-none ring-0 overflow-hidden p-0 gap-0 border border-border bg-card hover:border-primary/50 transition-colors duration-300 h-full flex flex-col">
              <div className="relative overflow-hidden aspect-video w-full border-b border-border">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-foreground/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="h-8 px-3 font-mono uppercase tracking-[0.1em] text-[10px]"
                    nativeButton={false}
                    render={
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }>
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo
                  </Button>

                  <Button
                    variant="secondary"
                    size="sm"
                    className="h-8 px-3 font-mono uppercase tracking-[0.1em] text-[10px]"
                    nativeButton={false}
                    render={
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }>
                    <SiGithub className="w-3.5 h-3.5" />
                    Source
                  </Button>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="font-sans text-xl font-semibold tracking-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-primary/80 shrink-0">
                    {["一", "二", "三"][index] ?? `0${index + 1}`}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="space-y-5 flex-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="rounded-none font-mono text-[10px] uppercase tracking-[0.06em] font-normal border-border bg-background/60 text-foreground/80 px-2 py-0.5">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <ul className="space-y-2 pt-4 border-t border-border/70">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-xs text-muted-foreground">
                        <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-border/70 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors">
                    <SiGithub className="w-3.5 h-3.5" />
                    Source Code
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
