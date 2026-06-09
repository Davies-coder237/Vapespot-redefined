import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { loadTrendingProducts } from "@/lib/data";
import { ProductCard } from "./ProductCard";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function TrendingProducts() {
  const [items, setItems] = useState<Product[]>([]);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadTrendingProducts()
      .then((list) => setItems(shuffle(list)))
      .catch(() => setItems([]));
  }, []);

  // Seamless infinite scroll: duplicate items, silently reset when passing midpoint
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || items.length === 0) return;

    const handleScroll = () => {
      const half = el.scrollWidth / 2;
      if (el.scrollLeft >= half) {
        el.scrollLeft -= half;
      }
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [items]);

  const scrollBy = (amount: number) =>
    scrollerRef.current?.scrollBy({ left: amount, behavior: "smooth" });

  if (items.length === 0) return null;

  const doubled = [...items, ...items];

  return (
    <section className="space-y-4">
      {/* Mobile header */}
      <h2 className="lg:hidden text-xl md:text-2xl font-bold text-black px-4 md:px-6">
        Trending Products
      </h2>

      {/* Desktop header with arrows */}
      <div className="hidden lg:flex items-center justify-between px-4 md:px-6">
        <h2 className="text-2xl font-bold text-black">Trending Products</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-400)}
            aria-label="Scroll left"
            className="h-9 w-9 rounded-full border border-[#E5E7EB] bg-white flex items-center justify-center hover:bg-[#F5F5F7] transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-black" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(400)}
            aria-label="Scroll right"
            className="h-9 w-9 rounded-full border border-[#E5E7EB] bg-white flex items-center justify-center hover:bg-[#F5F5F7] transition-colors"
          >
            <ArrowRight className="h-4 w-4 text-black" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Mobile: full-width cards, no padding, no gap — Desktop: padded with gap */}
      <div
        ref={scrollerRef}
        className="flex gap-0 lg:gap-4 overflow-x-auto lg:px-6 pb-4 scrollbar-none"
        style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
      >
        {doubled.map((p, i) => (
          <div
            key={`${p.id}-${i}`}
            className="shrink-0 w-screen lg:w-auto lg:max-w-[420px]"
            style={{ scrollSnapAlign: "start" }}
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      {/* Swipe indicator — mobile only */}
      <div className="flex lg:hidden justify-center items-center gap-2 pb-2">
        <span className="h-[3px] w-5 rounded-full bg-black" />
        <span className="h-[3px] w-[10px] rounded-full bg-[#D1D5DB]" />
        <span className="h-[3px] w-[10px] rounded-full bg-[#D1D5DB]" />
      </div>
    </section>
  );
}
