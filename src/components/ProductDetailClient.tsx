"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Flame,
  Gift,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import type { CatalogProduct } from "@/lib/types";
import {
  COLLECTION_META,
  GIFT_RIBBONS,
  SHOP,
  formatMnt,
  getEffectivePrice,
} from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";

export function ProductDetailClient({ product }: { product: CatalogProduct }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [addGiftNote, setAddGiftNote] = useState(false);
  const [ribbon, setRibbon] = useState<string>(GIFT_RIBBONS[0].label);
  const [giftMessage, setGiftMessage] = useState("");

  const images = product.images.length > 0 ? product.images : ["/images/lw-logo.jpg"];
  const effectivePrice = getEffectivePrice(product);
  const liked = isWishlisted(product.id);
  const collection = COLLECTION_META[product.collectionTag];

  function handleAdd() {
    addToCart(product, qty, {
      variantLabel: addGiftNote ? ribbon : undefined,
      giftNote: addGiftNote
        ? {
            ribbon,
            message: giftMessage.trim() || undefined,
          }
        : undefined,
    });
  }

  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Gallery */}
      <div className="lg:col-span-6 space-y-3">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-[#C89B45]/40 bg-[#F2E3D2] shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[activeImg] || images[0]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          {product.discountPercent && (
            <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-[#8E2443] px-3.5 py-1.5 text-xs font-bold text-[#FBF4EA] shadow-lg">
              <Sparkles className="h-3.5 w-3.5 text-[#ECC878]" />-{product.discountPercent}% Хямдрал
            </span>
          )}
        </div>

        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImg(i)}
                className={`aspect-square overflow-hidden rounded-2xl border-2 transition-all cursor-pointer ${
                  i === activeImg
                    ? "border-[#8E2443] shadow-md scale-[1.02]"
                    : "border-[#C89B45]/30 opacity-75 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info & Controls */}
      <div className="lg:col-span-6 space-y-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-3 py-1 text-[11px] font-bold ${collection.badgeBg}`}>
              {collection.label}
            </span>
            {product.giftWrapIncluded && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#C89B45]/45 bg-[#23101B] px-3 py-1 text-[11px] font-semibold text-[#ECC878]">
                <Gift className="h-3 w-3" />
                Бэлгийн савлагаа дагалдана
              </span>
            )}
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-tight text-[#23101B]">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-[#8E2443]">
              {formatMnt(effectivePrice)}
            </span>
            {product.salePrice !== null && (
              <span className="text-lg font-medium text-[#664A59] line-through">
                {formatMnt(product.price)}
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#664A59]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#166F52]">
              <CheckCircle2 className="h-4 w-4" />
              {product.inStock ? `Бэлэн байгаа (${product.stock} ш)` : "Түр дууссан"}
            </span>
            <span>·</span>
            <span>SKU: {product.sku}</span>
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div className="rounded-2xl border border-[#C89B45]/30 bg-[#FFFAF3] p-4 text-sm leading-relaxed text-[#3A1E2F] whitespace-pre-line">
            {product.description}
          </div>
        )}

        {/* Occasion Tags */}
        <div className="flex flex-wrap gap-2">
          {product.occasionTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#C89B45]/30 bg-[#F4E6D7] px-3 py-1 text-[11px] font-semibold text-[#4E3442]"
            >
              ✨ {tag}
            </span>
          ))}
        </div>

        {/* Optional Gift Ribbon & Note */}
        <div className="rounded-3xl border border-[#C89B45]/40 bg-[#F4E6D7]/70 p-4 space-y-3">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="flex items-center gap-2 text-xs font-bold text-[#23101B]">
              <Gift className="h-4 w-4 text-[#8E2443]" />
              Бэлгийн тууз ба ил захидлын мэндчилгээ нэмэх (Үнэгүй)
            </span>
            <input
              type="checkbox"
              checked={addGiftNote}
              onChange={(e) => setAddGiftNote(e.target.checked)}
              className="h-4 w-4 accent-[#8E2443]"
            />
          </label>

          {addGiftNote && (
            <div className="space-y-3 pt-2 border-t border-[#C89B45]/25">
              <div className="grid grid-cols-2 gap-2">
                {GIFT_RIBBONS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRibbon(r.label)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-[11px] font-semibold cursor-pointer ${
                      ribbon === r.label
                        ? "border-[#23101B] bg-[#23101B] text-[#F5DFB0]"
                        : "border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B]"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-white"
                      style={{ backgroundColor: r.hex }}
                    />
                    <span className="truncate">{r.label}</span>
                  </button>
                ))}
              </div>
              <textarea
                rows={2}
                value={giftMessage}
                onChange={(e) => setGiftMessage(e.target.value)}
                placeholder="Ил захидалд бичих мэндчилгээний үгээ оруулна уу..."
                className="w-full rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3 py-2 text-xs text-[#23101B] focus:border-[#8E2443] focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Qty + CTA */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-[#C89B45]/50 bg-[#FFFAF3] px-3 py-2">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="p-1 text-[#23101B] hover:text-[#8E2443]"
              aria-label="Тоо хасах"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-8 text-center text-sm font-bold">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="p-1 text-[#23101B] hover:text-[#166F52]"
              aria-label="Тоо нэмэх"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleAdd}
            className="gold-foil-btn flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider cursor-pointer disabled:opacity-50"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Сагсанд нэмэх · {formatMnt(effectivePrice * qty)}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хадгалах"
            className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              liked
                ? "border-[#8E2443] bg-[#8E2443] text-white"
                : "border-[#C89B45]/50 bg-[#FFFAF3] text-[#23101B] hover:border-[#8E2443] hover:text-[#8E2443]"
            }`}
          >
            <Heart className={`h-5 w-5 ${liked ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Shipping & Guarantee Box */}
        <div className="grid sm:grid-cols-2 gap-3 border-t border-[#C89B45]/25 pt-5 text-xs text-[#4E3442]">
          <div className="flex items-start gap-2.5">
            <Truck className="h-4 w-4 shrink-0 text-[#8E2443] mt-0.5" />
            <div>
              <strong className="block text-[#23101B]">24–48 цагийн хүргэлт</strong>
              <span>УБ 5,000₮ (500,000₮+ үнэгүй). Орон нутагт Монгол шуудангаар.</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#166F52] mt-0.5" />
            <div>
              <strong className="block text-[#23101B]">QPay &amp; eBarimt</strong>
              <span>100% урьдчилсан төлбөрөөр баталгаажна. Утас: {SHOP.phone}</span>
            </div>
          </div>
        </div>

        <Link
          href="/gifts"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#8E2443] hover:text-[#23101B]"
        >
          <Flame className="h-4 w-4" />
          <span>Бэлгийн урлан дээр ил захидлаа урьдчилан харж угсрах →</span>
        </Link>
      </div>
    </div>
  );
}
