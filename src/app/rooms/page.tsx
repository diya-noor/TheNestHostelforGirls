"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import RoomCard from "@/components/rooms/RoomCard";
import RoomModal from "@/components/rooms/RoomModal";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { rooms } from "@/data/rooms";
import { Room } from "@/types";

type Filter = "all" | "available" | "single" | "shared";

const filters: { label: string; value: Filter }[] = [
  { label: "All Rooms", value: "all" },
  { label: "Available Now", value: "available" },
  { label: "Private (Single)", value: "single" },
  { label: "Shared Rooms", value: "shared" },
];

export default function RoomsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const filtered = rooms.filter((r) => {
    if (filter === "available") return r.available;
    if (filter === "single") return r.id === 1;
    if (filter === "shared") return r.id !== 1;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#0d0800] pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#431407]/60 to-transparent" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-20 rounded-full"
          style={{
            background: "radial-gradient(ellipse, rgba(234,88,12,0.8) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-orange-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-orange-300">Rooms</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl lg:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our <span className="gradient-text">Rooms</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Choose from four carefully designed room types — from private suites
            to economical shared spaces. Every room is clean, secure, and
            equipped with everything you need.
          </motion.p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
        <div className="flex flex-wrap gap-3 justify-center">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === f.value
                  ? "bg-orange-600 text-white shadow-[0_0_25px_rgba(234,88,12,0.4)]"
                  : "glass-card text-slate-300 hover:text-orange-300"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            No rooms match this filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filtered.map((room, i) => (
              <RoomCard
                key={room.id}
                room={room}
                index={i}
                onClick={setSelectedRoom}
              />
            ))}
          </div>
        )}
      </section>

      {/* Pricing note */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <ScrollReveal>
          <div className="glass-card rounded-2xl p-8 text-center">
            <h3
              className="text-2xl font-bold text-white mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              All Prices Include
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              {["Home-Cooked Meals", "100 Mbps WiFi", "Daily Housekeeping", "24/7 Security"].map(
                (item) => (
                  <div
                    key={item}
                    className="bg-orange-900/20 border border-orange-700/30 rounded-xl p-3 text-sm text-orange-200"
                  >
                    ✅ {item}
                  </div>
                )
              )}
            </div>
          </div>
        </ScrollReveal>
      </section>

      <RoomModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </div>
  );
}
