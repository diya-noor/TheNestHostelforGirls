"use client";

import { motion } from "framer-motion";
import { Shield, MapPin, UtensilsCrossed, Zap, Wifi, Heart } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const reasons = [
  {
    icon: <Shield size={24} />,
    title: "Maximum Security",
    description:
      "24/7 CCTV surveillance, biometric entry, professional female guard, and strict no-male-visitor policy keep every resident safe.",
    color: "from-orange-600 to-orange-800",
  },
  {
    icon: <MapPin size={24} />,
    title: "Prime Location",
    description:
      "Located in peaceful PWD Colony, Islamabad — close to NUST, COMSATS, PIMS, and all major commercial areas. Easy commute guaranteed.",
    color: "from-blue-600 to-blue-800",
  },
  {
    icon: <UtensilsCrossed size={24} />,
    title: "Delicious Meals",
    description:
      "Fresh, home-cooked desi meals twice daily by our experienced cook. Nutritious, hygienic, and made with care — just like mom's kitchen.",
    color: "from-amber-600 to-amber-800",
  },
  {
    icon: <Zap size={24} />,
    title: "Zero Load Shedding",
    description:
      "Our industrial-grade UPS and generator system ensures uninterrupted power 24/7 — your studies and work are never disrupted.",
    color: "from-yellow-600 to-orange-700",
  },
  {
    icon: <Wifi size={24} />,
    title: "Blazing Fast WiFi",
    description:
      "100 Mbps dedicated fiber internet — perfect for online classes, remote work, video calls, and everything in between.",
    color: "from-sky-600 to-sky-800",
  },
  {
    icon: <Heart size={24} />,
    title: "Community Feel",
    description:
      "More than a hostel — we're a sisterhood. Monthly events, study groups, and a supportive community that feels like family.",
    color: "from-pink-600 to-rose-800",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: "radial-gradient(ellipse at center, rgba(234,88,12,0.4) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-14">
          <span className="text-orange-400 text-sm uppercase tracking-widest font-medium">
            Why Nest?
          </span>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Everything You Need,{" "}
            <span className="gradient-text">All in One Place</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We&apos;ve thought of everything so you can focus on what matters — your
            education, career, and wellbeing.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass-card rounded-2xl p-6 group hover:border-orange-500/60 transition-all"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reason.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                {reason.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{reason.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
