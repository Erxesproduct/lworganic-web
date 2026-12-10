import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Gift,
  MapPin,
  Package,
  Scissors,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  COLLECTION_META,
  GIFT_OCCASIONS,
  PRODUCTS,
  SHOP,
  getFeaturedProducts,
  getProductsByCollection,
} from "@/lib/catalog";
import type { CollectionTag } from "@/lib/types";
import { HeroCandleAtelier } from "@/components/HeroCandleAtelier";
import { ProductCard } from "@/components/ProductCard";

const COLLECTION_ORDER: CollectionTag[] = [
  "candle-bouquet",
  "gift-set",
  "sculptural-candle",
  "decor-souvenir",
  "bath-soap",
];

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const bouquets = getProductsByCollection("candle-bouquet").slice(0, 4);
  const souvenirs = getProductsByCollection("decor-souvenir").slice(0, 4);

  return (
    <div>
      {/* 1. Full-Bleed Jewel Candlelight Atelier Hero */}
      <HeroCandleAtelier productCount={PRODUCTS.length} />

      {/* 2. Five Signature Collections Ribbon */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8E2443]">
              LW Organic · Цуглуулгууд
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#23101B]">
              Төрөл бүрээр бэлгээ сонгох
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#166F52] hover:text-[#8E2443] transition-colors"
          >
            <span>Бүх {PRODUCTS.length} бүтээгдэхүүн</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {COLLECTION_ORDER.map((tag) => {
            const meta = COLLECTION_META[tag];
            const items = getProductsByCollection(tag);
            const cover = items[0]?.images[0] || "/images/lw-logo.jpg";
            return (
              <Link
                key={tag}
                href={`/shop?collection=${tag}`}
                className="group relative overflow-hidden rounded-3xl border border-[#C89B45]/35 bg-[#23101B] aspect-[3/3.8] flex flex-col justify-end p-4 shadow-lg transition-transform duration-500 hover:-translate-y-1.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cover}
                  alt={meta.label}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B0B15]/95 via-[#2C1323]/45 to-transparent" />
                <div className="relative z-10">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold text-[#FBF4EA] mb-2"
                    style={{ backgroundColor: meta.accent }}
                  >
                    {items.length} бүтээл
                  </span>
                  <h3 className="font-display text-xl font-bold leading-tight text-[#FFF8EE] group-hover:text-[#ECC878] transition-colors">
                    {meta.label}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Curated Featured Masterpieces */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#166F52]">
              Хамгийн их эрэлттэй
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-5xl font-bold text-[#23101B]">
              Онцлох лаа ба бэлгийн багцууд
            </h2>
          </div>
          <Link
            href="/shop?sort=featured"
            className="velvet-pill-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
          >
            <span>Бүгдийг үзэх</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#ECC878]" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Deep Velvet Plum & Emerald Gift Box Atelier Callout */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <div className="velvet-atelier-bg relative overflow-hidden rounded-[2rem] border border-[#D4A44C]/40 p-7 sm:p-12 text-[#FBF4EA] shadow-2xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ECC878]/50 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ECC878]">
                <Gift className="h-3.5 w-3.5" />
                Хувийн захиалгат бэлгийн урлан
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-[#FFF8EE]">
                Сэтгэлийн үгээ <span className="italic text-[#ECC878]">алтан лацтай ил захидалд</span> шивнээрэй
              </h2>
              <p className="text-sm leading-relaxed text-[#E7D8C5]/90 max-w-xl">
                Ямар баярт зориулахаа сонгоод, торгон туузны өнгө болон хүлээн авагчид
                зориулсан мэндчилгээний үгээ бичээрэй. Бид таны бэлгийг хайрцаг, тууз,
                ил захидлын хамт нямбайлан боож хүргэнэ.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {GIFT_OCCASIONS.map((occ) => (
                  <Link
                    key={occ.id}
                    href={`/gifts?occasion=${occ.id}`}
                    className="rounded-full border border-[#D4A44C]/35 bg-black/25 px-3.5 py-1.5 text-xs font-medium text-[#F5DFB0] hover:border-[#ECC878] hover:bg-[#D4A44C]/25 transition-colors"
                  >
                    <span className="mr-1.5">{occ.emoji}</span>
                    {occ.label}
                  </Link>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/gifts"
                  className="gold-foil-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider"
                >
                  <span>Бэлэг угсарч эхлэх</span>
                  <Sparkles className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#ECC878]/35 bg-[#FBF4EA] p-6 text-[#23101B] shadow-2xl rotate-0 lg:rotate-1">
                <div className="flex items-center justify-between border-b border-[#C89B45]/30 pb-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8E2443]">
                    LW Organic · Ил захидал
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8E2443] text-[#ECC878] text-xs font-bold shadow">
                    LW
                  </span>
                </div>
                <p className="mt-4 font-display text-2xl italic leading-snug text-[#23101B]">
                  &ldquo;Хамгийн сайхан өдөрт чинь дулаахан гэрэл, анхилуун цэцэгсийн
                  баяр баясгалан бэлэглэе.&rdquo;
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-[#664A59]">
                  <span>🎀 Алтан торгон тууз + Бордо лац</span>
                  <span className="font-bold text-[#166F52]">Үнэгүй дагалдана</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Signature Floral Candle Bouquets */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8E2443]">
              Мөнхөд гандахгүй цэцгийн баглаа
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#23101B]">
              Лаан цэцгийн баглаа ба Сагс
            </h2>
          </div>
          <Link
            href="/shop?collection=candle-bouquet"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8E2443] hover:text-[#23101B]"
          >
            <span>Бүх баглаа үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {bouquets.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Souvenirs & Home Decor */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#166F52]">
              5,000₮ – 130,000₮ хүртэлх
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#23101B]">
              Декор ба Дурсгалын сувинер
            </h2>
          </div>
          <Link
            href="/shop?collection=decor-souvenir"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#166F52] hover:text-[#23101B]"
          >
            <span>Бүх сувинер үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {souvenirs.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. Candle Care & Ritual Section */}
      <section className="emerald-salon-bg py-16 text-[#FBF4EA] border-y border-[#D4A44C]/30">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#ECC878]">
              LW Organic · Урлагийн лаа арчилгаа
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#FFF8EE]">
              Лаагаа хамгийн удаан, төгс асаах 3 алхам
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-[#D4A44C]/35 bg-black/22 p-6 backdrop-blur-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4A44C]/20 text-[#ECC878] mb-4">
                <Scissors className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#ECC878]">
                1. Голыг 5мм богиносгох
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#E7D8C5]/85">
                Асаах бүрийн өмнө лааны голыг 5 мм болгон тэгшилснээр утаагүй,
                жигд, тод алтлаг дөлтэй удаан шатна.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D4A44C]/35 bg-black/22 p-6 backdrop-blur-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#166F52]/35 text-[#88ECC9] mb-4">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#ECC878]">
                2. Халуунд тэсвэртэй суурь
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#E7D8C5]/85">
                Хэлбэртэй ба цэцгэн лааг алтлаг суурь эсвэл шаазан тавган дээр
                байрлуулж, салхигүй орчинд 2–3 цаг асаахад үнэр бүрэн задарна.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D4A44C]/35 bg-black/22 p-6 backdrop-blur-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8E2443]/35 text-[#FFB4C8] mb-4">
                <Package className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#ECC878]">
                3. Нарны шууд тусгалаас хамгаалах
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#E7D8C5]/85">
                Бэлгийн лаан цэцгийн баглааг сэрүүн, сүүдэр газарт байрлуулбал
                өнгө болон анхилуун үнэрээ олон сарын турш хадгална.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Delivery & Store Trust Strip */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="jewel-card rounded-3xl p-5 flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8E2443]/12 text-[#8E2443]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#23101B]">
                УБ 5,000₮ хүргэлт
              </h3>
              <p className="mt-1 text-xs text-[#664A59]">
                24–48 цагт хүргэнэ. 500,000₮+ захиалгад хүргэлт үнэгүй.
              </p>
            </div>
          </div>

          <div className="jewel-card rounded-3xl p-5 flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#166F52]/12 text-[#166F52]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#23101B]">
                QPay &amp; eBarimt
              </h3>
              <p className="mt-1 text-xs text-[#664A59]">
                Бүх банкны аппаар шууд төлөх болон хувь хүн/ААН баримт.
              </p>
            </div>
          </div>

          <div className="jewel-card rounded-3xl p-5 flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C89B45]/18 text-[#7A5613]">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#23101B]">
                Орон нутгийн шуудан
              </h3>
              <p className="mt-1 text-xs text-[#664A59]">
                Монгол шуудан болон Нарантуулын өргөтгөлөөс илгээнэ.
              </p>
            </div>
          </div>

          <div className="jewel-card rounded-3xl p-5 flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#6B2D5C]/12 text-[#5B214E]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#23101B]">
                Сансар урлан
              </h3>
              <p className="mt-1 text-xs text-[#664A59]">
                {SHOP.address} · Утас: {SHOP.phone}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
