"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Professional <span className="text-[#3b82f6]">Experience</span>
        </motion.h2>

        <motion.p
          className="text-center text-[#a0a0a0] mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Engineering decisions and outcomes that drive business value
        </motion.p>

        <div className="space-y-8">
          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={index}
              className="bg-[#1a1a1a] p-6 rounded-lg border border-[#2a2a2a] hover:border-[#3b82f6] transition-all duration-300 group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase className="text-[#3b82f6]" size={20} />
                    <h3 className="text-2xl font-semibold text-[#e5e5e5]">
                      {exp.role}
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 text-[#a0a0a0] mb-2">
                    <span className="font-semibold text-[#3b82f6]">
                      {exp.company}
                    </span>
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[#a0a0a0]">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-lg font-semibold text-[#e5e5e5] mb-3">
                  Key Achievements:
                </h4>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-[#a0a0a0]"
                    >
                      <span className="text-[#3b82f6] mt-1">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education Section */}
        <motion.div
          className="mt-12 bg-[#1a1a1a] p-6 rounded-lg border border-[#2a2a2a] hover:border-[#3b82f6] transition-all duration-300 group"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          <h3 className="text-2xl font-semibold text-[#e5e5e5] mb-4">
            Education
          </h3>
          <div className="space-y-2 text-[#a0a0a0]">
            <p className="text-lg font-semibold text-[#3b82f6]">
              {portfolioData.education.degree} - {portfolioData.education.major}
            </p>
            <p>{portfolioData.education.university}</p>
            <p>{portfolioData.education.location}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
