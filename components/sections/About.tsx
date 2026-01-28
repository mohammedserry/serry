"use client";

import { motion } from "framer-motion";
import { Target, Zap, Layers, Database, Shield } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const iconMap = {
  Scalability: Target,
  Performance: Zap,
  "Clean Architecture": Layers,
  "Data Modeling": Database,
  Security: Shield,
};

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Backend <span className="text-[#3b82f6]">Philosophy</span>
        </motion.h2>

        <motion.p
          className="text-center text-[#a0a0a0] mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          My approach to backend engineering is rooted in building systems that are scalable, secure, and maintainable.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.about.philosophy.map((item, index) => {
            const Icon = iconMap[item.title as keyof typeof iconMap] || Target;
            return (
              <motion.div
                key={item.title}
                className="bg-[#1a1a1a] p-6 rounded-lg border border-[#2a2a2a] hover:border-[#3b82f6] transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Icon className="text-[#3b82f6] mb-4" size={32} />
                <h3 className="text-xl font-semibold mb-2 text-[#e5e5e5]">{item.title}</h3>
                <p className="text-[#a0a0a0] leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

