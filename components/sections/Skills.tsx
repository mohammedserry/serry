"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const skillCategories = [
  { title: "Backend Frameworks", skills: portfolioData.skills.frameworks },
  { title: "Databases", skills: portfolioData.skills.databases },
  { title: "Architecture & Patterns", skills: portfolioData.skills.architecture },
  { title: "ORM & Data Access", skills: portfolioData.skills.orm },
  { title: "Languages", skills: portfolioData.skills.languages },
  { title: "DevOps & Tools", skills: portfolioData.skills.devops },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Technical <span className="text-[#3b82f6]">Skills</span>
        </motion.h2>

        <motion.p
          className="text-center text-[#a0a0a0] mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Technologies and tools I use to build robust backend systems
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="bg-[#1a1a1a] p-6 rounded-lg border border-[#2a2a2a]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-4 text-[#3b82f6]">{category.title}</h3>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[#e5e5e5] text-sm">{skill.name}</span>
                      <span className="text-[#a0a0a0] text-xs">{skill.level}</span>
                    </div>
                    <div className="w-full bg-[#0a0a0a] rounded-full h-2">
                      <motion.div
                        className="bg-[#3b82f6] h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.level === "Advanced" ? "90%" : skill.level === "Intermediate" ? "70%" : "50%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: categoryIndex * 0.1 + 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

