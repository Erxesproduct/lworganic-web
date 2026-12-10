import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Дэлгүүр — Гар хийцийн лаа ба Бэлгийн багц",
  description:
    "LW Organic DIY House — Лаан цэцгийн баглаа, хэлбэртэй лаа, бэлгийн багц, декор сувинер болон ванны сет.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#664A59]">
          Бүтээгдэхүүнүүдийг ачааллаж байна...
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
