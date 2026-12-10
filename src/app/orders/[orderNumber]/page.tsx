"use client";

import React, { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Gift,
  Landmark,
  Printer,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import type { OrderRecord } from "@/lib/types";
import { formatMnt } from "@/lib/catalog";
import { BANK_TRANSFER_INFO, ORDER_STATUSES } from "@/lib/order-config";

const STEP_LIST = [
  ORDER_STATUSES.pending_payment,
  ORDER_STATUSES.paid,
  ORDER_STATUSES.confirmed,
  ORDER_STATUSES.preparing,
  ORDER_STATUSES.shipped,
  ORDER_STATUSES.delivered,
];

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = use(params);
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadOrder = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/orders?orderNumber=${encodeURIComponent(orderNumber)}`,
        { cache: "no-store" }
      );
      if (!res.ok) {
        setError("Энэ дугаартай захиалга олдсонгүй.");
        setLoading(false);
        return;
      }
      const data = await res.json();
      setOrder(data.order);
      setError(null);
    } catch {
      setError("Захиалга ачаалахад алдаа гарлаа.");
    } finally {
      setLoading(false);
    }
  }, [orderNumber]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadOrder();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadOrder]);

  async function handleConfirmPayment() {
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber, action: "confirm_payment" }),
      });
      const data = await res.json();
      if (res.ok && data.order) {
        setOrder(data.order);
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleCheckQPay() {
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber, action: "check_qpay" }),
      });
      const data = await res.json();
      if (res.ok && data.order) {
        setOrder(data.order);
      }
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-[#664A59]">
        Захиалгын мэдээллийг ачааллаж байна...
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="jewel-card rounded-3xl p-10">
          <h1 className="font-display text-3xl font-bold text-[#23101B]">
            {error || "Захиалга олдсонгүй"}
          </h1>
          <Link
            href="/orders"
            className="gold-foil-btn mt-6 inline-block rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider"
          >
            Буцах
          </Link>
        </div>
      </div>
    );
  }

  const statusMeta = ORDER_STATUSES[order.status];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      {/* Top Status Banner */}
      <div className="velvet-atelier-bg rounded-[2rem] border border-[#D4A44C]/40 p-6 sm:p-9 text-[#FBF4EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ECC878]">
            LW Organic · Захиалгын баримт
          </p>
          <h1 className="mt-1 font-mono text-2xl sm:text-4xl font-bold text-[#FFF8EE]">
            {order.orderNumber}
          </h1>
          <p className="mt-1.5 text-xs text-[#E7D8C5]/85">
            Төлөв: <strong className="text-[#ECC878]">{statusMeta.label}</strong> ·{" "}
            {order.deliveryZoneName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ECC878]/50 bg-white/10 px-4 py-2 text-xs font-semibold text-[#F5DFB0] hover:bg-white/20 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Хэвлэх
          </button>
          <Link
            href="/shop"
            className="gold-foil-btn rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider"
          >
            Дэлгүүр рүү
          </Link>
        </div>
      </div>

      {/* 6-Step Progress Bar */}
      <div className="jewel-card rounded-3xl p-5 sm:p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {STEP_LIST.map((st) => {
            const done = statusMeta.step >= st.step;
            return (
              <div
                key={st.id}
                className={`rounded-2xl border p-3 text-center transition-all ${
                  done
                    ? "border-[#166F52]/50 bg-[#166F52]/10 text-[#115E45]"
                    : "border-[#C89B45]/25 bg-[#FFFAF3] text-[#664A59]"
                }`}
              >
                <div
                  className={`mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    done
                      ? "bg-[#166F52] text-white"
                      : "bg-[#23101B]/10 text-[#664A59]"
                  }`}
                >
                  {done ? "✓" : st.step}
                </div>
                <div className="text-[11px] font-bold leading-tight">{st.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Payment & eBarimt */}
        <div className="lg:col-span-6 space-y-6">
          {/* Payment Section */}
          {order.paymentStatus !== "paid" ? (
            <section className="emerald-salon-bg rounded-[2rem] border border-[#D4A44C]/45 p-6 text-[#FBF4EA] space-y-5">
              {order.paymentMethod === "qpay" && order.qpay ? (
                <>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <QrCode className="h-5 w-5 text-[#ECC878]" />
                      <h2 className="font-display text-2xl font-bold text-[#ECC878]">
                        QPay QR Төлбөр
                      </h2>
                    </div>
                    <span className="rounded-full border border-[#ECC878]/50 bg-black/30 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#ECC878]">
                      {order.qpay.mode === "live" ? "Live QPay" : "Sandbox Demo"}
                    </span>
                  </div>

                  <div className="mx-auto w-56 rounded-3xl border-2 border-[#ECC878] bg-[#FBF4EA] p-4 shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={order.qpay.qrImage}
                      alt="QPay QR код"
                      className="h-48 w-48 mx-auto object-contain"
                    />
                  </div>

                  <div className="text-center">
                    <div className="text-xs text-[#E7D8C5]/80">Төлөх дүн</div>
                    <div className="font-display text-3xl font-bold text-[#ECC878]">
                      {formatMnt(order.total)}
                    </div>
                  </div>

                  {/* Bank App Deeplinks */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {order.qpay.urls.slice(0, 6).map((b) => (
                      <a
                        key={b.name}
                        href={b.link}
                        className="rounded-xl border border-[#D4A44C]/35 bg-white/10 px-3 py-2 text-center text-[11px] font-semibold text-[#FFF8EE] hover:bg-[#D4A44C] hover:text-[#23101B] transition-colors"
                      >
                        {b.description}
                      </a>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleCheckQPay}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#ECC878]/50 bg-white/10 py-3 text-xs font-bold text-[#F5DFB0] hover:bg-white/20 cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Төлбөр шалгах
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleConfirmPayment}
                      className="gold-foil-btn inline-flex items-center justify-center gap-1.5 rounded-full py-3 text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Төлбөр баталгаажуулах (Demo)
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <Landmark className="h-5 w-5 text-[#ECC878]" />
                    <h2 className="font-display text-2xl font-bold text-[#ECC878]">
                      Дансаар шилжүүлэх
                    </h2>
                  </div>
                  <div className="space-y-2 rounded-2xl border border-[#D4A44C]/35 bg-black/25 p-4 text-xs">
                    <div>
                      <span className="text-[#E7D8C5]/70">Банк: </span>
                      <strong>{BANK_TRANSFER_INFO.bankName}</strong>
                    </div>
                    <div>
                      <span className="text-[#E7D8C5]/70">Хүлээн авагч: </span>
                      <strong>{BANK_TRANSFER_INFO.accountHolder}</strong>
                    </div>
                    <div>
                      <span className="text-[#E7D8C5]/70">Гүйлгээний утга: </span>
                      <strong className="font-mono text-[#ECC878]">
                        {order.orderNumber} / {order.customer.phone}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#E7D8C5]/70">Дүн: </span>
                      <strong className="text-[#ECC878]">{formatMnt(order.total)}</strong>
                    </div>
                  </div>
                  <p className="text-xs text-[#E7D8C5]/85">{BANK_TRANSFER_INFO.note}</p>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleConfirmPayment}
                    className="gold-foil-btn w-full rounded-full py-3.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Шилжүүлэг баталгаажуулах (Demo)
                  </button>
                </>
              )}
            </section>
          ) : (
            <section className="jewel-card rounded-3xl p-6 border-[#166F52]/45 bg-[#EFFAF5]">
              <div className="flex items-center gap-3 text-[#115E45]">
                <CheckCircle2 className="h-7 w-7 shrink-0 text-[#166F52]" />
                <div>
                  <h2 className="font-display text-2xl font-bold">
                    Төлбөр амжилттай баталгаажлаа!
                  </h2>
                  <p className="text-xs text-[#1D5B47]">
                    LW Organic урлан таны бэлгийн захиалгыг бэлтгэж эхэллээ.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* eBarimt Card */}
          {order.ebarimt && (
            <section className="jewel-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#C89B45]/25 pb-3">
                <div className="flex items-center gap-2 text-[#166F52]">
                  <ShieldCheck className="h-5 w-5" />
                  <h2 className="font-display text-2xl font-bold text-[#23101B]">
                    eBarimt Цахим баримт
                  </h2>
                </div>
                <span className="rounded-full bg-[#166F52]/12 px-3 py-1 text-[10px] font-bold uppercase text-[#115E45]">
                  {order.ebarimt.receiptType === "B2B_RECEIPT"
                    ? "ААН (B2B)"
                    : "Хувь хүн (B2C)"}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-[#F4E6D7] p-3">
                  <div className="text-[#664A59]">ДДТД (DDTD)</div>
                  <div className="mt-0.5 font-mono font-bold text-[#23101B] break-all">
                    {order.ebarimt.ddtd}
                  </div>
                </div>

                {order.ebarimt.lottery ? (
                  <div className="rounded-xl bg-[#8E2443]/10 p-3">
                    <div className="text-[#8E2443]">Сугалааны дугаар</div>
                    <div className="mt-0.5 font-mono text-base font-bold text-[#8E2443]">
                      {order.ebarimt.lottery}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl bg-[#166F52]/10 p-3">
                    <div className="text-[#115E45]">Байгууллагын РД</div>
                    <div className="mt-0.5 font-mono text-base font-bold text-[#115E45]">
                      {order.ebarimt.customerTin}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between text-xs text-[#4E3442] border-t border-[#C89B45]/20 pt-3">
                <span>Нийт дүн: <strong>{formatMnt(order.ebarimt.amount)}</strong></span>
                <span>НӨАТ: <strong>{formatMnt(order.ebarimt.vat)}</strong></span>
              </div>
            </section>
          )}
        </div>

        {/* Right: Order Items & Delivery Info */}
        <div className="lg:col-span-6 space-y-6">
          <section className="jewel-card rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#23101B]">
              Захиалсан бүтээгдэхүүнүүд
            </h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantLabel || "std"}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#C89B45]/25 bg-[#FFFAF3] p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-[#23101B]">{item.name}</div>
                    <div className="text-[11px] text-[#664A59]">
                      {item.quantity} ш × {formatMnt(item.price)}
                    </div>
                    {item.variantLabel && (
                      <div className="text-[11px] font-semibold text-[#166F52]">
                        🎀 {item.variantLabel}
                      </div>
                    )}
                    {item.giftNote?.message && (
                      <div className="mt-1 text-[11px] italic text-[#8E2443]">
                        ✉️ &ldquo;{item.giftNote.message}&rdquo;
                      </div>
                    )}
                  </div>
                  <div className="text-sm font-bold text-[#23101B]">
                    {formatMnt(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[#C89B45]/25 pt-4 text-sm">
              <div className="flex justify-between text-[#664A59]">
                <span>Барааны дүн</span>
                <span>{formatMnt(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#664A59]">
                <span>Хүргэлт ({order.deliveryZoneName})</span>
                <span>
                  {order.deliveryFee === 0 ? "Үнэгүй" : formatMnt(order.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-lg text-[#23101B] border-t border-[#C89B45]/25 pt-2">
                <span>Нийт</span>
                <span className="text-[#8E2443]">{formatMnt(order.total)}</span>
              </div>
            </div>
          </section>

          {order.giftCard?.message && (
            <section className="jewel-card rounded-3xl p-6 bg-[#FFF8EE]">
              <div className="flex items-center gap-2 text-[#8E2443] mb-2">
                <Gift className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Ил захидлын мэндчилгээ
                </span>
              </div>
              {order.giftCard.recipient && (
                <p className="text-xs font-bold text-[#166F52]">
                  Хүндэт {order.giftCard.recipient}-д:
                </p>
              )}
              <p className="mt-1 font-display text-xl italic text-[#23101B]">
                &ldquo;{order.giftCard.message}&rdquo;
              </p>
              {order.giftCard.ribbon && (
                <p className="mt-2 text-[11px] text-[#664A59]">
                  🎀 {order.giftCard.ribbon}
                </p>
              )}
            </section>
          )}

          <section className="jewel-card rounded-3xl p-6 space-y-2 text-xs text-[#4E3442]">
            <div className="flex items-center gap-2 text-[#23101B] mb-2">
              <Truck className="h-4 w-4 text-[#166F52]" />
              <h3 className="font-display text-xl font-bold">Хүргэлтийн мэдээлэл</h3>
            </div>
            <div>
              <strong>Хүлээн авагч:</strong> {order.customer.fullName} ({order.customer.phone})
            </div>
            {order.customer.district && (
              <div>
                <strong>Дүүрэг:</strong> {order.customer.district}
              </div>
            )}
            <div>
              <strong>Хаяг:</strong> {order.customer.address}
            </div>
            {order.customer.note && (
              <div>
                <strong>Тэмдэглэл:</strong> {order.customer.note}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
