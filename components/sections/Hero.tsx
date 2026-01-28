"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Database, Server } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#e5e5e5] via-[#3b82f6] to-[#e5e5e5]"
              animate={{
                backgroundPosition: ["0%", "100%", "0%"],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              {portfolioData.personal.name}
            </motion.span>
          </motion.h1>

          <motion.div
            className="flex flex-col items-center justify-center gap-2 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-center gap-2">
              <Server className="text-[#3b82f6]" size={32} />
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#3b82f6] font-semibold">
                Backend Developer
              </h2>
            </div>
          </motion.div>

          <motion.p
            className="text-lg sm:text-xl lg:text-2xl text-[#a0a0a0] max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {portfolioData.hero.valueProposition}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <a
              href="#projects"
              className="group px-8 py-3 bg-[#3b82f6] text-white rounded-lg hover:bg-[#2563eb] transition-all duration-200 flex items-center gap-2"
            >
              View Projects
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-[#3b82f6] text-[#3b82f6] rounded-lg hover:bg-[#3b82f6] hover:text-white transition-all duration-200"
            >
              Contact
            </a>
          </motion.div>
        </motion.div>

        {/* Tech Icons */}
        <motion.div
          className="mt-16 flex justify-center gap-8 flex-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            className="flex flex-col items-center gap-2"
            whileHover={{ scale: 1.1 }}
          >
            <Code className="text-[#3b82f6]" size={40} />
            <span className="text-sm text-[#a0a0a0]">Clean Code</span>
          </motion.div>
          <motion.div
            className="flex flex-col items-center gap-2"
            whileHover={{ scale: 1.1 }}
          >
            <Database className="text-[#8b5cf6]" size={40} />
            <span className="text-sm text-[#a0a0a0]">Data Modeling</span>
          </motion.div>
          <motion.div
            className="flex flex-col items-center gap-2"
            whileHover={{ scale: 1.1 }}
          >
            <Server className="text-[#10b981]" size={40} />
            <span className="text-sm text-[#a0a0a0]">Scalable Systems</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

