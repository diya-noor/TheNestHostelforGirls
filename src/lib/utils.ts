import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(" ");
}

export function formatPrice(price: number): string {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

export function getWhatsAppUrl(message: string): string {
  const phone = "923295787380";
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGE =
  "Assalam o Alaikum! I'm interested in booking a room at Nest Girls Hostel. Please share details.";
