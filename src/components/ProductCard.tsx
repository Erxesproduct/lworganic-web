"use client";

import React from "react";
import Link from "next/link";
import { Gift, Heart, ShoppingBag, Sparkles } from "lucide-react";
import type { CatalogProduct } from "@/lib/types";
import { COLLECTION_META, formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const liked = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product);
  const collection = COLLECTION_META[product.collectionTag];
  const primaryImage = product.images[0] || "/images/lw-logo.jpg";

  return (
    <article className="jewel-card group relative flex flex-col overflow-hidden rounded-3xl">
      {/* Image Container */}
      <div className="relative aspect-[4/4.4] overflow-hidden bg-[#F2E3D2]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-107"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#23101B]/45 via-transparent to-transparent opacity-80" />
        </Link>

        {/* Top-Left Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.discountPercent && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#8E2443] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#FBF4EA] shadow-md">
              <Sparkles className="h-3 w-3 text-[#ECC878]" />-{product.discountPercent}%
            </span>
          )}
          {product.giftWrapIncluded && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#ECC878]/60 bg-[#23101B]/82 px-2.5 py-1 text-[10px] font-semibold text-[#F5DFB0] backdrop-blur-sm">
              <Gift className="h-3 w-3 text-[#ECC878]" />
              Бэлгийн савлагаа
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={liked ? "Хадгалснаас хасах" : "Хадгалах"}
          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border transition-all backdrop-blur-md ${
            liked
              ? "border-[#8E2443] bg-[#8E2443] text-white shadow-md"
              : "border-[#D4A44C]/40 bg-[#FFFAF3]/88 text-[#23101B] hover:border-[#8E2443] hover:text-[#8E2443]"
          }`}
        >
          <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
        </button>

        {/* Collection Pill Bottom Left */}
        <span className="absolute bottom-3 left-3 rounded-full border border-[#ECC878]/45 bg-[#23101B]/78 px-2.5 py-0.5 text-[10px] font-semibold text-[#F5DFB0] backdrop-blur-sm">
          {collection.label}
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-[#23101B] line-clamp-2 group-hover:text-[#8E2443] transition-colors">
              {product.name}
            </h3>
          </Link>
          {product.shortDescription && (
            <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#664A59]">
              {product.shortDescription}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#C89B45]/20 pt-3">
          <div>
            <div className="text-base sm:text-lg font-bold text-[#23101B]">
              {formatMnt(effectivePrice)}
            </div>
            {product.salePrice !== null && (
              <div className="text-[11px] font-medium text-[#8E2443]/70 line-through">
                {formatMnt(product.price)}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, 1)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-bold transition-all ${
              product.inStock
                ? "velvet-pill-btn cursor-pointer"
                : "bg-[#23101B]/10 text-[#664A59] cursor-not-allowed"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#ECC878]" />
            <span>{product.inStock ? "Сагслах" : "Дууссан"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
