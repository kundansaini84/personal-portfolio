"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

const roles = [
  "AI Generalist",
  "Full Stack Developer",
  "AI Automation Builder",
  "Firebase Developer",
  "SaaS Creator"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 w-fit">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm text-gray-300">Available for Freelance</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Hi, I'm <br />
            <span className="text-gradient">Kundan Saini</span>
          </h1>

          <div className="h-10 text-2xl md:text-3xl font-medium text-gray-400">
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="inline-block text-white"
            >
              {roles[roleIndex]}
            </motion.span>
          </div>

          <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
            I build modern AI-powered websites, automation systems, SaaS products, and scalable digital experiences.
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              View Projects <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full glass border border-white/20 hover:bg-white/10 text-white font-medium transition-all"
            >
              Contact Me
            </a>
            <a
              href="/KundanSaini_Portfolio.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full glass border border-white/20 hover:bg-white/10 text-white font-medium flex items-center gap-2 transition-all"
            >
              <Download size={18} /> Resume
            </a>
          </div>
        </motion.div>

        {/* Visual Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-[100px]"></div>
          
          <div className="glass-card w-full max-w-md aspect-square rounded-full flex items-center justify-center relative animate-tilt">
            <div className="absolute inset-2 rounded-full border border-white/10 border-dashed animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-white/5">
              <Image 
                src="/profile.png" 
                alt="Kundan Saini" 
                fill
                className="object-cover"
                priority
              />
            </div>            
            {/* Floating tech nodes */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 right-10 w-16 h-16 glass rounded-2xl flex items-center justify-center shadow-lg"
            >
              <div className="w-8 h-8 rounded-full bg-blue-500/50 blur-md absolute"></div>
              <span className="font-bold text-white relative z-10">AI</span>
            </motion.div>

            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-20 left-4 w-16 h-16 glass rounded-2xl flex items-center justify-center shadow-lg"
            >
              <span className="font-bold text-white relative z-10">Next</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
