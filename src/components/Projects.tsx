"use client";

import { motion } from "framer-motion";
import { ExternalLink, Folder } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "LibNexus",
    description: "AI-powered digital platform for managing and scaling modern library systems. Includes a responsive dashboard, cloud database, and intelligent features.",
    features: ["Firebase backend", "Authentication", "AI integration", "Responsive dashboard", "Cloud database"],
    tech: ["React", "Firebase", "Tailwind CSS"],
    github: "#",
    link: "https://lib-nexus-1.vercel.app/"
  },
  {
    title: "GST Billing Website",
    description: "Modern GST invoice and billing system for Indian businesses. Simplifies tax calculation and provides professional invoice generation and printing.",
    features: ["Auto GST calculation", "Invoice generation", "Print support", "Product management", "Professional UI"],
    tech: ["React", "JavaScript", "Firebase"],
    link: "https://swift-bill-five.vercel.app/"
  },
  {
    title: "School & Hospital Information Systems",
    description: "Professional, SEO-optimized websites for institutions providing clear business information and robust contact management.",
    features: ["Responsive UI", "Contact forms", "SEO optimized", "Information management", "Modern design"],
    tech: ["Next.js", "Tailwind CSS", "React"],
  },
  {
    title: "AI Automation Systems",
    description: "Automation tools leveraging AI APIs to handle workflows, smart responses, and increase productivity for businesses.",
    features: ["AI workflow automation", "Smart responses", "API integrations", "Productivity tools"],
    tech: ["Node.js", "OpenAI API", "React"],
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-blue-500">Projects</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all"></div>
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <Folder size={24} />
                </div>
                <div className="flex gap-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                      <FaGithub size={20} />
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors relative z-10">{project.title}</h3>
              <p className="text-gray-400 mb-6 line-clamp-3 relative z-10">{project.description}</p>
              
              <div className="mb-6 relative z-10">
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Features:</h4>
                <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
                  {project.features.slice(0, 3).map(feature => (
                    <li key={feature}>{feature}</li>
                  ))}
                  {project.features.length > 3 && <li>And more...</li>}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                {project.tech.map(tech => (
                  <span key={tech} className="text-xs font-medium px-3 py-1 rounded-full glass text-blue-300 border border-blue-500/20">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
