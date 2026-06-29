export interface Business {
  id: string;
  slug: string;
  name: string;
  category: string;
  town: string;
  province: string;
  rating: number;
  reviewCount: number;
  blurb: string;
  description: string;
  verified: boolean;
  open: boolean;
  memberSince: string;
  enquiries: number;
  services: string[];
  tags: string[];
  avatar: string;
  gallery: string[];
  hours: string;
  phone: string;
  email: string;
  website?: string;
  coordinates: { lat: number; lng: number };
}

export interface Opportunity {
  id: string;
  type: "job" | "tender" | "project" | "initiative";
  title: string;
  poster: string;
  posterSlug: string;
  town: string;
  deadline: string;
  reward?: string;
  budget?: string;
  description: string;
  tags: string[];
  postedAt: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  seller: string;
  sellerSlug: string;
  town: string;
  image: string;
  inStock: boolean;
  tags: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorTown: string;
  publishedAt: string;
  readingTime: number;
  image: string;
  tags: string[];
  featured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  reference: string;
  status: "placed" | "confirmed" | "in_progress" | "ready" | "delivered";
  items: CartItem[];
  total: number;
  placedAt: string;
  customer: string;
  town: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "business";
  content: string;
  timestamp: string;
}

export interface KarooTown {
  name: string;
  x: number;
  y: number;
  memberCount: number;
  isHome?: boolean;
}
