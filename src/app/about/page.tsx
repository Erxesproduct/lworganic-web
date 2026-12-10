import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Flame, Gift, Heart, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { SHOP } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бидний тухай — LW Organic DIY House",
  description:
    "LW Organic DIY House — Улаанбаатар хотод гараар урласан анхилуун лаа, лаан цэцгийн баглаа, декор сувинер болон бэлгийн багцын урлан.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-12">
      {/* Hero Story */}
      <section className="velvet-atelier-bg rounded-[2rem] border border-[#D4A44C]/40 p-7 sm:p-12 text-[#FBF4EA]">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ECC878]/50 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ECC878]">
              <Flame className="h-3.5 w-3.5" />
              LW Organic DIY House
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-tight text-[#FFF8EE]">
              Гараар урласан <span className="italic text-[#ECC878]">дулаахан гэрэл</span> ба дурсамж
            </h1>
            <p className="text-sm leading-relaxed text-[#E7D8C5]/90">
              LW Organic нь Монголдоо гар хийцийн анхилуун лаа, мөнхөд гандахгүй
              лаан цэцгийн баглаа, энергийн 8 өнгийн лаа, давсан Будда, декор
              сувинер болон ванны бэлгийн багцуудыг сэтгэл шингээн урладаг DIY
              бэлгийн урлан юм.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="gold-foil-btn rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider"
              >
                Бүтээлүүд үзэх
              </Link>
              <Link
                href="/gifts"
                className="rounded-full border border-[#ECC878]/50 px-6 py-3 text-xs font-bold text-[#F5DFB0] hover:bg-white/10"
              >
                Бэлэг угсрах
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#ECC878]/40 bg-white p-6 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/lw-logo.jpg"
                alt="LW Organic DIY House"
                className="mx-auto max-h-48 w-full object-contain"
              />
              <div className="mt-4 border-t border-[#C89B45]/25 pt-4 text-center text-xs text-[#4E3442]">
                <strong className="block font-display text-lg text-[#23101B]">
                  {SHOP.tagline}
                </strong>
                <span>{SHOP.address}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="jewel-card rounded-3xl p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8E2443]/12 text-[#8E2443] mb-4">
            <Heart className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#23101B]">
            100% гар хийцийн ур чадвар
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#664A59]">
            Дэлбээ бүрийг нэг бүрчлэн цутгаж, өнгөний нарийн зохицлоор угсарсан
            лаан цэцгийн баглаа ба хэлбэртэй лаанууд.
          </p>
        </div>

        <div className="jewel-card rounded-3xl p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#166F52]/12 text-[#166F52] mb-4">
            <Gift className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#23101B]">
            Бэлэглэхэд бэлэн савлагаа
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#664A59]">
            Ихэнх бүтээгдэхүүн уут, хайрцаг, торгон туузтай ирдэг бөгөөд та
            хувийн ил захидлаа үнэгүй нэмүүлэх боломжтой.
          </p>
        </div>

        <div className="jewel-card rounded-3xl p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C89B45]/18 text-[#7A5613] mb-4">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#23101B]">
            Баяр бүрийн тусгай захиалга
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#664A59]">
            Төрсөн өдөр, хурим, шинэ байр, ойн баяр, шинэ жил болон байгууллагын
            бэлгийн багцыг хүссэн өнгөөр тань бэлтгэнэ.
          </p>
        </div>
      </section>

      {/* Contact Card */}
      <section className="emerald-salon-bg rounded-3xl border border-[#D4A44C]/40 p-7 sm:p-10 text-[#FBF4EA]">
        <h2 className="font-display text-3xl font-bold text-[#ECC878] mb-6">
          Холбоо барих
        </h2>
        <div className="grid sm:grid-cols-3 gap-5 text-sm">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-[#ECC878] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-[#E7D8C5]/70">Хаяг</div>
              <div className="font-semibold">{SHOP.address}</div>
            </div>
          </div>
          <a href={`tel:${SHOP.phone}`} className="flex items-start gap-3 hover:text-[#ECC878]">
            <Phone className="h-5 w-5 text-[#ECC878] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-[#E7D8C5]/70">Утас</div>
              <div className="font-semibold">{SHOP.phone}</div>
            </div>
          </a>
          <a href={`mailto:${SHOP.email}`} className="flex items-start gap-3 hover:text-[#ECC878]">
            <Mail className="h-5 w-5 text-[#ECC878] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-[#E7D8C5]/70">И-мэйл</div>
              <div className="font-semibold">{SHOP.email}</div>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
