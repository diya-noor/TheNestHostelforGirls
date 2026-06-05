"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const schema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[+\d\s\-()]+$/, { message: "Please enter a valid phone number" }),
  roomType: z.string().min(1, "Please select a room type"),
  moveInDate: z.string().min(1, "Please select a move-in date"),
  requirements: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const roomLabels: Record<string, string> = {
    single: "Single Seater — PKR 25,000/month",
    double: "Double Seater — PKR 22,000/person/month",
    triple: "Triple Seater — PKR 18,000/person/month",
    quad:   "Quad Seater — PKR 15,000/person/month",
  };

  const onSubmit = async (data: FormData) => {
    const msg =
      `🏠 *New Booking Inquiry — Nest Girls Hostel*\n\n` +
      `👤 *Name:* ${data.fullName}\n` +
      `📧 *Email:* ${data.email}\n` +
      `📞 *Phone:* ${data.phone}\n` +
      `🛏️ *Room Type:* ${roomLabels[data.roomType] ?? data.roomType}\n` +
      `📅 *Move-in Date:* ${data.moveInDate}\n` +
      (data.requirements ? `📝 *Special Requirements:* ${data.requirements}\n` : "") +
      `\nSent from nestgirlshostel.com`;

    const waUrl = `https://wa.me/923295787380?text=${encodeURIComponent(msg)}`;

    toast.success("✅ Opening WhatsApp with your details!", { duration: 3000 });
    reset();
    // small delay so toast is visible before redirect
    await new Promise((r) => setTimeout(r, 600));
    window.open(waUrl, "_blank");
  };

  const inputClass =
    "w-full bg-white/5 border border-orange-700/30 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm transition-all duration-200 focus:border-orange-500/60";
  const errorClass = "text-red-400 text-xs mt-1.5";
  const labelClass = "block text-sm font-medium text-slate-300 mb-2";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Full Name */}
      <div>
        <label className={labelClass}>Full Name *</label>
        <input
          {...register("fullName")}
          placeholder="e.g. Ayesha Khan"
          className={inputClass}
        />
        {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label className={labelClass}>Email Address *</label>
        <input
          {...register("email")}
          type="email"
          placeholder="your@email.com"
          className={inputClass}
        />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className={labelClass}>Phone Number *</label>
        <input
          {...register("phone")}
          placeholder="+92 3XX XXXXXXX"
          className={inputClass}
        />
        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>

      {/* Room Type */}
      <div>
        <label className={labelClass}>Room Type *</label>
        <select
          {...register("roomType")}
          className={`${inputClass} appearance-none cursor-pointer`}
          defaultValue=""
        >
          <option value="" disabled className="bg-[#431407]">
            Select a room type
          </option>
          <option value="single" className="bg-[#431407]">
            Single Seater — PKR 18,000/month
          </option>
          <option value="double" className="bg-[#431407]">
            Double Seater — PKR 12,000/person/month
          </option>
          <option value="triple" className="bg-[#431407]">
            Triple Seater — PKR 9,000/person/month
          </option>
          <option value="quad" className="bg-[#431407]">
            Quad Seater — PKR 7,000/person/month
          </option>
        </select>
        {errors.roomType && <p className={errorClass}>{errors.roomType.message}</p>}
      </div>

      {/* Move-in date */}
      <div>
        <label className={labelClass}>Expected Move-in Date *</label>
        <input
          {...register("moveInDate")}
          type="date"
          className={`${inputClass} [color-scheme:dark]`}
        />
        {errors.moveInDate && <p className={errorClass}>{errors.moveInDate.message}</p>}
      </div>

      {/* Special requirements */}
      <div>
        <label className={labelClass}>Special Requirements (optional)</label>
        <textarea
          {...register("requirements")}
          rows={4}
          placeholder="Any dietary preferences, accessibility needs, or other requirements..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 py-4 bg-[#25D366] hover:bg-[#1db954] disabled:bg-green-900 text-white font-semibold rounded-xl transition-all duration-200 shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_35px_rgba(37,211,102,0.5)]"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Opening WhatsApp…
          </>
        ) : (
          <>
            <FaWhatsapp size={18} /> Send via WhatsApp
          </>
        )}
      </button>
    </form>
  );
}
