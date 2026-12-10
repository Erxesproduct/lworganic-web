import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, CreditCard, MapPin, Phone, Truck } from "lucide-react";
import { DELIVERY_ZONES, ORDER_STATUSES } from "@/lib/order-config";
import { SHOP, formatMnt } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Хүргэлтийн бүс, үнэ & Захиалгын журам",
  description:
    "LW Organic хүргэлтийн тариф (5,000₮), 500,000₮+ үнэгүй хүргэлт, Монгол шуудан болон захиалгын 7 төлөв.",
};

const ACTIVE_WORKFLOW = [
  ORDER_STATUSES.pending_payment,
  ORDER_STATUSES.paid,
  ORDER_STATUSES.confirmed,
  ORDER_STATUSES.preparing,
  ORDER_STATUSES.shipped,
  ORDER_STATUSES.delivered,
];

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-10">
      {/* Header */}
      <div className="velvet-atelier-bg rounded-[2rem] border border-[#D4A44C]/40 p-7 sm:p-10 text-[#FBF4EA]">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ECC878]/50 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ECC878]">
          <Truck className="h-3.5 w-3.5" />
          Хүргэлт ба Захиалгын төлөв
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-[#FFF8EE]">
          Хүргэлтийн бүс, үнэ &amp; журам
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#E7D8C5]/90 leading-relaxed">
          {SHOP.deliveryRule}
        </p>
      </div>

      {/* Zones Grid */}
      <section>
        <h2 className="font-display text-3xl font-bold text-[#23101B] mb-5">
          Хүргэлтийн бүс ба тариф
        </h2>
        <div className="grid md:grid-cols-2 gap-5">
          {DELIVERY_ZONES.map((z) => (
            <div key={z.id} className="jewel-card rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#23101B]">
                      {z.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#8E2443] mt-0.5">
                      {z.subtitle}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#23101B] px-3.5 py-1.5 text-sm font-bold text-[#ECC878]">
                    {z.fee === 0 ? "Үнэгүй" : formatMnt(z.fee)}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4E3442]">
                  {z.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#C89B45]/20 pt-3 text-[11px] font-semibold text-[#166F52]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Хугацаа: {z.eta}
                </span>
                {z.freeOver && z.freeOver > 0 ? (
                  <span>{formatMnt(z.freeOver)}+ үнэгүй</span>
                ) : z.fee === 0 ? (
                  <span>Урлангаас шууд авна</span>
                ) : (
                  <span>Шуудан / унаанд хүргэнэ</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Order Statuses */}
      <section className="jewel-card rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-3xl font-bold text-[#23101B] mb-2">
          Захиалгын үе шатууд
        </h2>
        <p className="text-xs text-[#664A59] mb-6">
          Таны захиалга төлбөр баталгаажсан мөчөөс эхлэн хүлээн авагчид хүрэх хүртэл дараах шатаар явагдана:
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACTIVE_WORKFLOW.map((st) => (
            <div
              key={st.id}
              className="rounded-2xl border border-[#C89B45]/30 bg-[#FFFAF3] p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#23101B] text-[11px] font-bold text-[#ECC878]">
                  {st.step}
                </span>
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${st.color}`}>
                  {st.label}
                </span>
              </div>
              <p className="text-xs text-[#4E3442] leading-relaxed">{st.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Payment & Pickup Info */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="emerald-salon-bg rounded-3xl border border-[#D4A44C]/35 p-6 text-[#FBF4EA]">
          <div className="flex items-center gap-2 text-[#ECC878] mb-3">
            <CreditCard className="h-5 w-5" />
            <h3 className="font-display text-2xl font-bold">Төлбөрийн нөхцөл</h3>
          </div>
          <p className="text-xs leading-relaxed text-[#E7D8C5]/90">{SHOP.paymentRule}</p>
          <ul className="mt-4 space-y-2 text-xs text-[#F5DFB0]">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#229872]" />
              QPay QR — бүх банкны аппаар шууд төлөх
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#229872]" />
              Дансаар шилжүүлэх &amp; eBarimt (Хувь хүн / ААН)
            </li>
          </ul>
        </div>

        <div className="jewel-card rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#8E2443] mb-3">
              <MapPin className="h-5 w-5" />
              <h3 className="font-display text-2xl font-bold text-[#23101B]">
                Урлангийн хаяг &amp; Утас
              </h3>
            </div>
            <p className="text-sm font-semibold text-[#23101B]">{SHOP.address}</p>
            <p className="mt-1 text-xs text-[#664A59]">
              Урлангаас өөрөө ирж авах эсвэл бөөнөөр болон тусгай өнгөний захиалга өгөх бол утсаар холбогдоорой.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`tel:${SHOP.phone}`}
              className="velvet-pill-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
            >
              <Phone className="h-3.5 w-3.5 text-[#ECC878]" />
              <span>{SHOP.phone}</span>
            </a>
            <Link
              href="/shop"
              className="gold-foil-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
            >
              Захиалга өгөх
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
