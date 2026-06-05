"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, X, ChevronLeft, ChevronRight as ChevronRightIcon } from "lucide-react";
import { galleryImages } from "@/data/gallery";

type Category = "all" | "rooms" | "common" | "exterior";

const categories: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Rooms", value: "rooms" },
  { label: "Common Areas", value: "common" },
  { label: "Exterior", value: "exterior" },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<Category>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = galleryImages.filter(
    (img) => filter === "all" || img.category === filter
  );

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImg = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const nextImg = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));

  return (
    <div className="min-h-screen bg-[#0d0800] pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] opacity-15 rounded-full"
          style={{
            background: "radial-gradient(ellipse, rgba(234,88,12,0.8) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-orange-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-orange-300">Gallery</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl lg:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Life at Nest —{" "}
            <span className="gradient-text">A Glimpse Inside</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            See the rooms, common spaces, study lounges, kitchen, and more.
            Nest Girls Hostel is more than a place to stay — it&apos;s a home.
          </motion.p>
        </div>
      </section>

      {/* Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((c) => (
            <button
              key={c.value}
              onClick={() => setFilter(c.value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === c.value
                  ? "bg-orange-600 text-white shadow-[0_0_25px_rgba(234,88,12,0.4)]"
                  : "glass-card text-slate-300 hover:text-orange-300"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="masonry-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="masonry-item cursor-pointer group relative overflow-hidden rounded-xl border border-orange-800/20 hover:border-orange-600/50 transition-all"
                onClick={() => openLightbox(i)}
                style={{ aspectRatio: img.span === "tall" ? "3/4" : "4/3" }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0800]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-xs font-medium bg-black/40 backdrop-blur-sm rounded-lg px-3 py-1.5">
                    {img.alt}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Room Videos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-white mb-8 text-center"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Room <span className="gradient-text">Videos</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { src: "/2-seater-room.mp4", label: "Double Seater Room" },
            { src: "/e-seater-room.mp4", label: "Executive Room Tour" },
            { src: "/4-seater-room.mp4", label: "Quad Seater Room" },
          ].map((v) => (
            <div key={v.src} className="glass-card rounded-2xl overflow-hidden">
              <video
                src={v.src}
                controls
                muted
                playsInline
                className="w-full h-56 object-cover"
              />
              <p className="text-center text-slate-300 text-sm py-3 font-medium">
                {v.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 backdrop-blur-sm"
              onClick={closeLightbox}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-4 sm:inset-10 z-50 flex flex-col items-center justify-center"
            >
              <div className="relative w-full max-w-4xl h-full max-h-[80vh] rounded-2xl overflow-hidden">
                <Image
                  src={filtered[lightboxIndex].src}
                  alt={filtered[lightboxIndex].alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <p className="mt-4 text-white text-sm">
                {filtered[lightboxIndex].alt}
              </p>
              <p className="text-slate-500 text-xs mt-1">
                {lightboxIndex + 1} / {filtered.length}
              </p>

              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              {/* Prev */}
              <button
                onClick={(e) => { e.stopPropagation(); prevImg(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all"
                aria-label="Previous"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Next */}
              <button
                onClick={(e) => { e.stopPropagation(); nextImg(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all"
                aria-label="Next"
              >
                <ChevronRightIcon size={22} />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
