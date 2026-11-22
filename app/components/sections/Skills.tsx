"use client";

import { motion } from "framer-motion";
import { technologies } from "@/app/constant";
import { Card } from "@/components/ui/card";
import Image from "next/image";

const Skills = () => {
  return (
    <section id="skills" className="container mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold mb-12 text-center">
        Skills & <span className="text-primary">Technologies</span>
      </h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-8">
        {technologies.map((tech) => (
          <motion.div
            key={tech.name}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}>
            <Card className="p-4 flex flex-col items-center justify-center gap-3 hover:border-primary hover:-translate-y-1 transition-all duration-300">
              <Image
                src={tech.logo}
                alt={tech.name}
                width={48}
                height={48}
                className="object-contain"
              />

              <span className="text-sm font-medium">{tech.name}</span>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
