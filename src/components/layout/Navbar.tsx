"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0d0800]/90 backdrop-blur-xl border-b border-orange-800/40 shadow-[0_0_25px_rgba(234,88,12,0.15)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <Image
                src="/nest-hostel-logo.png"
                alt="Nest Girls Hostel"
                width={44}
                height={44}
                className="rounded-xl object-contain"
                priority
              />
              <span
                className="text-xl font-bold text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Nest <span className="text-orange-400">Girls</span>
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      active
                        ? "text-orange-300"
                        : "text-slate-300 hover:text-orange-300 hover:bg-orange-900/20"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-orange-600 to-orange-400 rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+923295787380"
                className="hidden sm:flex items-center gap-2 text-sm text-slate-300 hover:text-orange-300 transition-colors"
              >
                <Phone size={14} />
                <span>+92 329 578 7380</span>
              </a>
              <Link
                href="/contact"
                className="hidden lg:inline-flex items-center gap-2 px-5 py-2 bg-orange-600 hover:bg-orange-500 text-white text-sm font-medium rounded-xl transition-all duration-200 shadow-[0_0_25px_rgba(234,88,12,0.4)] hover:shadow-[0_0_25px_rgba(234,88,12,0.6)]"
              >
                Book Now
              </Link>
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 text-slate-300 hover:text-white transition-colors"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 h-full w-72 bg-[#0d0800] border-l border-orange-800/40 z-50 flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-orange-800/30">
                <div className="flex items-center gap-2">
                  <Image
                    src="/nest-hostel-logo.png"
                    alt="Nest Girls Hostel"
                    width={32}
                    height={32}
                    className="rounded-lg object-contain"
                  />
                  <span
                    className="text-lg font-bold text-white"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Nest Girls
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-slate-400 hover:text-white transition-colors"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 p-5 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        pathname === link.href
                          ? "bg-orange-800/40 text-orange-300 border border-orange-600/40"
                          : "text-slate-300 hover:bg-orange-900/20 hover:text-orange-300"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="p-5 border-t border-orange-800/30 space-y-3">
                <a
                  href="tel:+923295787380"
                  className="flex items-center gap-2 text-sm text-slate-400"
                >
                  <Phone size={14} /> +92 329 578 7380
                </a>
                <Link
                  href="/contact"
                  className="block text-center px-5 py-3 bg-orange-600 hover:bg-orange-500 text-white text-sm font-medium rounded-xl transition-all"
                >
                  Book Now
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
