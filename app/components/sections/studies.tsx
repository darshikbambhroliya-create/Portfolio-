"use client";

import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    college: "Vivekanand College for Advanced Computer & Information Science",
    location: "Surat, Gujarat",
    duration: "2023 - 2026",
    status: "Completed",
    description:
      "Studied computer applications, programming, web development, database management, and software development.",
    subjects: [
      "Python",
      "Java",
      "Web Development",
      "Database Management",
      "Computer Science",
    ],
  },
];

const Studies = () => {
  return (
    <section
      id="studies"
      className="container mx-auto px-6 py-24 scroll-mt-16 border-b border-border">
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary mb-3">
          三 · 学歴 · Education
        </p>

        <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
          Studies &amp; <span className="text-primary">Education</span>
        </h2>

        <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          My academic journey and the knowledge I&apos;ve gained along the way.
        </p>
        <div className="jp-divider mt-6">
          <span className="hanko-seal w-2 h-2 rotate-45 inline-block" aria-hidden="true" />
        </div>
      </motion.div>

      {/* Education Cards */}
      <div className="max-w-3xl mx-auto space-y-6">
        {education.map((item, index) => (
          <motion.div
            key={item.degree}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.12 }}>
            <Card className="relative rounded-none ring-0 p-7 sm:p-10 bg-card border border-border border-l-2 border-l-primary hover:border-primary/50 transition-colors">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Icon */}
                <div className="w-12 h-12 shrink-0 border border-primary/30 bg-primary/5 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>

                <div className="flex-1 space-y-5">
                  {/* Degree */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="font-sans text-xl sm:text-2xl font-semibold tracking-tight leading-snug">
                        {item.degree}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1.5">
                        {item.college}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent shrink-0 border-b border-accent/50 pb-0.5 self-start">
                      完 · {item.status}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {item.duration}
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      {item.location}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>

                  {/* Subjects */}
                  <div className="pt-5 border-t border-border/70">
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-3.5 h-3.5 text-primary" />
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-foreground/80">
                        Key Subjects
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.subjects.map((subject) => (
                        <span
                          key={subject}
                          className="font-mono text-[11px] px-3 py-1 border border-border bg-background/60 text-foreground/80">
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Studies;
