"use client";

import React from "react";
import Link from "next/link";
import { Gift, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { formatMnt } from "@/lib/catalog";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/order-config";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    drawerOpen,
    closeDrawer,
    updateQty,
    removeFromCart,
  } = useStore();

  if (!drawerOpen) return null;

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, Math.round((cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className="absolute inset-0 bg-[#1B0B15]/70 backdrop-blur-sm"
      />

      {/* Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D4A44C]/40 bg-[#FBF4EA] text-[#23101B] shadow-2xl">
        {/* Header */}
        <div className="velvet-atelier-bg flex items-center justify-between px-5 py-4 text-[#FBF4EA]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#ECC878]" />
            <div>
              <h2 className="font-display text-xl font-bold leading-none">
                Бэлгийн сагс ({cartCount})
              </h2>
              <p className="mt-1 text-[11px] text-[#E7D8C5]/80">
                LW Organic гар хийцийн савлагаатай
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Хаах"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A44C]/40 bg-white/10 text-[#F5DFB0] hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free delivery progress */}
        <div className="border-b border-[#C89B45]/25 bg-[#F4E6D7] px-5 py-3">
          <div className="flex items-center justify-between text-xs font-medium">
            {remaining === 0 ? (
              <span className="flex items-center gap-1.5 text-[#166F52] font-semibold">
                <Sparkles className="h-3.5 w-3.5" />
                Улаанбаатар хотод ҮНЭГҮЙ хүргүүлэх эрх нээгдлээ!
              </span>
            ) : (
              <span className="text-[#4E3442]">
                Үнэгүй хүргэлт хүртэл{" "}
                <strong className="text-[#8E2443]">{formatMnt(remaining)}</strong> дутуу байна
              </span>
            )}
            <span className="text-[11px] font-bold text-[#7A5613]">{progress}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#23101B]/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8E2443] via-[#C89B45] to-[#166F52] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C89B45]/40 bg-[#F4E6D7] text-[#8E2443]">
                <Gift className="h-7 w-7" />
              </div>
              <p className="mt-4 font-display text-2xl font-bold text-[#23101B]">
                Таны бэлгийн сагс хоосон байна
              </p>
              <p className="mt-1.5 max-w-xs text-xs text-[#664A59]">
                Анхилуун лаан цэцгийн баглаа, бэлгийн багц болон сувинерүүдээс сонгоорой.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="gold-foil-btn mt-6 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider"
              >
                Дэлгүүр үзэх
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantLabel || "std"}`}
                className="flex gap-3 rounded-2xl border border-[#C89B45]/30 bg-[#FFFAF3] p-3"
              >
                <Link
                  href={`/products/${item.slug}`}
                  onClick={closeDrawer}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#C89B45]/25 bg-[#F4E6D7]"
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
                        onClick={closeDrawer}
                        className="line-clamp-2 text-xs font-semibold text-[#23101B] hover:text-[#8E2443]"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantLabel)}
                        aria-label="Устгах"
                        className="text-[#8E2443]/60 hover:text-[#8E2443]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {item.variantLabel && (
                      <p className="mt-0.5 text-[11px] font-medium text-[#166F52]">
                        🎀 {item.variantLabel}
                      </p>
                    )}
                    {item.giftNote?.message && (
                      <p className="mt-1 line-clamp-2 rounded-lg bg-[#8E2443]/8 px-2 py-1 text-[10px] italic text-[#5B214E]">
                        ✉️ &ldquo;{item.giftNote.message}&rdquo;
                      </p>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#23101B]">
                      {formatMnt(item.price * item.quantity)}
                    </span>
                    <div className="flex items-center gap-1 rounded-full border border-[#C89B45]/40 bg-[#FBF4EA] px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity - 1, item.variantLabel)}
                        className="p-1 text-[#23101B] hover:text-[#8E2443]"
                        aria-label="Хасах"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-5 text-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity + 1, item.variantLabel)}
                        className="p-1 text-[#23101B] hover:text-[#166F52]"
                        aria-label="Нэмэх"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#C89B45]/35 bg-[#F4E6D7] px-5 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#664A59]">Барааны нийт дүн</span>
              <span className="font-display text-2xl font-bold text-[#23101B]">
                {formatMnt(cartSubtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="flex items-center justify-center rounded-full border border-[#23101B]/25 bg-[#FFFAF3] py-3 text-xs font-bold text-[#23101B] hover:border-[#23101B]"
              >
                Сагс үзэх
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="gold-foil-btn flex items-center justify-center rounded-full py-3 text-xs font-bold uppercase tracking-wider"
              >
                Захиалах
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
