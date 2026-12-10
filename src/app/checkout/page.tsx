"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  CreditCard,
  Gift,
  Landmark,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  User,
} from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { GIFT_RIBBONS, formatMnt } from "@/lib/catalog";
import {
  DELIVERY_ZONES,
  UB_DISTRICTS,
  calculateDeliveryFee,
} from "@/lib/order-config";
import type {
  DeliveryZoneId,
  EBarimtReceiptType,
  PaymentMethodId,
} from "@/lib/types";

const SAVED_ORDERS_KEY = "lworganic_orders_v1";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState(UB_DISTRICTS[0]);
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneId>("ub-standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EBarimtReceiptType>("B2C_RECEIPT");
  const [companyRd, setCompanyRd] = useState("");

  const [includeOrderCard, setIncludeOrderCard] = useState(false);
  const [ribbon, setRibbon] = useState<string>(GIFT_RIBBONS[0].label);
  const [giftRecipient, setGiftRecipient] = useState("");
  const [giftMessage, setGiftMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deliveryFee = calculateDeliveryFee(deliveryZone, cartSubtotal);
  const total = cartSubtotal + deliveryFee;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError("Таны сагс хоосон байна.");
      return;
    }
    if (!fullName.trim() || !phone.trim()) {
      setError("Захиалагчийн нэр болон утасны дугаараа бөглөнө үү.");
      return;
    }
    if (deliveryZone !== "pickup" && !address.trim()) {
      setError("Хүргэлтийн дэлгэрэнгүй хаягаа оруулна уу.");
      return;
    }
    if (ebarimtType === "B2B_RECEIPT" && !/^\d{7}$/.test(companyRd.trim())) {
      setError("Байгууллагын регистр (РД) яг 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            variantLabel: i.variantLabel,
            giftNote: i.giftNote,
          })),
          deliveryZone,
          paymentMethod,
          customer: {
            fullName: fullName.trim(),
            phone: phone.trim(),
            email: email.trim() || undefined,
            district,
            address: address.trim(),
            note: note.trim() || undefined,
          },
          giftCard: includeOrderCard
            ? {
                ribbon,
                recipient: giftRecipient.trim() || undefined,
                message: giftMessage.trim() || undefined,
              }
            : undefined,
          ebarimtType,
          ebarimtCompanyRd:
            ebarimtType === "B2B_RECEIPT" ? companyRd.trim() : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Захиалга үүсгэхэд алдаа гарлаа.");
        setSubmitting(false);
        return;
      }

      // Save order number in browser history
      try {
        const raw = window.localStorage.getItem(SAVED_ORDERS_KEY);
        const prev = raw ? (JSON.parse(raw) as string[]) : [];
        const next = [
          data.order.orderNumber,
          ...prev.filter((n) => n !== data.order.orderNumber),
        ].slice(0, 20);
        window.localStorage.setItem(SAVED_ORDERS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }

      clearCart();
      router.push(`/orders/${data.order.orderNumber}`);
    } catch {
      setError("Сүлжээний алдаа гарлаа. Дахин оролдоно уу.");
      setSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="jewel-card rounded-3xl p-10">
          <ShoppingBag className="mx-auto h-12 w-12 text-[#C89B45]" />
          <h1 className="mt-4 font-display text-3xl font-bold text-[#23101B]">
            Төлбөр төлөх бараа алга байна
          </h1>
          <p className="mt-2 text-xs text-[#664A59]">
            Эхлээд дэлгүүрээс гар хийцийн лаа, бэлгийн багцаа сонгон сагсанд нэмээрэй.
          </p>
          <Link
            href="/shop"
            className="gold-foil-btn mt-6 inline-block rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider"
          >
            Дэлгүүр рүү буцах
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8E2443]">
          LW Organic · Захиалга баталгаажуулах
        </p>
        <h1 className="mt-1 font-display text-4xl sm:text-5xl font-bold text-[#23101B]">
          Хүргэлт &amp; Төлбөр
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Delivery Zone */}
          <section className="jewel-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#23101B] flex items-center gap-2">
              <Truck className="h-5 w-5 text-[#8E2443]" />
              1. Хүргэлтийн бүс сонгох
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {DELIVERY_ZONES.map((z) => {
                const fee = calculateDeliveryFee(z.id, cartSubtotal);
                const selected = deliveryZone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setDeliveryZone(z.id)}
                    className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      selected
                        ? "border-[#8E2443] bg-[#23101B] text-[#FBF4EA] shadow-md"
                        : "border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B] hover:border-[#8E2443]/50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold leading-snug">{z.name}</span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          selected
                            ? "bg-[#ECC878] text-[#23101B]"
                            : "bg-[#F4E6D7] text-[#8E2443]"
                        }`}
                      >
                        {fee === 0 ? "Үнэгүй" : formatMnt(fee)}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] ${
                        selected ? "text-[#E7D8C5]/80" : "text-[#664A59]"
                      }`}
                    >
                      {z.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Customer Info */}
          <section className="jewel-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#23101B] flex items-center gap-2">
              <User className="h-5 w-5 text-[#166F52]" />
              2. Хүлээн авагчийн мэдээлэл
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4E3442] mb-1">
                  Овог, нэр *
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Жишээ: Б. Сарангэрэл"
                  className="w-full rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3.5 py-2.5 text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4E3442] mb-1">
                  Утасны дугаар *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9911xxxx"
                  className="w-full rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3.5 py-2.5 text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
                />
              </div>
            </div>

            {deliveryZone !== "pickup" && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4E3442] mb-1">
                    Дүүрэг / Аймаг
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3.5 py-2.5 text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
                  >
                    {UB_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4E3442] mb-1">
                    И-мэйл (заавал биш)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3.5 py-2.5 text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#4E3442] mb-1">
                    Хүргэлтийн дэлгэрэнгүй хаяг *
                  </label>
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Хороо, хотхон, байр, орц, давхар, тоот эсвэл аймгийн унааны мэдээлэл"
                    className="w-full rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3.5 py-2.5 text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#4E3442] mb-1">
                Нэмэлт тэмдэглэл (заавал биш)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Хүргэх цаг, орцны код эсвэл тусгай хүсэлт..."
                className="w-full rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3.5 py-2.5 text-sm text-[#23101B] focus:border-[#8E2443] focus:outline-none"
              />
            </div>
          </section>

          {/* Optional Gift Card */}
          <section className="jewel-card rounded-3xl p-5 sm:p-6 space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="flex items-center gap-2 font-display text-xl font-bold text-[#23101B]">
                <Gift className="h-5 w-5 text-[#8E2443]" />
                Бэлгийн ил захидал &amp; Тууз нэмэх (Үнэгүй)
              </span>
              <input
                type="checkbox"
                checked={includeOrderCard}
                onChange={(e) => setIncludeOrderCard(e.target.checked)}
                className="h-4 w-4 accent-[#8E2443]"
              />
            </label>
            {includeOrderCard && (
              <div className="space-y-3 pt-2 border-t border-[#C89B45]/25">
                <div className="grid sm:grid-cols-2 gap-3">
                  <select
                    value={ribbon}
                    onChange={(e) => setRibbon(e.target.value)}
                    className="rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3.5 py-2 text-xs text-[#23101B]"
                  >
                    {GIFT_RIBBONS.map((r) => (
                      <option key={r.id} value={r.label}>
                        🎀 {r.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={giftRecipient}
                    onChange={(e) => setGiftRecipient(e.target.value)}
                    placeholder="Хэнд (Жишээ: Хайрт ээждээ)"
                    className="rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3.5 py-2 text-xs text-[#23101B]"
                  />
                </div>
                <textarea
                  rows={2}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Ил захидлын мэндчилгээ..."
                  className="w-full rounded-xl border border-[#C89B45]/40 bg-[#FFFAF3] px-3.5 py-2 text-xs text-[#23101B]"
                />
              </div>
            )}
          </section>

          {/* 3. Payment Method */}
          <section className="jewel-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#23101B] flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#C89B45]" />
              3. Төлбөрийн хэрэгсэл
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("qpay")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left cursor-pointer ${
                  paymentMethod === "qpay"
                    ? "border-[#166F52] bg-[#166F52] text-white"
                    : "border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B]"
                }`}
              >
                <Sparkles className="h-5 w-5 shrink-0 mt-0.5 text-[#ECC878]" />
                <div>
                  <div className="text-sm font-bold">QPay QR (Шууд баталгаажна)</div>
                  <div className="text-[11px] opacity-85">
                    Хаан, Голомт, ХХБ, Төрийн банк, SocialPay, MonPay
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("bank_transfer")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left cursor-pointer ${
                  paymentMethod === "bank_transfer"
                    ? "border-[#23101B] bg-[#23101B] text-[#FBF4EA]"
                    : "border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B]"
                }`}
              >
                <Landmark className="h-5 w-5 shrink-0 mt-0.5 text-[#ECC878]" />
                <div>
                  <div className="text-sm font-bold">Дансаар шилжүүлэх</div>
                  <div className="text-[11px] opacity-85">
                    Захиалгын дугаараа гүйлгээний утгад бичнэ
                  </div>
                </div>
              </button>
            </div>
          </section>

          {/* 4. eBarimt */}
          <section className="jewel-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#23101B] flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#166F52]" />
              4. И-Баримт (eBarimt)
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setEbarimtType("B2C_RECEIPT")}
                className={`rounded-2xl border px-4 py-3 text-xs font-bold cursor-pointer ${
                  ebarimtType === "B2C_RECEIPT"
                    ? "border-[#8E2443] bg-[#8E2443] text-white"
                    : "border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B]"
                }`}
              >
                Хувь хүн (Сугалаатай)
              </button>
              <button
                type="button"
                onClick={() => setEbarimtType("B2B_RECEIPT")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-2xl border px-4 py-3 text-xs font-bold cursor-pointer ${
                  ebarimtType === "B2B_RECEIPT"
                    ? "border-[#8E2443] bg-[#8E2443] text-white"
                    : "border-[#C89B45]/35 bg-[#FFFAF3] text-[#23101B]"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                Байгууллага (ААН)
              </button>
            </div>

            {ebarimtType === "B2B_RECEIPT" && (
              <div>
                <label className="block text-xs font-semibold text-[#4E3442] mb-1">
                  Байгууллагын регистр (7 оронтой тоо) *
                </label>
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  maxLength={7}
                  value={companyRd}
                  onChange={(e) => setCompanyRd(e.target.value.replace(/\D/g, ""))}
                  placeholder="Жишээ: 5116461"
                  className="w-full rounded-xl border border-[#C89B45]/45 bg-[#FFFAF3] px-3.5 py-2.5 text-sm font-mono text-[#23101B] focus:border-[#8E2443] focus:outline-none"
                />
              </div>
            )}
          </section>
        </div>

        {/* Right Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="emerald-salon-bg rounded-[2rem] border border-[#D4A44C]/45 p-6 text-[#FBF4EA] shadow-2xl space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#ECC878]">
              Таны захиалга ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantLabel || "std"}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#D4A44C]/25 bg-black/22 p-2.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold text-[#FFF8EE]">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[#E7D8C5]/75">
                      {item.quantity} ш × {formatMnt(item.price)}
                    </div>
                    {item.variantLabel && (
                      <div className="text-[10px] text-[#ECC878]">
                        🎀 {item.variantLabel}
                      </div>
                    )}
                  </div>
                  <div className="text-xs font-bold text-[#ECC878]">
                    {formatMnt(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[#D4A44C]/25 pt-4 text-sm">
              <div className="flex justify-between text-[#E7D8C5]">
                <span>Барааны дүн</span>
                <span>{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#E7D8C5]">
                <span>Хүргэлтийн төлбөр</span>
                <span>{deliveryFee === 0 ? "Үнэгүй" : formatMnt(deliveryFee)}</span>
              </div>
              <div className="flex justify-between items-baseline border-t border-[#D4A44C]/25 pt-3">
                <span className="font-semibold">Нийт төлөх</span>
                <span className="font-display text-3xl font-bold text-[#ECC878]">
                  {formatMnt(total)}
                </span>
              </div>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-400/50 bg-red-950/60 px-4 py-3 text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="gold-foil-btn w-full rounded-full py-4 text-xs sm:text-sm font-bold uppercase tracking-wider cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? "Захиалга үүсгэж байна..."
                : `Захиалга баталгаажуулах · ${formatMnt(total)}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
