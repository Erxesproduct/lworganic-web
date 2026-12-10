"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gift, Heart, Home, ShoppingBag, Store } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlist, openDrawer } = useStore();

  return (
    <nav
      aria-label="Гар утасны цэс"
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t border-[#D4A44C]/35 bg-[#23101B]/96 text-[#E7D8C5] backdrop-blur-lg"
    >
      <div className="grid grid-cols-5 py-2">
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
            pathname === "/" ? "text-[#ECC878]" : "text-[#E7D8C5]/75"
          }`}
        >
          <Home className="h-4.5 w-4.5" />
          <span>Нүүр</span>
        </Link>

        <Link
          href="/shop"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
            pathname.startsWith("/shop") ? "text-[#ECC878]" : "text-[#E7D8C5]/75"
          }`}
        >
          <Store className="h-4.5 w-4.5" />
          <span>Дэлгүүр</span>
        </Link>

        <Link
          href="/gifts"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
            pathname.startsWith("/gifts") ? "text-[#ECC878]" : "text-[#E7D8C5]/75"
          }`}
        >
          <Gift className="h-4.5 w-4.5" />
          <span>Бэлэг</span>
        </Link>

        <Link
          href="/wishlist"
          className={`relative flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
            pathname.startsWith("/wishlist") ? "text-[#ECC878]" : "text-[#E7D8C5]/75"
          }`}
        >
          <Heart className="h-4.5 w-4.5" />
          <span>Хадгалсан</span>
          {wishlist.length > 0 && (
            <span className="absolute top-0 right-4 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B53459] px-1 text-[9px] font-bold text-white">
              {wishlist.length}
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={openDrawer}
          className="relative flex flex-col items-center gap-0.5 text-[10px] font-semibold text-[#ECC878]"
        >
          <ShoppingBag className="h-4.5 w-4.5" />
          <span>Сагс</span>
          {cartCount > 0 && (
            <span className="absolute top-0 right-4 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ECC878] px-1 text-[9px] font-bold text-[#23101B]">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
