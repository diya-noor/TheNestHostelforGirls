"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronRight, ChevronDown, Check, X as XIcon } from "lucide-react";
import * as LucideIcons from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { amenities, faqs } from "@/data/amenities";

function AmenityIcon({ name }: { name: string }) {
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[name];
  if (!Icon) return <span className="text-orange-400">✦</span>;
  return <Icon size={22} className="text-orange-400" />;
}

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="glass-card rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left gap-4"
      >
        <span className="text-white font-medium text-sm sm:text-base">{question}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-orange-400 shrink-0"
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-5 pb-5 text-slate-400 text-sm leading-relaxed border-t border-orange-800/30 pt-4">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const comparisonRows = [
  { feature: "Private Room", single: true, shared: false },
  { feature: "Personal Wardrobe", single: true, shared: false },
  { feature: "Shared Wardrobe / Lockers", single: false, shared: true },
  { feature: "Attached Washroom Option", single: true, shared: false },
  { feature: "Shared Washroom", single: false, shared: true },
  { feature: "AC & Heater", single: true, shared: "Partial" },
  { feature: "Study Desk & Chair", single: true, shared: true },
  { feature: "Home-Cooked Meals", single: true, shared: true },
  { feature: "High-Speed WiFi", single: true, shared: true },
  { feature: "Daily Housekeeping", single: true, shared: true },
  { feature: "24/7 Security", single: true, shared: true },
  { feature: "Laundry Service", single: true, shared: true },
];

export default function AmenitiesPage() {
  return (
    <div className="min-h-screen bg-[#0d0800] pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-15 rounded-full"
          style={{
            background: "radial-gradient(ellipse, rgba(234,88,12,0.8) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-orange-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-orange-300">Amenities</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl lg:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Everything You Need,{" "}
            <span className="gradient-text">All in One Place</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            From blazing WiFi to home-cooked meals, from 24/7 security to a
            peaceful study lounge — Nest Girls Hostel has everything to make your
            stay comfortable and productive.
          </motion.p>
        </div>
      </section>

      {/* Amenities grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {amenities.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, x: -10 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="glass-card rounded-2xl p-5 group hover:border-orange-500/60 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-orange-900/50 border border-orange-700/30 flex items-center justify-center mb-4 group-hover:bg-orange-800/50 transition-colors">
                <AmenityIcon name={a.icon} />
              </div>
              <h3 className="text-white font-semibold text-sm mb-1.5">{a.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{a.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Comparison table */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        <ScrollReveal className="text-center mb-10">
          <h2
            className="text-3xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Room Comparison
          </h2>
          <p className="text-slate-400 mt-2 text-sm">
            Single Seater vs Shared Rooms — see what&apos;s included at a glance.
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="grid grid-cols-3 bg-orange-900/40 p-4 text-sm font-semibold text-white">
              <div>Feature</div>
              <div className="text-center">Single Seater</div>
              <div className="text-center">Shared Rooms</div>
            </div>
            {comparisonRows.map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-3 p-4 text-sm border-t border-orange-800/20 ${
                  i % 2 === 0 ? "bg-white/[0.02]" : ""
                }`}
              >
                <div className="text-slate-300">{row.feature}</div>
                <div className="text-center">
                  {row.single === true ? (
                    <Check size={16} className="text-emerald-400 mx-auto" />
                  ) : row.single === false ? (
                    <XIcon size={16} className="text-red-400 mx-auto" />
                  ) : (
                    <span className="text-amber-400 text-xs">{row.single}</span>
                  )}
                </div>
                <div className="text-center">
                  {row.shared === true ? (
                    <Check size={16} className="text-emerald-400 mx-auto" />
                  ) : row.shared === false ? (
                    <XIcon size={16} className="text-red-400 mx-auto" />
                  ) : (
                    <span className="text-amber-400 text-xs">{row.shared}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-24">
        <ScrollReveal className="text-center mb-10">
          <h2
            className="text-3xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm">
            Everything you wanted to know about life at Nest Girls Hostel.
          </p>
        </ScrollReveal>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
