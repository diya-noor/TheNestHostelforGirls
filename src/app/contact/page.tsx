import { MapPin, Phone, Mail, Clock, ChevronRight } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import Link from "next/link";
import ContactForm from "@/components/contact/ContactForm";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getWhatsAppUrl, WHATSAPP_MESSAGE } from "@/lib/utils";

export const metadata = {
  title: "Contact Us | Nest Girls Hostel Islamabad",
  description:
    "Get in touch with Nest Girls Hostel. Book a room, ask questions, or visit us at PWD Colony, Islamabad.",
};

const contactDetails = [
  {
    icon: <MapPin size={18} className="text-orange-400" />,
    label: "Address",
    value: "House 498, Street 39, Block C, Near Gourmet Backers, PWD Housing Society, Islamabad",
    href: undefined,
  },
  {
    icon: <Phone size={18} className="text-orange-400" />,
    label: "Phone 1",
    value: "+92 329 578 7380",
    href: "tel:+923295787380",
  },
  {
    icon: <Phone size={18} className="text-orange-400" />,
    label: "Phone 2",
    value: "+92 329 544 7883",
    href: "tel:+923295447883",
  },
  {
    icon: <Mail size={18} className="text-orange-400" />,
    label: "Email",
    value: "nestgirlshostel@gmail.com",
    href: "mailto:nestgirlshostel@gmail.com",
  },
  {
    icon: <Clock size={18} className="text-orange-400" />,
    label: "Office Hours",
    value: "Monday–Saturday: 9:00 AM – 8:00 PM",
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0d0800] pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] opacity-20 rounded-full"
          style={{
            background: "radial-gradient(ellipse, rgba(234,88,12,0.8) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-orange-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-orange-300">Contact</span>
          </div>
          <h1
            className="text-5xl lg:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Ready to book or have questions? We&apos;re here to help. Reach out via
            WhatsApp, call us, or fill in the form below — we respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Split layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* LEFT — Contact info */}
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <h2
                className="text-3xl font-bold text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Contact Information
              </h2>

              {contactDetails.map((item, i) => (
                <div
                  key={i}
                  className="glass-card rounded-xl p-4 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-900/50 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white font-medium hover:text-orange-300 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* WhatsApp CTA */}
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-4 bg-[#25D366] hover:bg-[#1db954] text-white font-bold rounded-xl transition-all duration-200 whatsapp-pulse"
              >
                <FaWhatsapp size={22} />
                <div>
                  <p className="text-sm font-bold">Chat on WhatsApp</p>
                  <p className="text-xs font-normal text-green-100">
                    Fastest response — usually within minutes
                  </p>
                </div>
              </a>

              {/* Social links */}
              <div>
                <p className="text-slate-400 text-sm mb-3">Follow Us</p>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com/nestgirlshostel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 glass-card rounded-xl text-sm text-slate-300 hover:text-orange-300 transition-all"
                  >
                    <FaInstagram size={16} /> @nestgirlshostel
                  </a>
                  <a
                    href="https://facebook.com/nestgirlshostel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 glass-card rounded-xl text-sm text-slate-300 hover:text-orange-300 transition-all"
                  >
                    <FaFacebookF size={16} /> Nest Girls Hostel
                  </a>
                </div>
              </div>

              {/* Map embed */}
              <div className="rounded-2xl overflow-hidden border border-orange-800/30 h-56">
                <iframe
                  src="https://maps.google.com/maps?q=Nest+Hostel+for+Girls+PWD+Colony+Islamabad+Pakistan&t=&z=17&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Nest Girls Hostel Location"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT — Form */}
          <ScrollReveal direction="right">
            <div className="glass-card rounded-2xl p-8">
              <h2
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Book a Room / Inquiry
              </h2>
              <p className="text-slate-400 text-sm mb-6">
                Fill in the form and we&apos;ll get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
