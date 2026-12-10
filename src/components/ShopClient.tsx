"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import {
  CATEGORIES,
  COLLECTION_META,
  filterProducts,
  formatMnt,
} from "@/lib/catalog";
import type { CollectionTag } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

const COLLECTION_TABS: Array<{ id: CollectionTag | "all"; label: string }> = [
  { id: "all", label: "Бүгд" },
  { id: "candle-bouquet", label: COLLECTION_META["candle-bouquet"].label },
  { id: "gift-set", label: COLLECTION_META["gift-set"].label },
  { id: "sculptural-candle", label: COLLECTION_META["sculptural-candle"].label },
  { id: "decor-souvenir", label: COLLECTION_META["decor-souvenir"].label },
  { id: "bath-soap", label: COLLECTION_META["bath-soap"].label },
];

const BUDGET_PRESETS = [
  { label: "Бүх үнэ", value: null },
  { label: "50,000₮ хүртэл", value: 50_000 },
  { label: "150,000₮ хүртэл", value: 150_000 },
  { label: "350,000₮ хүртэл", value: 350_000 },
];

export function ShopClient() {
  const sp = useSearchParams();
  const initialCollection = (sp.get("collection") as CollectionTag | "all") || "all";
  const initialQuery = sp.get("q") || "";
  const initialCategory = sp.get("category") ? Number(sp.get("category")) : null;

  const [collection, setCollection] = useState<CollectionTag | "all">(initialCollection);
  const [categoryId, setCategoryId] = useState<number | null>(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [underPrice, setUnderPrice] = useState<number | null>(null);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc" | "newest">("featured");

  const results = useMemo(
    () =>
      filterProducts({
        query,
        categoryId,
        collection,
        onSaleOnly,
        underPrice,
        sort,
      }),
    [query, categoryId, collection, onSaleOnly, underPrice, sort]
  );

  function resetFilters() {
    setCollection("all");
    setCategoryId(null);
    setQuery("");
    setUnderPrice(null);
    setOnSaleOnly(false);
    setSort("featured");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      {/* Page Banner */}
      <div className="velvet-atelier-bg relative overflow-hidden rounded-[2rem] border border-[#D4A44C]/35 p-7 sm:p-10 text-[#FBF4EA] mb-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ECC878]">
          LW Organic DIY House · Каталог
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#FFF8EE]">
          Гар хийцийн лаа &amp; Бэлгийн дэлгүүр
        </h1>
        <p className="mt-2 max-w-xl text-xs sm:text-sm text-[#E7D8C5]/85">
          lworganic.mn албан ёсны бүх бүтээгдэхүүн, бодит үнэ болон бэлгийн багцууд.
        </p>

        {/* Collection Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {COLLECTION_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCollection(tab.id);
                setCategoryId(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                collection === tab.id
                  ? "gold-foil-btn"
                  : "border border-[#D4A44C]/35 bg-white/8 text-[#F5DFB0] hover:bg-white/15"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="jewel-card rounded-3xl p-4 sm:p-5 mb-8 space-y-4">
        <div className="grid md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E2443]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Нэр, баглаа, будда, сарнай, багцаар хайх..."
              className="w-full rounded-full border border-[#C89B45]/40 bg-[#FFFAF3] pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Ангилал шүүх"
              value={categoryId ?? ""}
              onChange={(e) => setCategoryId(e.target.value ? Number(e.target.value) : null)}
              className="w-full rounded-full border border-[#C89B45]/40 bg-[#FFFAF3] px-4 py-2.5 text-xs sm:text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
            >
              <option value="">Бүх ангилал</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} ({cat.productCount})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Эрэмбэлэх"
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as "featured" | "price-asc" | "price-desc" | "newest")
              }
              className="w-full rounded-full border border-[#C89B45]/40 bg-[#FFFAF3] px-4 py-2.5 text-xs sm:text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
            >
              <option value="featured">Онцлох</option>
              <option value="price-asc">Үнэ: Бага → Их</option>
              <option value="price-desc">Үнэ: Их → Бага</option>
              <option value="newest">Шинэ бүтээл</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-center">
            <button
              type="button"
              onClick={() => setOnSaleOnly((v) => !v)}
              className={`w-full inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                onSaleOnly
                  ? "border-[#8E2443] bg-[#8E2443] text-white"
                  : "border-[#C89B45]/40 bg-[#FFFAF3] text-[#8E2443] hover:bg-[#8E2443]/10"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Хямдралтай
            </button>
          </div>
        </div>

        {/* Budget Chips + Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C89B45]/20 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#664A59]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#C89B45]" />
              Төсөв:
            </span>
            {BUDGET_PRESETS.map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => setUnderPrice(b.value)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  underPrice === b.value
                    ? "bg-[#166F52] text-white"
                    : "bg-[#F4E6D7] text-[#4E3442] hover:bg-[#C89B45]/25"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#664A59]">
            <span>
              Нийт <strong className="text-[#23101B]">{results.length}</strong> бүтээгдэхүүн
            </span>
            {(collection !== "all" || categoryId !== null || query || underPrice || onSaleOnly) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full bg-[#8E2443]/12 px-2.5 py-1 text-[11px] font-bold text-[#8E2443] hover:bg-[#8E2443] hover:text-white transition-colors"
              >
                <X className="h-3 w-3" />
                Цэвэрлэх
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="jewel-card rounded-3xl p-12 text-center">
          <Filter className="mx-auto h-10 w-10 text-[#C89B45]" />
          <h2 className="mt-4 font-display text-2xl font-bold text-[#23101B]">
            Таны шүүлтүүрт тохирох бүтээгдэхүүн олдсонгүй
          </h2>
          <p className="mt-2 text-xs text-[#664A59]">
            {underPrice ? `${formatMnt(underPrice)} хүртэлх шүүлтүүр эсвэл хайлтын үгээ өөрчлөөд үзээрэй.` : "Шүүлтүүрээ цэвэрлээд бүх бүтээгдэхүүнээ үзээрэй."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="gold-foil-btn mt-5 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            Бүх бүтээгдэхүүн харах
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
