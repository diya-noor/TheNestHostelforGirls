"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, Shield, Users, Star } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppUrl, WHATSAPP_MESSAGE } from "@/lib/utils";

const words = ["Welcome", "to", "Nest", "Girls", "Hostel"];

const chips = [
  { icon: <Users size={14} />, label: "200+ Residents" },
  { icon: <Shield size={14} />, label: "100% Safe" },
  { icon: <Star size={14} />, label: "24/7 Security" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 bg-[#0d0800]">
        <div
          className="orb-1 absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(234,88,12,0.8) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="orb-2 absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(249,115,22,0.8) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        <div
          className="orb-3 absolute top-2/3 left-1/2 w-64 h-64 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(154,52,18,0.9) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-orange-300 mb-6 tracking-widest uppercase"
          style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.1rem" }}
        >
          Where Every Girl Finds Her Home
        </motion.p>

        {/* Headline — word by word */}
        <h1
          className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: "easeOut" }}
              className={`inline-block mr-3 ${
                (word === "Nest" || word === "Girls") ? "gradient-text" : ""
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          Islamabad&apos;s Most Trusted &amp; Comfortable Girls Residence
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="text-slate-400 text-base max-w-xl mx-auto mb-10"
        >
          Safe, secure, and affordable accommodation for students &amp; working
          women in PWD Colony, Islamabad. Meals, WiFi, and 24/7 security
          included.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Link
            href="/rooms"
            className="px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-[0_0_25px_rgba(234,88,12,0.5)] hover:shadow-[0_0_25px_rgba(234,88,12,0.7)] hover:-translate-y-0.5 text-base"
          >
            Explore Rooms
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 border border-orange-400/50 text-orange-300 hover:bg-orange-900/30 font-semibold rounded-xl transition-all duration-200 text-base"
          >
            Contact Us
          </Link>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1db954] text-white font-semibold rounded-xl transition-all duration-200 whatsapp-pulse text-base"
          >
            <FaWhatsapp size={20} /> WhatsApp
          </a>
        </motion.div>

        {/* Floating stat chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {chips.map((chip, i) => (
            <span
              key={i}
              className="flex items-center gap-2 px-4 py-2 glass-card rounded-full text-sm text-slate-300"
            >
              <span className="text-orange-400">{chip.icon}</span>
              {chip.label}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-500 uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="text-orange-400"
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
