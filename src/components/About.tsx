"use client";

import { motion } from "framer-motion";
import { Code, Server, Bot, Zap, Database, Layout } from "lucide-react";

const highlights = [
  { icon: <Bot size={24} />, title: "AI Development", desc: "Building smart, automated solutions using modern AI tools and APIs." },
  { icon: <Database size={24} />, title: "Firebase & Backend", desc: "Creating scalable cloud databases and secure authentication systems." },
  { icon: <Code size={24} />, title: "Modern Web Apps", desc: "Developing fast, responsive, and SEO-optimized React/Next.js applications." },
  { icon: <Zap size={24} />, title: "Automation Systems", desc: "Streamlining workflows to save time and boost productivity." },
  { icon: <Server size={24} />, title: "SaaS Development", desc: "Building end-to-end software products ready for the market." },
  { icon: <Layout size={24} />, title: "UI/UX Design", desc: "Crafting beautiful, premium, and user-friendly interfaces." },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-blue-500">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-all"></div>
            <h3 className="text-2xl font-bold mb-4">Who I am</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              I am a passionate BCA final year student (2026) focused on AI, web development, automation, Firebase, and SaaS products. I love building real-world digital solutions using modern technologies and AI tools. My goal is to become a successful AI Generalist and tech entrepreneur.
            </p>
            <div className="mt-8 flex gap-4">
              <div className="glass px-4 py-3 rounded-xl border border-white/10 text-center">
                <span className="block text-2xl font-bold text-blue-400">2026</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">BCA Graduation</span>
              </div>
              <div className="glass px-4 py-3 rounded-xl border border-white/10 text-center">
                <span className="block text-2xl font-bold text-purple-400">10+</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">Projects</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover:bg-white/5 transition-all border border-white/5 hover:border-blue-500/30 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold mb-2 text-white">{item.title}</h4>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
