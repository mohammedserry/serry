"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Code,
  Database,
  Shield,
  Zap,
  Layers,
  Server,
  Cpu,
  Globe,
  Lock,
  Box,
  Layout,
  FileCode,
  Terminal,
  Key,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

// Helper to map technologies to icons
const getTechIcon = (tech: string) => {
  const lower = tech.toLowerCase();

  if (lower.includes("node") || lower.includes("express") || lower.includes("nest")) return Server;
  if (lower.includes("php") || lower.includes("laravel")) return Globe;
  if (lower.includes("mongo") || lower.includes("sql") || lower.includes("redis")) return Database;
  if (lower.includes("jwt") || lower.includes("auth") || lower.includes("bcrypt") || lower.includes("security")) return Lock;
  if (lower.includes("react") || lower.includes("vue") || lower.includes("alpine") || lower.includes("tailwind")) return Layout;
  if (lower.includes("docker") || lower.includes("container")) return Box;
  if (lower.includes("typescript") || lower.includes("javascript")) return FileCode;
  if (lower.includes("git")) return Terminal;
  if (lower.includes("validator") || lower.includes("transformer")) return Key;

  return Code; // Default
};

export default function Projects() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const toggleProject = (projectId: string) => {
    const isExpanding = expandedProject !== projectId;
    setExpandedProject(isExpanding ? projectId : null);

    // Scroll to the project header on both expand and collapse to maintain context
    setTimeout(() => {
      const element = document.getElementById(`project-${projectId}`);
      if (element) {
        const yOffset = -80; // Offset for sticky header/navbar
        const y =
          element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 100); // Increased delay slightly to allow state update to process
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Backend <span className="text-[#3b82f6]">Projects</span>
        </motion.h2>

        <motion.p
          className="text-center text-[#a0a0a0] mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Showcasing backend architecture, data modeling, and system design
          decisions.
        </motion.p>

        <div className="space-y-6">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              id={`project-${project.id}`}
              className="bg-[#1a1a1a] rounded-lg border border-[#2a2a2a]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Project Header */}
              <div
                className="p-6 cursor-pointer flex items-center justify-between hover:bg-[#1f1f1f] transition-colors sticky top-16 z-20 bg-[#1a1a1a] rounded-t-lg"
                onClick={() => toggleProject(project.id)}
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-[#e5e5e5] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-[#a0a0a0]">
                    {project.overview.businessProblem}
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: expandedProject === project.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-[#3b82f6]" size={24} />
                </motion.div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedProject === project.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0, transition: { duration: 0.05 } }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 space-y-8 border-t border-[#2a2a2a]">
                      {/* Project Overview */}
                      <div>
                        <h4 className="text-xl font-semibold text-[#3b82f6] mb-3 flex items-center gap-2">
                          <Layers size={20} />
                          Project Overview
                        </h4>
                        <div className="space-y-2 text-[#a0a0a0]">
                          <p>
                            <strong className="text-[#e5e5e5]">
                              Business Problem:
                            </strong>{" "}
                            {project.overview.businessProblem}
                          </p>
                          <p>
                            <strong className="text-[#e5e5e5]">
                              Backend Complexity:
                            </strong>{" "}
                            {project.overview.backendComplexity}
                          </p>
                        </div>
                      </div>

                      {/* System Architecture */}
                      <div>
                        <h4 className="text-xl font-semibold text-[#3b82f6] mb-3 flex items-center gap-2">
                          <Code size={20} />
                          System Architecture
                        </h4>
                        <div className="bg-[#0a0a0a] p-4 rounded-lg border border-[#2a2a2a]">
                          <p className="text-[#a0a0a0] mb-2">
                            <strong className="text-[#e5e5e5]">Type:</strong>{" "}
                            {project.architecture.type}
                          </p>
                          <p className="text-[#a0a0a0] mb-3">
                            <strong className="text-[#e5e5e5]">
                              Reasoning:
                            </strong>{" "}
                            {project.architecture.reasoning}
                          </p>
                          <div>
                            <strong className="text-[#e5e5e5]">
                              Components:
                            </strong>
                            <ul className="list-disc list-inside mt-2 space-y-1 text-[#a0a0a0]">
                              {project.architecture.components.map(
                                (component, idx) => (
                                  <li key={idx}>{component}</li>
                                )
                              )}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Data Modeling */}
                      <div>
                        <h4 className="text-xl font-semibold text-[#3b82f6] mb-3 flex items-center gap-2">
                          <Database size={20} />
                          Data Modeling
                        </h4>
                        <div className="bg-[#0a0a0a] p-4 rounded-lg border border-[#2a2a2a] space-y-3">
                          <div>
                            <strong className="text-[#e5e5e5]">
                              Core Entities:
                            </strong>
                            <ul className="list-disc list-inside mt-2 space-y-1 text-[#a0a0a0]">
                              {project.dataModeling.coreEntities.map(
                                (entity, idx) => (
                                  <li key={idx}>{entity}</li>
                                )
                              )}
                            </ul>
                          </div>
                          <div>
                            <strong className="text-[#e5e5e5]">
                              Relationships:
                            </strong>
                            <ul className="list-disc list-inside mt-2 space-y-1 text-[#a0a0a0]">
                              {project.dataModeling.relationships.map(
                                (rel, idx) => (
                                  <li key={idx}>{rel}</li>
                                )
                              )}
                            </ul>
                          </div>
                          <div>
                            <strong className="text-[#e5e5e5]">
                              Indexing Strategy:
                            </strong>
                            <ul className="list-disc list-inside mt-2 space-y-1 text-[#a0a0a0]">
                              {project.dataModeling.indexing.map(
                                (index, idx) => (
                                  <li key={idx}>{index}</li>
                                )
                              )}
                            </ul>
                          </div>
                          <p className="text-[#a0a0a0]">
                            <strong className="text-[#e5e5e5]">
                              Transactions:
                            </strong>{" "}
                            {project.dataModeling.transactions}
                          </p>
                        </div>
                      </div>

                      {/* API Design */}
                      <div>
                        <h4 className="text-xl font-semibold text-[#3b82f6] mb-3 flex items-center gap-2">
                          <Code size={20} />
                          API Design
                        </h4>
                        <div className="bg-[#0a0a0a] p-4 rounded-lg border border-[#2a2a2a] space-y-3">
                          <p className="text-[#a0a0a0]">
                            <strong className="text-[#e5e5e5]">Type:</strong>{" "}
                            {project.apiDesign.type}
                          </p>
                          <p className="text-[#a0a0a0]">
                            <strong className="text-[#e5e5e5]">
                              Authentication:
                            </strong>{" "}
                            {project.apiDesign.authentication}
                          </p>
                          <p className="text-[#a0a0a0]">
                            <strong className="text-[#e5e5e5]">
                              Authorization:
                            </strong>{" "}
                            {project.apiDesign.authorization}
                          </p>
                          <div>
                            <strong className="text-[#e5e5e5]">
                              Example Endpoints:
                            </strong>
                            <ul className="list-disc list-inside mt-2 space-y-1 text-[#a0a0a0] font-mono text-sm">
                              {project.apiDesign.endpoints.map(
                                (endpoint, idx) => (
                                  <li key={idx}>{endpoint}</li>
                                )
                              )}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Performance & Scalability */}
                      <div>
                        <h4 className="text-xl font-semibold text-[#3b82f6] mb-3 flex items-center gap-2">
                          <Zap size={20} />
                          Performance & Scalability
                        </h4>
                        <div className="bg-[#0a0a0a] p-4 rounded-lg border border-[#2a2a2a] space-y-2 text-[#a0a0a0]">
                          <p>
                            <strong className="text-[#e5e5e5]">
                              Caching Strategy:
                            </strong>{" "}
                            {project.performance.caching}
                          </p>
                          <p>
                            <strong className="text-[#e5e5e5]">
                              Background Jobs:
                            </strong>{" "}
                            {project.performance.backgroundJobs}
                          </p>
                          <p>
                            <strong className="text-[#e5e5e5]">
                              Load Handling:
                            </strong>{" "}
                            {project.performance.loadHandling}
                          </p>
                        </div>
                      </div>

                      {/* Security */}
                      <div>
                        <h4 className="text-xl font-semibold text-[#3b82f6] mb-3 flex items-center gap-2">
                          <Shield size={20} />
                          Security
                        </h4>
                        <div className="bg-[#0a0a0a] p-4 rounded-lg border border-[#2a2a2a] space-y-2 text-[#a0a0a0]">
                          <p>
                            <strong className="text-[#e5e5e5]">
                              Auth Flow:
                            </strong>{" "}
                            {project.security.authFlow}
                          </p>
                          <p>
                            <strong className="text-[#e5e5e5]">
                              Validation:
                            </strong>{" "}
                            {project.security.validation}
                          </p>
                          <p>
                            <strong className="text-[#e5e5e5]">
                              Rate Limiting:
                            </strong>{" "}
                            {project.security.rateLimiting}
                          </p>
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div>
                        <h4 className="text-xl font-semibold text-[#3b82f6] mb-3">
                          Tech Stack
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => {
                            const Icon = getTechIcon(tech);
                            return (
                              <span
                                key={tech}
                                className="group flex items-center gap-1.5 px-3 py-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded-md text-[#a0a0a0] text-sm hover:border-[#3b82f6]/50 hover:bg-[#3b82f6]/5 transition-all cursor-default"
                              >
                                <Icon
                                  size={14}
                                  className="text-[#525252] group-hover:text-[#3b82f6] transition-colors"
                                />
                                <span className="group-hover:text-[#e5e5e5] transition-colors">
                                  {tech}
                                </span>
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Impact */}
                      <div>
                        <h4 className="text-xl font-semibold text-[#3b82f6] mb-3">
                          Impact
                        </h4>
                        <p className="text-[#a0a0a0]">{project.impact}</p>
                      </div>

                      {/* GitHub Link */}
                      {project.github && (
                        <div>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#3b82f6] text-white rounded-lg hover:bg-[#2563eb] transition-colors"
                          >
                            <ExternalLink size={18} />
                            View on GitHub
                          </a>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
