"use client";

import React from "react";
import Link from "next/link";
import { Heart, Sparkles } from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="velvet-atelier-bg rounded-[2rem] border border-[#D4A44C]/35 p-7 sm:p-10 text-[#FBF4EA] mb-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ECC878]/45 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ECC878]">
          <Heart className="h-3.5 w-3.5 fill-current" />
          Миний хадгалсан бэлгүүд
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-[#FFF8EE]">
          Хадгалсан жагсаалт ({savedProducts.length})
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="jewel-card rounded-3xl p-12 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-[#C89B45]" />
          <h2 className="mt-4 font-display text-3xl font-bold text-[#23101B]">
            Одоогоор хадгалсан бэлэг алга
          </h2>
          <p className="mt-2 text-xs text-[#664A59]">
            Таалагдсан лаа, цэцгийн баглаа дээрх зүрхэн дээр дарж дараа үзэхээр хадгалаарай.
          </p>
          <Link
            href="/shop"
            className="gold-foil-btn mt-6 inline-block rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider"
          >
            Дэлгүүр үзэх
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
