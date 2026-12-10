import catalogData from "@/data/catalog.json";
import type {
  CatalogCategory,
  CatalogProduct,
  CatalogSnapshot,
  CollectionTag,
  ShopMetadata,
} from "@/lib/types";

const snapshot = catalogData as unknown as CatalogSnapshot;

export const SHOP: ShopMetadata = snapshot.shop;
export const CATEGORIES: CatalogCategory[] = snapshot.categories;
export const PRODUCTS: CatalogProduct[] = snapshot.products;
export const IMPORTED_AT: string = snapshot.importedAt;

export const COLLECTION_META: Record<
  CollectionTag,
  {
    id: CollectionTag;
    label: string;
    subtitle: string;
    accent: string;
    badgeBg: string;
  }
> = {
  "candle-bouquet": {
    id: "candle-bouquet",
    label: "Лаан цэцгийн баглаа",
    subtitle: "Гараар урласан мөнхөд хадгалагдах анхилуун лаан сарнай ба цэцгийн сагс",
    accent: "#B53459",
    badgeBg: "bg-[#8E2443]/12 text-[#8E2443] border-[#8E2443]/25",
  },
  "gift-set": {
    id: "gift-set",
    label: "Тансаг бэлгийн багц",
    subtitle: "Хайрцаг, алтлаг суурь, туузтай бэлэглэхэд бэлэн онцгой багцууд",
    accent: "#C89B45",
    badgeBg: "bg-[#C89B45]/15 text-[#7A5613] border-[#C89B45]/35",
  },
  "sculptural-candle": {
    id: "sculptural-candle",
    label: "Урлагийн хэлбэртэй лаа",
    subtitle: "Энергийн 8 өнгийн лаа, бумба, шар шувуу, алтан алим болон савтай лаанууд",
    accent: "#197A5B",
    badgeBg: "bg-[#197A5B]/12 text-[#115E45] border-[#197A5B]/25",
  },
  "decor-souvenir": {
    id: "decor-souvenir",
    label: "Декор ба Сувинер",
    subtitle: "Гэрийн интерьер чимэх давсан Будда, морин тойруулга, хясаа, бөгжний суурь",
    accent: "#6B2D5C",
    badgeBg: "bg-[#6B2D5C]/12 text-[#5B214E] border-[#6B2D5C]/25",
  },
  "bath-soap": {
    id: "bath-soap",
    label: "Ванны сет ба Саван",
    subtitle: "Гар хийцийн бамбарууш саван болон тайвшруулах ванны бэлгийн сет",
    accent: "#28666E",
    badgeBg: "bg-[#28666E]/12 text-[#1D4E55] border-[#28666E]/25",
  },
};

export const GIFT_OCCASIONS = [
  { id: "birthday", label: "Төрсөн өдөр", emoji: "🕯️" },
  { id: "woman", label: "Бүсгүй ба Ээжид", emoji: "🌹" },
  { id: "vip", label: "Хурим & Ойн баяр", emoji: "✨" },
  { id: "energy", label: "Энерги ба Аз жаргал", emoji: "🪷" },
  { id: "souvenir", label: "Дурсгалын сувинер", emoji: "🎁" },
  { id: "holiday", label: "Баяр ёслол & Байгууллага", emoji: "🎀" },
] as const;

export const GIFT_RIBBONS = [
  {
    id: "gold-satin",
    label: "Алтан торгон тууз + Лац",
    hex: "#D4A44C",
    description: "Тансаг алтлаг торгон тууз, бордо лав лацтай",
  },
  {
    id: "emerald-velvet",
    label: "Маргад хилэн тууз",
    hex: "#197A5B",
    description: "LW Organic нэрийн маргад ногоон хилэн тууз",
  },
  {
    id: "crimson-silk",
    label: "Бордо сарнайн тууз",
    hex: "#8E2443",
    description: "Романтик гүн улаан сарнайн өнгөт торгон тууз",
  },
  {
    id: "champagne-lace",
    label: "Сувдан цагаан торон тууз",
    hex: "#E8D5B7",
    description: "Хурим, шинэ байрны цэвэрхэн сувдан чимэглэл",
  },
] as const;

export function formatMnt(amount: number): string {
  const n = Math.round(Number(amount || 0));
  return `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}₮`;
}

export function getEffectivePrice(p: CatalogProduct): number {
  return p.salePrice !== null && p.salePrice > 0 && p.salePrice < p.price
    ? p.salePrice
    : p.price;
}

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: number): CatalogProduct | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getCategoryById(id: number): CatalogCategory | undefined {
  for (const root of CATEGORIES) {
    if (root.id === id) return root;
    for (const child of root.children) {
      if (child.id === id) return child;
    }
  }
  return undefined;
}

export function getFeaturedProducts(limit = 8): CatalogProduct[] {
  const curatedIds = [533697, 503602, 503629, 990113, 503572, 990114, 503619, 351253];
  const curated = curatedIds
    .map((id) => getProductById(id))
    .filter((p): p is CatalogProduct => Boolean(p));
  if (curated.length >= limit) return curated.slice(0, limit);
  const ids = new Set(curated.map((c) => c.id));
  for (const p of PRODUCTS) {
    if (!ids.has(p.id) && p.images.length > 0) {
      curated.push(p);
      ids.add(p.id);
    }
    if (curated.length >= limit) break;
  }
  return curated;
}

export function getProductsByCollection(tag: CollectionTag): CatalogProduct[] {
  return PRODUCTS.filter((p) => p.collectionTag === tag);
}

export function getRelatedProducts(product: CatalogProduct, limit = 4): CatalogProduct[] {
  const sameCollection = PRODUCTS.filter(
    (p) => p.id !== product.id && p.collectionTag === product.collectionTag
  );
  const sameCat = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.collectionTag !== product.collectionTag &&
      p.rootCategoryId === product.rootCategoryId
  );
  const rest = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.collectionTag !== product.collectionTag &&
      p.rootCategoryId !== product.rootCategoryId
  );
  return [...sameCollection, ...sameCat, ...rest].slice(0, limit);
}

export function filterProducts(opts: {
  query?: string;
  categoryId?: number | null;
  collection?: CollectionTag | "all";
  onSaleOnly?: boolean;
  underPrice?: number | null;
  sort?: "featured" | "price-asc" | "price-desc" | "newest";
}): CatalogProduct[] {
  let list = [...PRODUCTS];

  if (opts.collection && opts.collection !== "all") {
    list = list.filter((p) => p.collectionTag === opts.collection);
  }

  if (opts.categoryId) {
    list = list.filter(
      (p) =>
        p.categoryId === opts.categoryId ||
        p.rootCategoryId === opts.categoryId ||
        p.categoryIds.includes(opts.categoryId!) ||
        p.rootCategoryIds.includes(opts.categoryId!)
    );
  }

  if (opts.onSaleOnly) {
    list = list.filter((p) => p.salePrice !== null && p.salePrice < p.price);
  }

  if (opts.underPrice && opts.underPrice > 0) {
    list = list.filter((p) => getEffectivePrice(p) <= opts.underPrice!);
  }

  if (opts.query && opts.query.trim()) {
    const q = opts.query.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.rootCategoryName.toLowerCase().includes(q) ||
        p.occasionTags.some((t) => t.toLowerCase().includes(q))
    );
  }

  switch (opts.sort) {
    case "price-asc":
      list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
      break;
    case "price-desc":
      list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
      break;
    case "newest":
      list.sort((a, b) => b.id - a.id);
      break;
    default:
      list.sort((a, b) => Number(b.featured) - Number(a.featured) || b.id - a.id);
      break;
  }

  return list;
}
