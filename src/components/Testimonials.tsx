"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Verma",
    role: "Startup Founder",
    text: "Kundan delivered an amazing modern website with professional design and fast performance. His understanding of UI/UX and AI tools really set the project apart.",
    initial: "R"
  },
  {
    name: "Priya Sharma",
    role: "School Administrator",
    text: "The institutional website he built for us is highly responsive and perfectly optimized for SEO. It has streamlined our contact management system completely.",
    initial: "P"
  },
  {
    name: "Amit Patel",
    role: "Business Owner",
    text: "The GST Billing software developed by Kundan transformed our daily operations. It's fast, reliable, and the invoice generation is flawless.",
    initial: "A"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[100px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Client <span className="text-blue-500">Testimonials</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl relative"
            >
              <Quote size={40} className="text-blue-500/20 absolute top-6 right-6" />
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                  {item.initial}
                </div>
                <div>
                  <h4 className="text-white font-bold">{item.name}</h4>
                  <p className="text-gray-400 text-xs">{item.role}</p>
                </div>
              </div>
              <p className="text-gray-300 italic text-sm leading-relaxed">"{item.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
