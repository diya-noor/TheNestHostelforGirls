import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Nest Girls Hostel | Safe & Modern Girls Hostel in Islamabad",
  description:
    "Nest Girls Hostel offers safe, affordable, and modern accommodation for girls in PWD Colony, Islamabad. Single, double, triple and quad rooms available. Meals, WiFi, 24/7 security included.",
  keywords:
    "girls hostel islamabad, PWD hostel islamabad, women hostel islamabad, student hostel islamabad, safe hostel for girls, nest girls hostel",
  openGraph: {
    title: "Nest Girls Hostel — Islamabad",
    description: "Safe. Comfortable. Affordable. Your home in Islamabad.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0d0800] text-slate-100">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#431407",
              border: "1px solid rgba(249,115,22,0.4)",
              color: "#f1f5f9",
            },
          }}
        />
      </body>
    </html>
  );
}
