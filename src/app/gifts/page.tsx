import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GiftBuilderClient } from "@/components/GiftBuilderClient";

export const metadata: Metadata = {
  title: "Бэлгийн урлан — Ил захидал & Тууз сонгох",
  description:
    "LW Organic бэлгийн хайрцаг, торгон тууз, лац болон хувийн ил захидлын мэндчилгээ угсрах урлан.",
};

export default function GiftsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#664A59]">
          Бэлгийн урланг нээж байна...
        </div>
      }
    >
      <GiftBuilderClient />
    </Suspense>
  );
}
