"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    year: "Phase 1",
    title: "Started Web Development Journey",
    description: "Began learning the fundamentals of web design, HTML, CSS, and basic JavaScript. Built initial landing pages.",
    active: true
  },
  {
    year: "Phase 2",
    title: "Learned React & Firebase",
    description: "Mastered frontend state management and backend integration. Built full-stack applications with real-time databases.",
    active: true
  },
  {
    year: "Phase 3",
    title: "Started Building SaaS Products",
    description: "Developed complex business systems like GST Billing and Library Management (LibNexus).",
    active: true
  },
  {
    year: "Phase 4",
    title: "Exploring AI Automation",
    description: "Integrating ChatGPT APIs and building smart workflows to solve real-world productivity challenges.",
    active: true
  },
  {
    year: "Current",
    title: "Becoming AI Generalist",
    description: "Mastering Vibe Coding, prompt engineering, and combining AI with full-stack development to build next-gen startups.",
    active: true
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-blue-500">Journey</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2"></div>
          
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[15px] md:left-1/2 w-8 h-8 rounded-full bg-[#050505] border-4 border-blue-500 -translate-x-1/2 flex items-center justify-center z-10">
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></div>
                </div>

                {/* Content */}
                <div className="ml-12 md:ml-0 md:w-1/2 glass-card p-6 rounded-2xl relative group hover:border-blue-500/50 transition-all">
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold mb-3 border border-blue-500/20">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
                
                {/* Empty Space for Grid Alignment */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
