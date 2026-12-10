"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Gift, Sparkles } from "lucide-react";
import { CandlelightAmbiance } from "@/components/CandlelightAmbiance";

const MOODS = [
  {
    id: "gold" as const,
    label: "Алтан дөл",
    note: "Романтик & Тансаг бэлэг",
    overlay: "from-[#1A0B14]/92 via-[#2A1221]/68 to-[#1A0B14]/35",
    ring: "border-[#ECC878]/65 bg-[#D4A44C]/22 text-[#F5DFB0]",
  },
  {
    id: "emerald" as const,
    label: "Маргад цэцэрлэг",
    note: "Байгалийн тайвшруулах үнэр",
    overlay: "from-[#0A221B]/92 via-[#12352B]/68 to-[#10261F]/35",
    ring: "border-[#39B58C]/60 bg-[#166F52]/28 text-[#D8F7EC]",
  },
  {
    id: "crimson" as const,
    label: "Бордо сарнай",
    note: "Баярын баглаа & Дурсамж",
    overlay: "from-[#260A16]/92 via-[#4A1429]/66 to-[#2B0C19]/35",
    ring: "border-[#E36F93]/60 bg-[#8E2443]/30 text-[#FFE1EB]",
  },
];

export function HeroCandleAtelier({ productCount }: { productCount: number }) {
  const [moodIndex, setMoodIndex] = useState(0);
  const current = MOODS[moodIndex];

  return (
    <section className="relative overflow-hidden bg-[#1B0B15] text-[#FBF4EA]">
      {/* Background Editorial Photograph */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-candle-atelier.jpg"
          alt="LW Organic гар хийцийн лаан цэцгийн баглаа ба бэлгийн урлан"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-r transition-all duration-700 ${current.overlay}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B0B15] via-transparent to-[#1B0B15]/35" />
      </div>

      {/* Animated Candlelight Glow & Rising Embers */}
      <CandlelightAmbiance mood={current.id} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:py-22 lg:py-28">
        <div className="max-w-2xl">
          {/* Atelier Wax-Seal Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ECC878]/45 bg-[#23101B]/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ECC878] backdrop-blur-md">
            <Flame className="h-3.5 w-3.5 text-[#ECC878] animate-pulse" />
            <span>LW Organic DIY House · Улаанбаатар</span>
          </div>

          <h1 className="mt-6 font-display text-4xl sm:text-6xl lg:text-[66px] font-bold leading-[1.06] tracking-tight text-[#FFF8EE]">
            Гэрэл, анхилуун үнэрээр{" "}
            <span className="italic text-[#ECC878]">мөнхөд дурсагдах</span>{" "}
            гар хийцийн бэлэг
          </h1>

          <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#EFE2D2]/90">
            Гараар нэг бүрчлэн урласан лаан цэцгийн баглаа, алтан савтай анхилуун
            лаа, энергийн 8 өнгийн багц болон дурсгалын сувинер — хайрцаг, торгон
            тууз, ил захидалтай бэлэглэхэд бэлэн.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/shop"
              className="gold-foil-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider"
            >
              <span>Цуглуулга үзэх</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/gifts"
              className="inline-flex items-center gap-2 rounded-full border border-[#ECC878]/55 bg-[#23101B]/65 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F5DFB0] backdrop-blur-md hover:bg-[#8E2443] hover:border-[#E36F93] hover:text-white transition-all"
            >
              <Gift className="h-4 w-4 text-[#ECC878]" />
              <span>Бэлэг &amp; Ил захидал угсрах</span>
            </Link>
          </div>

          {/* Interactive Candlelight Mood Switcher */}
          <div className="mt-10 rounded-2xl border border-[#D4A44C]/30 bg-[#1B0B15]/68 p-3.5 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#ECC878]">
                <Sparkles className="h-3.5 w-3.5" />
                Лааны гэрлийн уур амьсгал сонгох
              </span>
              <span className="text-[11px] text-[#E7D8C5]/80">{current.note}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {MOODS.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMoodIndex(i)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    i === moodIndex
                      ? m.ring
                      : "border-white/15 bg-white/5 text-[#E7D8C5]/75 hover:bg-white/10"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Trust Highlights */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#D4A44C]/25 pt-6">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#ECC878]">
                {productCount}+
              </div>
              <div className="text-[11px] text-[#E7D8C5]/80">Гар хийцийн бүтээл</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#ECC878]">
                24–48ц
              </div>
              <div className="text-[11px] text-[#E7D8C5]/80">УБ хот ба орон нутаг</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#ECC878]">
                100%
              </div>
              <div className="text-[11px] text-[#E7D8C5]/80">Бэлгийн савлагаатай</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
