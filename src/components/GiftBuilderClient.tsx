"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Gift, Ribbon, ShoppingBag, Sparkles } from "lucide-react";
import {
  GIFT_OCCASIONS,
  GIFT_RIBBONS,
  PRODUCTS,
  formatMnt,
  getEffectivePrice,
} from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";

const SAMPLE_MESSAGES: Record<string, string> = {
  birthday:
    "Төрсөн өдрийн халуун мэнд хүргэе! Амьдралын тань өдөр бүр энэ лааны дөл шиг дулаан, цэцэгс шиг анхилуун байх болтугай.",
  woman:
    "Хамгийн хайрт, үзэсгэлэнт чамдаа мөнхөд гандахгүй цэцгийн баглаа, дулаахан гэрэл бэлэглэж байна.",
  vip:
    "Гэр бүлийн тань аз жаргал, эв найрамдал мөнхөд бадамлан асаж байхыг ерөөе. Халуун баяр хүргэе!",
  energy:
    "Гэр оронд тань амар амгалан, эерэг энерги, элбэг дэлбэг буян хишиг дүүрэн байх болтугай.",
  souvenir:
    "Сайхан дурсамж болон үлдэх жижигхэн ч гэлээ чин сэтгэлийн бэлэг минь таалагдана гэдэгт итгэж байна.",
  holiday:
    "Баярын мэнд хүргэе! Амжилт бүтээл, гэрэл гэгээгээр дүүрэн гайхамшигт өдрүүдийг хүсэн ерөөе.",
};

