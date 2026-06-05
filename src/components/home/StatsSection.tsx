"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 200, suffix: "+", label: "Happy Residents", description: "Girls who call Nest home" },
  { value: 4, suffix: "", label: "Room Types", description: "Options for every budget" },
  { value: 5, suffix: " yrs", label: "Of Trust", description: "Serving Islamabad since 2020" },
  { value: 24, suffix: "/7", label: "Security", description: "Round the clock protection" },
];

export default function StatsSection() {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0800] via-[#431407]/40 to-[#0d0800]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass-card rounded-2xl p-6 text-center group cursor-default"
            >
              <p className="text-4xl lg:text-5xl font-bold gradient-text mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-white font-semibold mb-1">{stat.label}</p>
              <p className="text-slate-400 text-xs">{stat.description}</p>
              <motion.div
                className="h-0.5 bg-gradient-to-r from-transparent via-orange-500 to-transparent mt-4 mx-auto w-0 group-hover:w-full transition-all duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
