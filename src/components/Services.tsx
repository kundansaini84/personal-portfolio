"use client";

import { motion } from "framer-motion";
import { Laptop, Database, PenTool, LayoutTemplate, Briefcase, Zap } from "lucide-react";

const services = [
  { icon: <Laptop size={32} />, title: "Portfolio Website Development", desc: "Custom, premium, and animated personal portfolios that win clients." },
  { icon: <Briefcase size={32} />, title: "School & Hospital Websites", desc: "Professional business information systems with responsive design." },
  { icon: <LayoutTemplate size={32} />, title: "Landing Page Design", desc: "High-converting, SEO-optimized landing pages for startups." },
  { icon: <Database size={32} />, title: "GST Billing Software", desc: "Complex business logic and financial systems with printable invoices." },
  { icon: <Zap size={32} />, title: "AI Automation Systems", desc: "Smart workflows and AI integrations that save 10+ hours a week." },
  { icon: <PenTool size={32} />, title: "SaaS Product Development", desc: "End-to-end full stack development from idea to launch." }
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-blue-500">Services</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl group hover:-translate-y-2 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500"></div>
              
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 relative z-10">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 relative z-10">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed relative z-10">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
