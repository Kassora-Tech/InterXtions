import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, ShoppingCart } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PRODUCTS } from "@/lib/seed";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();
  const seller = { slug: product.sellerSlug, name: product.seller };

  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        <Link href="/store" className="inline-flex items-center gap-1.5 text-sm text-[#9b968c] hover:text-[#f4f1ea] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to store
        </Link>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="h-80 md:h-[420px] bg-gradient-to-br from-[#1b1b25] to-[#13131b] rounded-2xl flex items-center justify-center border border-white/[0.07]">
            <span className="text-8xl opacity-20">🥃</span>
          </div>
          {/* Details */}
          <div className="space-y-5">
            <div>
              <p className="telemetry text-[#9b968c] mb-2">◦ {product.category}</p>
              <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "clamp(1.8rem,3vw,2.5rem)", letterSpacing: "-0.02em" }}
                className="text-[#f4f1ea] mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 text-[#9b968c] text-sm">
                <MapPin className="w-3.5 h-3.5" />{product.town}
              </div>
            </div>
            <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "2.5rem", color: "#f4c772", letterSpacing: "-0.02em" }}>
              R{product.price}
            </div>
            <p className="text-[#9b968c] leading-relaxed">{product.description}</p>
            {/* Seller */}
            <Link href={`/directory/${seller.slug}`} className="flex items-center gap-3 p-4 rounded-xl border border-white/[0.07] hover:border-[#d9743a]/30 transition-colors group">
              <div className="w-10 h-10 rounded-xl bg-[#1b1b25] flex items-center justify-center border border-white/[0.07]">
                <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, color: "#d9743a" }}>{seller.name[0]}</span>
              </div>
              <div>
                <p className="text-sm text-[#f4f1ea] group-hover:text-[#d9743a] transition-colors">{seller.name}</p>
                <p className="telemetry text-[#9b968c]">VIEW SELLER PROFILE →</p>
              </div>
            </Link>
            <div className="flex gap-3">
              <Link href="/auth/login"
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#d9743a] hover:bg-[#b05524] text-white rounded-xl font-medium transition-colors">
                <ShoppingCart className="w-4 h-4" /> Add to cart
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-full border border-white/[0.07] text-[#9b968c]"
                  style={{ fontFamily: "Geist Mono, monospace", fontSize: "0.6rem", letterSpacing: "0.12em" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
