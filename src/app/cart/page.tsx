"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Gift, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { formatMnt } from "@/lib/catalog";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/order-config";

export default function CartPage() {
  const { cart, cartSubtotal, updateQty, removeFromCart, clearCart } = useStore();
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8E2443]">
            LW Organic · Бэлгийн сагс
          </p>
          <h1 className="mt-1 font-display text-4xl sm:text-5xl font-bold text-[#23101B]">
            Таны сагс
          </h1>
        </div>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-semibold text-[#8E2443] hover:underline"
          >
            Сагс хоослох
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="jewel-card rounded-3xl p-12 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-[#C89B45]" />
          <h2 className="mt-4 font-display text-3xl font-bold text-[#23101B]">
            Таны сагс хоосон байна
          </h2>
          <p className="mt-2 text-xs text-[#664A59]">
            Гар хийцийн лаа, цэцгийн баглаа болон бэлгийн багцуудаас сонгоорой.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="gold-foil-btn rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider"
            >
              Дэлгүүр үзэх
            </Link>
            <Link
              href="/gifts"
              className="velvet-pill-btn rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider"
            >
              Бэлэг угсрах
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantLabel || "std"}`}
                className="jewel-card rounded-3xl p-4 sm:p-5 flex gap-4"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl border border-[#C89B45]/30 bg-[#F4E6D7]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-display text-xl font-bold text-[#23101B] hover:text-[#8E2443]"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantLabel)}
                        className="text-[#8E2443]/70 hover:text-[#8E2443] p-1"
                        aria-label="Устгах"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {item.variantLabel && (
                      <p className="mt-1 text-xs font-semibold text-[#166F52]">
                        🎀 {item.variantLabel}
                      </p>
                    )}
                    {item.giftNote?.message && (
                      <p className="mt-1.5 rounded-xl bg-[#8E2443]/8 px-3 py-1.5 text-xs italic text-[#5B214E]">
                        ✉️ &ldquo;{item.giftNote.message}&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-[#C89B45]/45 bg-[#FBF4EA] px-2.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity - 1, item.variantLabel)}
                        className="p-1 text-[#23101B]"
                        aria-label="Хасах"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-6 text-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity + 1, item.variantLabel)}
                        className="p-1 text-[#23101B]"
                        aria-label="Нэмэх"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="text-lg font-bold text-[#23101B]">
                      {formatMnt(item.price * item.quantity)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-4 emerald-salon-bg rounded-[2rem] border border-[#D4A44C]/45 p-6 text-[#FBF4EA] space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#ECC878]">
              Захиалгын тооцоо
            </h2>
            <div className="space-y-2.5 text-sm border-b border-[#D4A44C]/25 pb-4">
              <div className="flex justify-between text-[#E7D8C5]">
                <span>Барааны дүн</span>
                <span className="font-bold text-[#FFF8EE]">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-[#E7D8C5]/80">
                <span>УБ стандарт хүргэлт</span>
                <span>{remaining === 0 ? "Үнэгүй" : "5,000₮"}</span>
              </div>
            </div>

            {remaining > 0 && (
              <div className="rounded-2xl border border-[#D4A44C]/35 bg-black/25 p-3 text-xs text-[#F5DFB0]">
                <Gift className="inline-block h-4 w-4 mr-1.5 text-[#ECC878]" />
                <strong>{formatMnt(remaining)}</strong> нэмбэл Улаанбаатарт үнэгүй хүргэнэ!
              </div>
            )}

            <Link
              href="/checkout"
              className="gold-foil-btn w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold uppercase tracking-wider"
            >
              <span>Төлбөр төлөх алхам руу</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
