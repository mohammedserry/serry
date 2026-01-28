"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Certificates", href: "#certificates" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-gradient-to-r from-[#0a0a0a]/90 via-[#0f0f23]/90 to-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#3b82f6]/30 shadow-2xl shadow-[#3b82f6]/20"
          : "bg-gradient-to-b from-black/50 to-transparent backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center h-16">
          <div className="flex-1 flex items-center justify-center gap-6">
            <motion.a
              href="#hero"
              className="relative text-2xl font-bold font-mono flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] text-white shadow-xl"
              whileHover={{ scale: 1.04, rotate: 360, transition: { duration: 0.25, ease: "easeOut" } }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              style={{ boxShadow: "0 8px 20px rgba(59,130,246,0.25)" }}
            >
              <span className="relative z-20 drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]">S</span>
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-xl bg-white/8 opacity-0"
                whileHover={{ opacity: 0.06 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              />
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="relative inline-flex items-center h-11 px-4 text-sm font-semibold text-[#e5e5e5] rounded-lg transition-all duration-200 group"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="absolute inset-0 rounded-lg bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                className="inline-flex items-center h-11 px-5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] shadow-md shadow-[#3b82f6]/25"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.96 }}
              >
                Get in Touch
              </motion.a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 md:hidden">
            <button
              className="text-[#e5e5e5]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-[#3b82f6]/30"
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="block py-3 px-4 mb-2 text-white font-semibold rounded-lg relative overflow-hidden group"
                onClick={() => setIsMobileMenuOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#1e293b] to-[#0f172a] opacity-80" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] opacity-0 group-active:opacity-100"
                  transition={{ duration: 0.2 }}
                />
                <span className="relative z-10">{item.label}</span>
              </motion.a>
            ))}

            <motion.a
              href="#contact"
              className="block mt-4 py-3 px-4 text-center bg-gradient-to-r from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] text-white rounded-lg font-bold shadow-lg shadow-[#3b82f6]/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
            </motion.a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
