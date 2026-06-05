"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import { getWhatsAppUrl, WHATSAPP_MESSAGE } from "@/lib/utils";
import { rooms } from "@/data/rooms";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0720] border-t border-orange-800/30 mt-0">
      {/* Wave SVG top */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 text-[#0a0720]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
            fill="rgba(249,115,22,0.08)"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 — Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/nest-hostel-logo.png"
                alt="Nest Girls Hostel"
                width={48}
                height={48}
                className="rounded-xl object-contain"
              />
              <span
                className="text-xl font-bold text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Nest <span className="text-orange-400">Girls</span> Hostel
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Islamabad&apos;s most trusted girls residence — safe, comfortable,
              and affordable. Your home away from home in PWD Colony.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/nestgirlshostel"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-orange-900/30 border border-orange-700/30 text-orange-400 hover:bg-orange-800/40 hover:text-orange-300 transition-all"
                aria-label="Instagram"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href="https://facebook.com/nestgirlshostel"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-orange-900/30 border border-orange-700/30 text-orange-400 hover:bg-orange-800/40 hover:text-orange-300 transition-all"
                aria-label="Facebook"
              >
                <FaFacebookF size={16} />
              </a>
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-green-900/30 border border-green-700/30 text-green-400 hover:bg-green-800/40 hover:text-green-300 transition-all"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={16} />
              </a>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-slate-400 hover:text-orange-300 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-orange-600 group-hover:bg-orange-400 transition-colors" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Room Types */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Room Types
            </h4>
            <ul className="space-y-3">
              {rooms.map((r) => (
                <li key={r.id}>
                  <Link
                    href="/rooms"
                    className="text-slate-400 hover:text-orange-300 text-sm transition-colors flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-orange-600 group-hover:bg-orange-400 transition-colors" />
                      {r.type}
                    </span>
                    <span className="text-orange-400 font-medium">
                      PKR {r.price.toLocaleString()}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-slate-400">
                <MapPin size={15} className="text-orange-400 mt-0.5 shrink-0" />
                <span>House 498, Street 39, Block C, Near Gourmet Backers, PWD Housing Society, Islamabad</span>
              </li>
              <li>
                <a
                  href="tel:+923295787380"
                  className="flex gap-3 text-sm text-slate-400 hover:text-orange-300 transition-colors"
                >
                  <Phone size={15} className="text-orange-400 shrink-0" />
                  +92 329 578 7380
                </a>
              </li>
              <li>
                <a
                  href="tel:+923295447883"
                  className="flex gap-3 text-sm text-slate-400 hover:text-orange-300 transition-colors"
                >
                  <Phone size={15} className="text-orange-400 shrink-0" />
                  +92 329 544 7883
                </a>
              </li>
              <li>
                <a
                  href="mailto:nestgirlshostel@gmail.com"
                  className="flex gap-3 text-sm text-slate-400 hover:text-orange-300 transition-colors"
                >
                  <Mail size={15} className="text-orange-400 shrink-0" />
                  nestgirlshostel@gmail.com
                </a>
              </li>
              <li className="flex gap-3 text-sm text-slate-400">
                <Clock size={15} className="text-orange-400 shrink-0" />
                <span>Office: 9AM–8PM | Gate: 24/7</span>
              </li>
            </ul>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white text-sm font-medium rounded-xl transition-all whatsapp-pulse"
            >
              <FaWhatsapp size={16} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-divider my-10" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>
            © 2025 Nest Girls Hostel. All Rights Reserved.{" "}
            <span className="text-orange-400">Made with 💜 in Islamabad</span>
          </p>
          <div className="flex gap-4">
            <Link href="/rooms" className="hover:text-orange-400 transition-colors">
              Rooms
            </Link>
            <Link href="/contact" className="hover:text-orange-400 transition-colors">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
