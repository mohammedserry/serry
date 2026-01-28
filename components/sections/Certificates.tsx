"use client";

import { motion } from "framer-motion";
import { Award, Eye, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Certificates() {
  const handleViewCertificate = (filePath: string) => {
    // Remove the "../" from the path and use it relative to public folder
    const cleanPath = filePath.replace(/^\.\.\//, "/");
    window.open(cleanPath, "_blank");
  };

  return (
    <section
      id="certificates"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#3b82f6]">Certificates</span> & Achievements
        </motion.h2>

        <motion.p
          className="text-center text-[#a0a0a0] mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Professional certifications and achievements earned through dedicated
          learning and skill development
        </motion.p>

        <div className="space-y-6">
          {portfolioData.certificates.map((cert, index) => (
            <motion.div
              key={cert.name}
              className="bg-[#1a1a1a] p-6 rounded-lg border border-[#2a2a2a] hover:border-[#3b82f6] transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <Award
                    className="text-[#3b82f6] flex-shrink-0 mt-1"
                    size={24}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#e5e5e5] mb-1 group-hover:text-[#3b82f6] transition-colors">
                      {cert.name}
                    </h3>
                    {cert.issuer && (
                      <p className="text-sm text-[#a0a0a0] mb-2">
                        Issued by: {cert.issuer}
                      </p>
                    )}
                    {cert.description && (
                      <p className="text-sm text-[#a0a0a0] mb-3">
                        {cert.description}
                      </p>
                    )}
                  </div>
                </div>

                {cert.filePath && (
                  <motion.button
                    onClick={() => handleViewCertificate(cert.filePath!)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white rounded-lg font-medium hover:shadow-lg hover:shadow-[#3b82f6]/50 transition-all duration-200 flex-shrink-0"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Eye size={16} />
                    View
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
