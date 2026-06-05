"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Check, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Badge from "@/components/ui/Badge";
import { Room } from "@/types";
import { getWhatsAppUrl } from "@/lib/utils";

interface RoomModalProps {
  room: Room | null;
  onClose: () => void;
}

export default function RoomModal({ room, onClose }: RoomModalProps) {
  if (!room) return null;

  const waMsg = `Assalam o Alaikum! I'm interested in booking the ${room.type} (PKR ${room.price.toLocaleString()}${room.priceUnit}) at Nest Girls Hostel. Please share details.`;

  return (
    <AnimatePresence>
      {room && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 sm:inset-8 lg:inset-16 bg-[#0d0800] border border-orange-700/40 rounded-2xl z-50 overflow-y-auto shadow-[0_0_25px_rgba(234,88,12,0.4)]"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-orange-900/50 text-slate-300 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="grid lg:grid-cols-2 min-h-full">
              {/* Image side */}
              <div className="relative h-64 lg:h-full">
                <Image
                  src={room.image}
                  alt={room.type}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0d0800]/50 lg:block hidden" />
                <div className="absolute bottom-4 left-4">
                  <Badge label={room.badge} color={room.badgeColor} />
                </div>
              </div>

              {/* Content side */}
              <div className="p-6 lg:p-10 flex flex-col gap-6">
                <div>
                  <h2
                    className="text-3xl font-bold text-white mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {room.emoji} {room.type}
                  </h2>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-orange-400">
                      PKR {room.price.toLocaleString()}
                    </span>
                    <span className="text-slate-400 text-sm">{room.priceUnit}</span>
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed">{room.description}</p>

                {/* Features */}
                <div>
                  <h3 className="text-white font-semibold mb-3">What&apos;s Included</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {room.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-slate-300 text-sm">
                        <div className="w-5 h-5 rounded-full bg-orange-800/50 flex items-center justify-center shrink-0">
                          <Check size={11} className="text-orange-400" />
                        </div>
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing breakdown */}
                <div className="glass-card rounded-xl p-4 space-y-2">
                  <h3 className="text-white font-semibold text-sm mb-3">Pricing Breakdown</h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Room Rent</span>
                    <span className="text-white font-medium">PKR {room.price.toLocaleString()}{room.priceUnit}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Meals (Breakfast + Dinner)</span>
                    <span className="text-emerald-400">Included</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">WiFi (100 Mbps)</span>
                    <span className="text-emerald-400">Included</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Security Deposit (refundable)</span>
                    <span className="text-white">PKR {(room.price * 2).toLocaleString()}</span>
                  </div>
                  <div className="section-divider" />
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="text-white">Total First Month</span>
                    <span className="text-orange-300">PKR {(room.price * 3).toLocaleString()}</span>
                  </div>
                </div>

                {/* Status */}
                {!room.available && (
                  <div className="flex items-center gap-2 p-3 bg-red-900/20 border border-red-700/30 rounded-xl text-red-300 text-sm">
                    <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                    This room is currently fully booked. Join the waitlist via WhatsApp.
                  </div>
                )}

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                  <a
                    href={getWhatsAppUrl(waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366] hover:bg-[#1db954] text-white font-semibold rounded-xl transition-all"
                  >
                    <FaWhatsapp size={18} />
                    {room.available ? "Book via WhatsApp" : "Join Waitlist"}
                  </a>
                  <a
                    href="tel:+923295787380"
                    className="flex-1 flex items-center justify-center gap-2 py-3 border border-orange-500/40 text-orange-300 hover:bg-orange-900/30 font-semibold rounded-xl transition-all"
                  >
                    <Phone size={16} /> Call Us
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
