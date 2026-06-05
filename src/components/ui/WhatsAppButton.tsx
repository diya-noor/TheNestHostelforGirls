"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppUrl, WHATSAPP_MESSAGE } from "@/lib/utils";

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="bg-[#431407] border border-orange-700/40 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg"
          >
            Chat on WhatsApp
          </motion.div>
        )}
      </AnimatePresence>
      <a
        href={getWhatsAppUrl(WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl whatsapp-pulse hover:scale-110 transition-transform"
      >
        <FaWhatsapp size={26} />
      </a>
    </div>
  );
}
