import React from "react";
import Link from "next/link";
import { Flame, Mail, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { SHOP } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="relative overflow-hidden emerald-salon-bg text-[#F5DFB0] border-t border-[#D4A44C]/35">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-16 overflow-hidden rounded-xl border border-[#D4A44C]/50 bg-white p-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/lw-logo.jpg"
                  alt="LW Organic"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#FBF4EA]">
                  LW Organic
                </div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#ECC878]">
                  DIY Candle &amp; Gift House
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#E7D8C5]/85">
              Хайртай хүмүүстээ дурсамж, дулаахан гэрэл, анхилуун үнэр бэлэглэх гар
              хийцийн лаа, цэцгийн баглаа болон декор сувинерийн урлан.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={SHOP.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4A44C]/45 bg-white/8 px-4 py-2 text-xs font-semibold text-[#F5DFB0] hover:bg-[#D4A44C] hover:text-[#23101B] transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Facebook · LWorganic
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#ECC878] mb-4">
              Бэлгийн цуглуулга
            </h3>
            <ul className="space-y-2.5 text-xs text-[#E7D8C5]/90">
              <li>
                <Link href="/shop?collection=candle-bouquet" className="hover:text-[#ECC878] transition-colors">
                  Лаан цэцгийн баглаа &amp; Сагс
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=gift-set" className="hover:text-[#ECC878] transition-colors">
                  Тансаг бэлгийн багцууд
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=sculptural-candle" className="hover:text-[#ECC878] transition-colors">
                  Урлагийн хэлбэртэй &amp; Энергийн лаа
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=decor-souvenir" className="hover:text-[#ECC878] transition-colors">
                  Декор ба Дурсгалын сувинер
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=bath-soap" className="hover:text-[#ECC878] transition-colors">
                  Ванны сет &amp; Гар хийцийн саван
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#ECC878] mb-4">
              Үйлчилгээ &amp; Мэдээлэл
            </h3>
            <ul className="space-y-2.5 text-xs text-[#E7D8C5]/90">
              <li>
                <Link href="/gifts" className="hover:text-[#ECC878] transition-colors">
                  Бэлгийн хайрцаг &amp; Ил захидал угсрах
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-[#ECC878] transition-colors">
                  Хүргэлтийн бүс, үнэ &amp; журам
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#ECC878] transition-colors">
                  Захиалга хянах &amp; Баримт
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#ECC878] transition-colors">
                  Урлангийн тухай &amp; Лаа арчилгаа
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-[#ECC878] transition-colors">
                  Хэрэглэгчийн булан
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[#ECC878] mb-4">
              Холбоо барих
            </h3>
            <div className="flex items-start gap-2.5 text-xs text-[#E7D8C5]/90">
              <MapPin className="h-4 w-4 shrink-0 text-[#ECC878] mt-0.5" />
              <span>{SHOP.address}</span>
            </div>
            <a
              href={`tel:${SHOP.phone}`}
              className="flex items-center gap-2.5 text-xs font-semibold text-[#FBF4EA] hover:text-[#ECC878]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#ECC878]" />
              <span>{SHOP.phone}</span>
            </a>
            <a
              href={`mailto:${SHOP.email}`}
              className="flex items-center gap-2.5 text-xs text-[#E7D8C5]/90 hover:text-[#ECC878]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#ECC878]" />
              <span>{SHOP.email}</span>
            </a>
            <div className="pt-2 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#D4A44C]/35 bg-black/25 px-2.5 py-1 text-[10px] font-semibold text-[#F5DFB0]">
                <ShieldCheck className="h-3 w-3 text-[#229872]" />
                QPay v2
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#D4A44C]/35 bg-black/25 px-2.5 py-1 text-[10px] font-semibold text-[#F5DFB0]">
                <Flame className="h-3 w-3 text-[#ECC878]" />
                eBarimt PosAPI 3.0
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#D4A44C]/25 pt-6 text-[11px] text-[#E7D8C5]/70">
          <p>© {new Date().getFullYear()} LW Organic DIY House · lworganic.mn · Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>Гараар урласан лаа &amp; дурсгалын бэлэг · Улаанбаатар хот</p>
        </div>
      </div>
    </footer>
  );
}
