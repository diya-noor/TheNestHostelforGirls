"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check, X as XIcon } from "lucide-react";
import Badge from "@/components/ui/Badge";
import { Room } from "@/types";

interface RoomCardProps {
  room: Room;
  onClick?: (room: Room) => void;
  index?: number;
}

export default function RoomCard({ room, onClick, index = 0 }: RoomCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -10 }}
      onClick={() => onClick?.(room)}
      className="glass-card rounded-2xl overflow-hidden cursor-pointer group"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={room.image}
          alt={room.type}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0800]/80 to-transparent" />
        {/* Badge */}
        <div className="absolute top-3 left-3">
          <Badge label={room.badge} color={room.badgeColor} />
        </div>
        {/* Available indicator */}
        <div className="absolute top-3 right-3">
          {room.available ? (
            <span className="flex items-center gap-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available
            </span>
          ) : (
            <span className="flex items-center gap-1 bg-red-500/20 border border-red-500/40 text-red-300 text-xs px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              Fully Booked
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3
              className="text-white font-bold text-lg"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {room.emoji} {room.type}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-orange-300 font-bold text-xl">
              PKR {room.price.toLocaleString()}
            </p>
            <p className="text-slate-500 text-xs">{room.priceUnit}</p>
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {room.description}
        </p>

        {/* Features */}
        <ul className="space-y-1.5 mb-5">
          {room.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-center gap-2 text-slate-300 text-sm">
              <Check size={14} className="text-orange-400 shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <button
          className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-[0_0_25px_rgba(234,88,12,0.3)] hover:shadow-[0_0_25px_rgba(234,88,12,0.5)]"
          disabled={!room.available}
        >
          {room.available ? "View Details & Book" : "Join Waitlist"}
        </button>
      </div>
    </motion.div>
  );
}
