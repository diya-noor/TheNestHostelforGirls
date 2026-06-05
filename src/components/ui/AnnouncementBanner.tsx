"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function AnnouncementBanner() {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-orange-900 via-orange-800 to-orange-900 border-b border-orange-600/40 py-2 px-4"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-orange-100 text-center flex-1">
              🏠{" "}
              <strong>Now Accepting Applications for Summer 2025</strong> —
              Limited Rooms Available!{" "}
              <a href="/contact" className="underline hover:text-white transition-colors">
                Apply Now →
              </a>
            </p>
            <button
              onClick={() => setVisible(false)}
              className="text-orange-300 hover:text-white transition-colors shrink-0"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
