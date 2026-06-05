"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-[#0d0800] z-[100] flex flex-col items-center justify-center"
        >
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="40"
              cy="40"
              r="34"
              stroke="rgba(249,115,22,0.2)"
              strokeWidth="2"
            />
            <motion.circle
              cx="40"
              cy="40"
              r="34"
              stroke="#f97316"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="213"
              initial={{ strokeDashoffset: 213 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
            <text
              x="40"
              y="46"
              textAnchor="middle"
              fontSize="28"
              dominantBaseline="middle"
            >
              🪺
            </text>
          </svg>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-5 text-lg font-semibold text-orange-300"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Nest Girls Hostel
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.4 }}
            className="mt-1 text-slate-500 text-sm"
          >
            Your Home Away From Home
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
