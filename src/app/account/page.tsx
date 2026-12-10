"use client";

import React from "react";
import Link from "next/link";
import { Gift, Heart, Package, ShoppingBag, Sparkles, Truck } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export default function AccountPage() {
  const { cartCount, wishlist } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="velvet-atelier-bg rounded-[2rem] border border-[#D4A44C]/40 p-7 sm:p-10 text-[#FBF4EA]">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ECC878]/50 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ECC878]">
          <Sparkles className="h-3.5 w-3.5" />
          LW Organic · Хэрэглэгчийн булан
        </span>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#FFF8EE]">
          Тавтай морил
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#E7D8C5]/85">
          Захиалгын төлөв, хадгалсан бэлгүүд болон бэлгийн ил захидлын урлан руу шууд нэвтэрнэ үү.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Link href="/orders" className="jewel-card rounded-3xl p-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#23101B] text-[#ECC878]">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#23101B]">
              Миний захиалгууд
            </h2>
            <p className="mt-1 text-xs text-[#664A59]">
              Захиалгын дугаар, QPay төлбөр болон eBarimt баримт шалгах.
            </p>
          </div>
        </Link>

        <Link href="/wishlist" className="jewel-card rounded-3xl p-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8E2443] text-white">
            <Heart className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#23101B]">
              Хадгалсан бэлгүүд ({wishlist.length})
            </h2>
            <p className="mt-1 text-xs text-[#664A59]">
              Таалагдсан лаан баглаа, сувинерүүдийн жагсаалт.
            </p>
          </div>
        </Link>

        <Link href="/gifts" className="jewel-card rounded-3xl p-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#166F52] text-white">
            <Gift className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#23101B]">
              Бэлгийн урлан
            </h2>
            <p className="mt-1 text-xs text-[#664A59]">
              Торгон тууз, лац болон ил захидлын мэндчилгээ угсрах.
            </p>
          </div>
        </Link>

        <Link href="/cart" className="jewel-card rounded-3xl p-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#C89B45] text-[#23101B]">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#23101B]">
              Бэлгийн сагс ({cartCount})
            </h2>
            <p className="mt-1 text-xs text-[#664A59]">
              Сонгосон бүтээгдэхүүнүүдээ шалгаж захиалгаа баталгаажуулах.
            </p>
          </div>
        </Link>
      </div>

      <div className="jewel-card rounded-3xl p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs text-[#4E3442]">
          <Truck className="h-5 w-5 text-[#166F52]" />
          <span>Хүргэлтийн бүс, тариф болон төлбөрийн дэлгэрэнгүй нөхцөл үзэх</span>
        </div>
        <Link href="/delivery" className="text-xs font-bold text-[#8E2443] hover:underline">
          Дэлгэрэнгүй →
        </Link>
      </div>
    </div>
  );
}
