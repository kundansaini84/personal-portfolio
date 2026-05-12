"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML/CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "React", level: 85 },
      { name: "Next.js", level: 80 },
      { name: "Tailwind CSS", level: 90 },
    ]
  },
  {
    category: "Backend & Database",
    items: [
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 75 },
      { name: "Firebase", level: 85 },
      { name: "Firestore", level: 85 },
      { name: "REST APIs", level: 80 },
    ]
  },
  {
    category: "AI & Tools",
    items: [
      { name: "ChatGPT APIs", level: 85 },
      { name: "AI Automation", level: 80 },
      { name: "Prompt Engineering", level: 90 },
      { name: "Vibe Coding", level: 85 },
      { name: "Razorpay Integration", level: 75 },
      { name: "Git & GitHub", level: 80 },
    ]
  },
  {
    category: "Other Skills",
    items: [
      { name: "Responsive Design", level: 95 },
      { name: "SEO Optimization", level: 85 },
      { name: "UI/UX", level: 80 },
      { name: "SaaS Systems", level: 80 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical <span className="text-blue-500">Skills</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skillGroup, groupIndex) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="glass-card p-8 rounded-3xl"
            >
              <h3 className="text-xl font-bold mb-6 text-blue-400">{skillGroup.category}</h3>
              <div className="space-y-6">
                {skillGroup.items.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full relative"
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
