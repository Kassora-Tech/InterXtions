"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ShoppingCart, MapPin, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PRODUCTS } from "@/lib/seed";
import type { CartItem } from "@/lib/types";
import { toast } from "sonner";

const CATEGORIES = ["All", "Food & Pantry", "Homeware", "Meat & Produce", "Accessories"];

export default function StorePage() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filtered = useMemo(() =>
    category === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category),
    [category]
  );

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  function addToCart(product: typeof PRODUCTS[0]) {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) return prev.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, quantity: 1 }];
    });
    toast.success(`Added to cart`, { description: product.name });
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  }

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />

      {/* Cart button */}
      {cartCount > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-2xl shadow-[0_0_40px_rgba(217,116,58,0.4)] transition-all duration-200 font-medium text-sm"
        >
          <ShoppingCart className="w-4 h-4" />
          Cart ({cartCount}) · R{cartTotal.toFixed(2)}
        </button>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="w-80 bg-[#13131b] border-l border-white/[0.07] flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-white/[0.07]">
              <p style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem" }} className="text-[#f4f1ea]">Your Cart</p>
              <button onClick={() => setCartOpen(false)} className="text-[#9b968c] hover:text-[#f4f1ea] transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#1b1b25] flex-shrink-0 flex items-center justify-center border border-white/[0.07]">
                    <span className="text-lg">🛒</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#f4f1ea] truncate">{item.product.name}</p>
                    <p className="text-xs text-[#9b968c]">×{item.quantity} · R{(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.product.id)} className="text-[#9b968c] hover:text-[#f4f1ea]"><X className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
            <div className="p-5 border-t border-white/[0.07]">
              <div className="flex justify-between mb-4">
                <span className="text-[#9b968c] text-sm">Total</span>
                <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#f4c772" }}>R{cartTotal.toFixed(2)}</span>
              </div>
              <Link href="/auth/login"
                className="w-full flex items-center justify-center py-3 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl font-medium transition-colors">
                Checkout (Payfast / PayU)
              </Link>
            </div>
          </div>
        </div>
      )}

      <section className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="telemetry text-[#9ca77e] mb-4">◦ KAROO STORE · DIRECT FROM THE SOURCE</p>
          <h1 className="text-display mb-4">Authentic goods,<br />straight from the veld.</h1>
        </motion.div>
      </section>

      {/* Category tabs */}
      <div className="border-b border-white/[0.07] mb-10">
        <div className="max-w-7xl mx-auto px-6 flex gap-1">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCategory(c)}
              className={`px-4 py-3 text-sm transition-all duration-200 border-b-2 -mb-px ${
                category === c ? "border-[#d9743a] text-[#f4f1ea] font-medium" : "border-transparent text-[#9b968c] hover:text-[#f4f1ea]"
              }`}>{c}</button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product, i) => (
            <motion.div key={product.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}>
              <div className="card-karoo overflow-hidden flex flex-col">
                <Link href={`/store/${product.id}`}>
                  <div className="h-48 bg-gradient-to-br from-[#1b1b25] to-[#13131b] relative overflow-hidden flex items-center justify-center">
                    <div className="text-5xl opacity-30">🥃</div>
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="telemetry text-[#9b968c]">OUT OF STOCK</span>
                      </div>
                    )}
                  </div>
                </Link>
                <div className="p-4 flex flex-col flex-1 gap-2">
                  <Link href={`/store/${product.id}`}>
                    <h3 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1rem" }}
                      className="text-[#f4f1ea] hover:text-[#f4c772] transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-1 text-[#9b968c] text-xs">
                    <MapPin className="w-3 h-3" />{product.town}
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/[0.05]">
                    <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#f4c772" }}>
                      R{product.price}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={!product.inStock}
                      className="px-3 py-1.5 bg-[#d9743a] hover:bg-[#b05524] disabled:opacity-40 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1"
                    >
                      <ShoppingCart className="w-3 h-3" /> Add
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
