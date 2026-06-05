"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import RoomCard from "@/components/rooms/RoomCard";
import RoomModal from "@/components/rooms/RoomModal";
import { rooms } from "@/data/rooms";
import { Room } from "@/types";

export default function FeaturedRooms() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-950/10 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal className="text-center mb-14">
          <span className="text-orange-400 text-sm uppercase tracking-widest font-medium">
            Accommodation Options
          </span>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Find Your Perfect{" "}
            <span className="gradient-text">Room</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            From private sanctuaries to budget-friendly shared spaces — every room
            is thoughtfully designed for comfort, safety, and productivity.
          </p>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          {rooms.map((room, i) => (
            <RoomCard
              key={room.id}
              room={room}
              index={i}
              onClick={setSelectedRoom}
            />
          ))}
        </div>

        {/* View all */}
        <ScrollReveal className="text-center">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 px-8 py-3 border border-orange-500/40 text-orange-300 hover:bg-orange-900/30 font-medium rounded-xl transition-all"
          >
            View All Rooms <ArrowRight size={16} />
          </Link>
        </ScrollReveal>
      </div>

      <RoomModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </section>
  );
}
