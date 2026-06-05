"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getWhatsAppUrl, WHATSAPP_MESSAGE } from "@/lib/utils";

export default function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated hue-rotating gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#431407] via-[#9a3412] to-[#ea580c] hue-animate opacity-80" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Floating decorative elements */}
      <div className="absolute top-8 left-12 w-20 h-20 rounded-full border border-orange-400/20 animate-float" />
      <div className="absolute bottom-8 right-16 w-12 h-12 rounded-full border border-orange-300/20 animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-6 w-6 h-6 rounded-full bg-orange-500/20 animate-float" style={{ animationDelay: "4s" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <ScrollReveal>
          <p
            className="text-orange-200/80 text-lg mb-4"
            style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.3rem" }}
          >
            Ready to find your place?
          </p>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ready to Find Your{" "}
            <span className="text-orange-200">Nest?</span>
          </h2>
          <p className="text-orange-100/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Join 200+ happy residents who chose safety, comfort, and community.
            Limited rooms available — reach out today and secure your spot!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#1db954] text-white font-bold rounded-xl transition-all duration-200 text-lg shadow-[0_0_30px_rgba(37,211,102,0.4)] hover:shadow-[0_0_50px_rgba(37,211,102,0.6)] whatsapp-pulse"
            >
              <FaWhatsapp size={24} /> Chat on WhatsApp
            </a>
            <Link
              href="/rooms"
              className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-bold rounded-xl transition-all duration-200 text-lg"
            >
              Explore Rooms <ArrowRight size={18} />
            </Link>
          </div>

          <p className="mt-8 text-orange-200/60 text-sm">
            📍 House 498, Street 39, Sector C, PWD Colony, Islamabad
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
