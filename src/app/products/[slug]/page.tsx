import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import {
  PRODUCTS,
  formatMnt,
  getEffectivePrice,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export const dynamicParams = true;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Бүтээгдэхүүн олдсонгүй" };
  return {
    title: product.name,
    description: `${product.name} — ${formatMnt(getEffectivePrice(product))}. ${product.shortDescription || "LW Organic гар хийцийн лаа ба бэлгийн багц."}`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#664A59]">
        <Link href="/" className="hover:text-[#8E2443]">
          Нүүр
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-[#8E2443]">
          Дэлгүүр
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#23101B]">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} />

      {/* Related Products */}
      <section className="mt-16 border-t border-[#C89B45]/25 pt-12">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#23101B] mb-7">
          Төстэй бэлгийн сонголтууд
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
