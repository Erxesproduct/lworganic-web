"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Package, Search } from "lucide-react";

const SAVED_ORDERS_KEY = "lworganic_orders_v1";

export default function OrdersPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recentNumbers, setRecentNumbers] = useState<string[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(SAVED_ORDERS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setRecentNumbers(parsed);
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    if (!cleaned) return;
    router.push(`/orders/${encodeURIComponent(cleaned)}`);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">
      <div className="velvet-atelier-bg rounded-[2rem] border border-[#D4A44C]/40 p-7 sm:p-10 text-[#FBF4EA]">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ECC878]/50 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ECC878]">
          <Package className="h-3.5 w-3.5" />
          Захиалга хянах
        </span>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#FFF8EE]">
          Таны захиалга ба Баримт
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#E7D8C5]/85">
          Захиалгын дугаараа (жишээ: LW-261210-1234) оруулж QPay төлбөр, хүргэлтийн явц болон eBarimt баримтаа шалгаарай.
        </p>

        <form onSubmit={handleLookup} className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E2443]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="LW-xxxxxx-xxxx захиалгын дугаар..."
              className="w-full rounded-full border border-[#D4A44C]/50 bg-[#FFFAF3] pl-11 pr-4 py-3 text-sm font-mono text-[#23101B] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="gold-foil-btn rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Шалгах
          </button>
        </form>
      </div>

      {recentNumbers.length > 0 && (
        <section className="jewel-card rounded-3xl p-6">
          <h2 className="font-display text-2xl font-bold text-[#23101B] mb-4">
            Сүүлд хийсэн захиалгууд
          </h2>
          <div className="space-y-2.5">
            {recentNumbers.map((num) => (
              <Link
                key={num}
                href={`/orders/${num}`}
                className="flex items-center justify-between rounded-2xl border border-[#C89B45]/30 bg-[#FFFAF3] px-4 py-3 hover:border-[#8E2443] transition-colors"
              >
                <span className="font-mono text-sm font-bold text-[#23101B]">{num}</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8E2443]">
                  Дэлгэрэнгүй <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
