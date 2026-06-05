export interface Room {
  id: number;
  type: string;
  emoji: string;
  price: number;
  priceUnit: string;
  image: string;
  available: boolean;
  description: string;
  features: string[];
  badge: string;
  badgeColor: "gold" | "green" | "blue" | "purple" | "amber";
}

export interface Amenity {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: "rooms" | "common" | "exterior";
  span?: "tall" | "normal";
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  roomType: string;
  moveInDate: string;
  requirements: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
