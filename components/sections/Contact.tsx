"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, MapPin, MessageCircle } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Get in <span className="text-[#3b82f6]">Touch</span>
        </motion.h2>

        <motion.p
          className="text-center text-[#a0a0a0] mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Let&apos;s discuss how I can help build scalable backend solutions for your next project
        </motion.p>

        <motion.div
          className="bg-[#1a1a1a] p-8 rounded-lg border border-[#2a2a2a]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="flex items-center gap-3 p-4 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] hover:border-[#3b82f6] transition-all group"
            >
              <Mail className="text-[#3b82f6] group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="text-sm text-[#a0a0a0]">Email</p>
                <p className="text-[#e5e5e5]">{portfolioData.personal.email}</p>
              </div>
            </a>

            <a
              href={`tel:${portfolioData.personal.phone}`}
              className="flex items-center gap-3 p-4 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] hover:border-[#3b82f6] transition-all group"
            >
              <Phone className="text-[#3b82f6] group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="text-sm text-[#a0a0a0]">Phone</p>
                <p className="text-[#e5e5e5]">{portfolioData.personal.phone}</p>
              </div>
            </a>

            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] hover:border-[#3b82f6] transition-all group"
            >
              <Linkedin className="text-[#3b82f6] group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="text-sm text-[#a0a0a0]">LinkedIn</p>
                <p className="text-[#e5e5e5]">Connect with me</p>
              </div>
            </a>

            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] hover:border-[#3b82f6] transition-all group"
            >
              <Github className="text-[#3b82f6] group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="text-sm text-[#a0a0a0]">GitHub</p>
                <p className="text-[#e5e5e5]">View my code</p>
              </div>
            </a>
          </div>

          <div className="flex items-center justify-center gap-2 text-[#a0a0a0] pt-6 border-t border-[#2a2a2a]">
            <MapPin size={18} />
            <p>{portfolioData.personal.location}</p>
          </div>
        </motion.div>

        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <a
            href={`https://wa.me/${portfolioData.personal.phone.replace(/\+/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#3b82f6] text-white rounded-lg hover:bg-[#2563eb] transition-colors font-semibold"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}

