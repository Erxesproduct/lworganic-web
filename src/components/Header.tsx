"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Flame,
  Gift,
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { SHOP } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "/shop", label: "Дэлгүүр" },
  { href: "/shop?collection=candle-bouquet", label: "Лаан баглаа" },
  { href: "/gifts", label: "Бэлгийн урлан" },
  { href: "/delivery", label: "Хүргэлт" },
  { href: "/about", label: "Бидний тухай" },
  { href: "/orders", label: "Захиалга" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, openDrawer } = useStore();

  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const mobileMenuOpen = menuOpenPath === pathname;

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  return (
    <header className="sticky top-0 z-40">
      {/* Velvet Plum & Gold Announcement Strip */}
      <div className="bg-gradient-to-r from-[#1C0C16] via-[#3A172D] to-[#113128] text-[#F5DFB0] border-b border-[#D4A44C]/30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2 truncate">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#ECC878]" />
            <span className="truncate font-medium tracking-wide">
              Гар хийцийн анхилуун лаа &amp; бэлгийн багц · Хүргэлт 5,000₮ (500,000₮+ үнэгүй)
            </span>
          </div>
          <a
            href={`tel:${SHOP.phone}`}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-[#ECC878] hover:text-white transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{SHOP.phone}</span>
          </a>
        </div>
      </div>

      {/* Main Glassmorphic Candlelit Header */}
      <div className="border-b border-[#C89B45]/30 bg-[#FBF4EA]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          {/* Brand Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative h-11 w-14 overflow-hidden rounded-xl border border-[#C89B45]/45 bg-white p-1 shadow-sm transition-transform group-hover:scale-105">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/lw-logo.jpg"
                alt="LW Organic лого"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#23101B]">
                LW <span className="text-[#166F52]">Organic</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E2443]">
                Candle &amp; Gift Atelier
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === pathname ||
                (item.href !== "/" && pathname.startsWith(item.href.split("?")[0]) && !item.href.includes("?"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-all ${
                    item.href === "/gifts"
                      ? "bg-[#8E2443]/10 text-[#8E2443] border border-[#8E2443]/25 hover:bg-[#8E2443] hover:text-[#FBF4EA]"
                      : active
                        ? "bg-[#2C1323] text-[#F5DFB0]"
                        : "text-[#3A1E2F] hover:bg-[#C89B45]/15 hover:text-[#23101B]"
                  }`}
                >
                  {item.href === "/gifts" && (
                    <Gift className="mr-1.5 inline-block h-3.5 w-3.5 -mt-0.5" />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Бүтээгдэхүүн хайх"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B] hover:border-[#C89B45] hover:bg-[#F5DFB0]/30 transition-colors"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Хадгалсан бэлгүүд"
              className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B] hover:border-[#8E2443] hover:text-[#8E2443] transition-colors"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#8E2443] px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Бэлгийн сагс нээх"
              className="velvet-pill-btn relative flex h-10 items-center gap-2 rounded-full px-3.5 sm:px-4 text-xs font-semibold"
            >
              <ShoppingBag className="h-4 w-4 text-[#ECC878]" />
              <span className="hidden sm:inline">Сагс</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ECC878] px-1.5 text-[11px] font-bold text-[#23101B]">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpenPath(mobileMenuOpen ? null : pathname)}
              aria-label="Цэс нээх"
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Inline Search Drawer */}
        {searchOpen && (
          <div className="border-t border-[#C89B45]/25 bg-[#F4E6D7]/95 px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-2xl gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Лаан цэцгийн баглаа, алтан алим, будда, бэлгийн багц хайх..."
                autoFocus
                className="flex-1 rounded-full border border-[#C89B45]/45 bg-[#FFFAF3] px-4 py-2.5 text-sm text-[#23101B] placeholder:text-[#7D6170] focus:border-[#8E2443] focus:outline-none"
              />
              <button
                type="submit"
                className="gold-foil-btn rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
              >
                Хайх
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#C89B45]/25 bg-[#23101B] px-4 py-4 text-[#FBF4EA]">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpenPath(null)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-white/10"
                >
                  <span>{item.label}</span>
                  <Flame className="h-3.5 w-3.5 text-[#ECC878]" />
                </Link>
              ))}
              <Link
                href="/account"
                onClick={() => setMenuOpenPath(null)}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-white/10"
              >
                <span>Миний булан</span>
                <Sparkles className="h-3.5 w-3.5 text-[#ECC878]" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