export function GiftBuilderClient() {
  const sp = useSearchParams();
  const initialOccasion = sp.get("occasion") || "woman";
  const { addToCart } = useStore();

  const [occasionId, setOccasionId] = useState<string>(initialOccasion);
  const [selectedProductId, setSelectedProductId] = useState<number>(503602); // Том сагстай лаан цэцгийн баглаа
  const [ribbonId, setRibbonId] = useState<string>(GIFT_RIBBONS[0].id);
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState(
    SAMPLE_MESSAGES[initialOccasion] || SAMPLE_MESSAGES.woman
  );

  const occasion =
    GIFT_OCCASIONS.find((o) => o.id === occasionId) ?? GIFT_OCCASIONS[1];
  const ribbon =
    GIFT_RIBBONS.find((r) => r.id === ribbonId) ?? GIFT_RIBBONS[0];

  const suggestedProducts = useMemo(() => {
    const scored = PRODUCTS.filter((p) => p.images.length > 0).map((p) => {
      let score = 0;
      const lower = p.name.toLowerCase();
      if (occasionId === "birthday" && (lower.includes("төрсөн өдөр") || lower.includes("багц"))) score += 3;
      if (occasionId === "woman" && (lower.includes("бүсгүй") || lower.includes("баглаа") || lower.includes("сарнай"))) score += 3;
      if (occasionId === "vip" && getEffectivePrice(p) >= 200000) score += 3;
      if (occasionId === "energy" && (lower.includes("будда") || lower.includes("энерги") || lower.includes("8н өнгийн"))) score += 4;
      if (occasionId === "souvenir" && (p.collectionTag === "decor-souvenir" || getEffectivePrice(p) <= 65000)) score += 3;
      if (occasionId === "holiday" && (lower.includes("шинэ жил") || p.collectionTag === "gift-set")) score += 3;
      return { p, score };
    });
    scored.sort((a, b) => b.score - a.score || b.p.id - a.p.id);
    return scored.slice(0, 12).map((s) => s.p);
  }, [occasionId]);

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? suggestedProducts[0];

  function handleSelectOccasion(id: string) {
    setOccasionId(id);
    if (SAMPLE_MESSAGES[id]) {
      setMessage(SAMPLE_MESSAGES[id]);
    }
  }

  function handleAddGift() {
    if (!selectedProduct) return;
    addToCart(selectedProduct, 1, {
      variantLabel: ribbon.label,
      giftNote: {
        occasion: occasion.label,
        ribbon: ribbon.label,
        recipient: recipient.trim() || undefined,
        message: message.trim() || undefined,
      },
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      {/* Header Banner */}
      <div className="velvet-atelier-bg rounded-[2rem] border border-[#D4A44C]/40 p-7 sm:p-10 text-[#FBF4EA] mb-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ECC878]/50 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ECC878]">
          <Gift className="h-3.5 w-3.5" />
          LW Organic · Бэлгийн урлан
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-[#FFF8EE]">
          Өөрийн гараар <span className="italic text-[#ECC878]">бэлгийн багц &amp; ил захидал</span> угсрах
        </h1>
        <p className="mt-2 max-w-2xl text-xs sm:text-sm text-[#E7D8C5]/88">
          Бүтээлээ сонгоод, торгон туузны өнгө болон сэтгэлийн мэндчилгээгээ бичээрэй.
          Таны захиалгад бэлгийн хайрцаг, тууз, лац болон ил захидал үнэгүй дагалдана.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive 4 Steps */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Occasion */}
          <section className="jewel-card rounded-3xl p-5 sm:p-6">
            <h2 className="font-display text-2xl font-bold text-[#23101B]">
              1. Ямар баярт зориулах вэ?
            </h2>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {GIFT_OCCASIONS.map((occ) => (
                <button
                  key={occ.id}
                  type="button"
                  onClick={() => handleSelectOccasion(occ.id)}
                  className={`flex items-center gap-2 rounded-2xl border px-3.5 py-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                    occasionId === occ.id
                      ? "border-[#8E2443] bg-[#8E2443] text-[#FBF4EA] shadow-md"
                      : "border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B] hover:border-[#8E2443]/50"
                  }`}
                >
                  <span className="text-base">{occ.emoji}</span>
                  <span>{occ.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Step 2: Product Pick */}
          <section className="jewel-card rounded-3xl p-5 sm:p-6">
            <h2 className="font-display text-2xl font-bold text-[#23101B]">
              2. Лаа эсвэл бэлгийн багцаа сонгох
            </h2>
            <p className="mt-1 text-xs text-[#664A59]">
              &ldquo;{occasion.label}&rdquo; баярт хамгийн их тохирох LW Organic бүтээлүүд:
            </p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
              {suggestedProducts.map((p) => {
                const active = selectedProduct?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProductId(p.id)}
                    className={`relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#166F52] ring-2 ring-[#166F52]/40 bg-[#F4E6D7]"
                        : "border-[#C89B45]/30 bg-[#FFFAF3] hover:border-[#C89B45]"
                    }`}
                  >
                    <div className="aspect-square w-full overflow-hidden bg-[#F2E3D2]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.images[0] || "/images/lw-logo.jpg"}
                        alt={p.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {active && (
                      <span className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#166F52] text-white shadow">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                    <div className="p-2.5">
                      <div className="line-clamp-2 text-[11px] font-bold text-[#23101B]">
                        {p.name}
                      </div>
                      <div className="mt-1 text-xs font-bold text-[#8E2443]">
                        {formatMnt(getEffectivePrice(p))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 3: Ribbon */}
          <section className="jewel-card rounded-3xl p-5 sm:p-6">
            <h2 className="font-display text-2xl font-bold text-[#23101B] flex items-center gap-2">
              <Ribbon className="h-5 w-5 text-[#8E2443]" />
              3. Торгон тууз ба лац сонгох (Үнэгүй)
            </h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {GIFT_RIBBONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRibbonId(r.id)}
                  className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                    ribbonId === r.id
                      ? "border-[#23101B] bg-[#23101B] text-[#FBF4EA]"
                      : "border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B] hover:border-[#C89B45]"
                  }`}
                >
                  <span
                    className="mt-0.5 h-6 w-6 shrink-0 rounded-full border-2 border-white shadow"
                    style={{ backgroundColor: r.hex }}
                  />
                  <div>
                    <div className="text-xs font-bold">{r.label}</div>
                    <div
                      className={`mt-0.5 text-[11px] ${
                        ribbonId === r.id ? "text-[#E7D8C5]/80" : "text-[#664A59]"
                      }`}
                    >
                      {r.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Step 4: Message */}
          <section className="jewel-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#23101B]">
              4. Ил захидлын мэндчилгээ бичих
            </h2>
            <div>
              <label className="block text-xs font-semibold text-[#4E3442] mb-1.5">
                Хүлээн авагчийн нэр (заавал биш)
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Жишээ: Хайрт ээждээ / Анужин-д"
                className="w-full rounded-2xl border border-[#C89B45]/40 bg-[#FFFAF3] px-4 py-2.5 text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E3442] mb-1.5">
                Мэндчилгээний үг
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={280}
                placeholder="Сэтгэлийн сайхан үгээ бичээрэй..."
                className="w-full rounded-2xl border border-[#C89B45]/40 bg-[#FFFAF3] px-4 py-3 text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
              />
              <div className="mt-1 text-right text-[11px] text-[#664A59]">
                {message.length}/280 тэмдэгт
              </div>
            </div>
          </section>
        </div>

        {/* Right: Sticky Live Luxury Gift Box Preview */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="emerald-salon-bg rounded-[2rem] border border-[#D4A44C]/45 p-6 text-[#FBF4EA] shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ECC878]">
                Таны бэлгийн урьдчилсан харагдац
              </span>
              <Sparkles className="h-4 w-4 text-[#ECC878]" />
            </div>

            {selectedProduct && (
              <div className="flex items-center gap-4 rounded-2xl border border-[#D4A44C]/35 bg-black/25 p-3.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedProduct.images[0] || "/images/lw-logo.jpg"}
                  alt={selectedProduct.name}
                  className="h-20 w-20 rounded-xl object-cover border border-[#ECC878]/40"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold text-[#ECC878]">
                    {occasion.emoji} {occasion.label}
                  </div>
                  <div className="font-display text-lg font-bold leading-snug text-[#FFF8EE] line-clamp-2">
                    {selectedProduct.name}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#ECC878]">
                    {formatMnt(getEffectivePrice(selectedProduct))}
                  </div>
                </div>
              </div>
            )}

            {/* Live Greeting Card Preview */}
            <div className="relative overflow-hidden rounded-3xl border border-[#D4A44C]/55 bg-[#FBF4EA] p-6 text-[#23101B] shadow-xl">
              {/* Colored Ribbon Strip */}
              <div
                className="absolute inset-x-0 top-0 h-2.5"
                style={{ backgroundColor: ribbon.hex }}
              />
              <div className="flex items-center justify-between border-b border-[#C89B45]/25 pb-3 pt-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8E2443]">
                  LW Organic · Ил захидал
                </span>
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white shadow"
                  style={{ backgroundColor: ribbon.hex }}
                >
                  LW
                </span>
              </div>

              {recipient.trim() && (
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#166F52]">
                  Хүндэт {recipient.trim()}-д:
                </p>
              )}

              <p className="mt-3 font-display text-2xl italic leading-snug text-[#23101B] min-h-[84px]">
                &ldquo;{message.trim() || "Сэтгэлийн сайхан үг тань энд хэвлэгдэнэ..."}&rdquo;
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[#C89B45]/20 pt-3 text-[11px] text-[#664A59]">
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-3 w-3 rounded-full"
                    style={{ backgroundColor: ribbon.hex }}
                  />
                  {ribbon.label}
                </span>
                <span className="font-bold text-[#166F52]">+0₮ үнэгүй</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddGift}
              className="gold-foil-btn w-full inline-flex items-center justify-center gap-2 rounded-full py-4 text-xs sm:text-sm font-bold uppercase tracking-wider cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                Бэлгийн сагсанд нэмэх ·{" "}
                {selectedProduct ? formatMnt(getEffectivePrice(selectedProduct)) : ""}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
