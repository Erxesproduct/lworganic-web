import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const SHOP_ID = 16461;
const DOMAIN = "lworganic.mn";

const CYRILLIC_MAP = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", ө: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts", ч: "ch",
  ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

function slugify(name, id) {
  const translit = String(name || "")
    .toLowerCase()
    .split("")
    .map((ch) => CYRILLIC_MAP[ch] ?? ch)
    .join("");
  const base = translit
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "product"}-${id}`;
}

function cleanHtmlToText(html) {
  if (!html) return "";
  const withBreaks = String(html)
    .replace(/<\/(p|div|li|br|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n");
  const stripped = sanitizeHtml(withBreaks, { allowedTags: [], allowedAttributes: {} });
  return stripped
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseImages(raw, fallbackImage) {
  const out = [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = [];
    }
  }
  if (Array.isArray(parsed)) {
    for (const item of parsed) {
      const url = typeof item === "string" ? item : item?.url;
      if (typeof url === "string" && url.startsWith("http") && !out.includes(url)) {
        out.push(url);
      }
    }
  }
  if (typeof fallbackImage === "string" && fallbackImage.startsWith("http") && !out.includes(fallbackImage)) {
    out.unshift(fallbackImage);
  }
  return out;
}

function parseOptions(raw) {
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((opt) => ({
      name: String(opt?.name || opt?.title || "").trim(),
      values: Array.isArray(opt?.values)
        ? opt.values.map((v) => String(v?.name || v || "").trim()).filter(Boolean)
        : [],
    }))
    .filter((o) => o.name && o.values.length > 0);
}

function flattenCategories(nodes) {
  const out = [];
  for (const node of nodes || []) {
    if (node.status && node.status !== "enabled") continue;
    out.push({
      id: Number(node.id),
      name: String(node.name || "").trim(),
      parentId: node.parent_id ? Number(node.parent_id) : null,
      image: node.image || null,
      isFeatured: Boolean(node.is_featured),
      productCount: 0,
      children: flattenCategories(node.children || []),
    });
  }
  return out;
}

function buildLookups(roots) {
  const rootMap = new Map();
  const nameMap = new Map();
  function walk(n, rootId) {
    rootMap.set(n.id, rootId);
    nameMap.set(n.id, n.name);
    for (const c of n.children || []) walk(c, rootId);
  }
  for (const r of roots) walk(r, r.id);
  return { rootMap, nameMap };
}

function classifyCollection(name, rootCatId, catIds) {
  const lower = String(name || "").toLowerCase();
  if (catIds.includes(192858) || lower.includes("баглаа") || lower.includes("сагстай") || lower.includes("ваартай лаан")) {
    return "candle-bouquet";
  }
  if (lower.includes("ванны") || lower.includes("саван") || rootCatId === 118575 || rootCatId === 118577) {
    return "bath-soap";
  }
  if (rootCatId === 192893 || lower.includes("декор") || lower.includes("будда")) {
    return "decor-souvenir";
  }
  if (
    rootCatId === 118591 ||
    catIds.includes(118591) ||
    lower.includes("багц") ||
    lower.includes("сет") ||
    lower.includes("хос") ||
    lower.includes("хослол") ||
    lower.includes("давхар")
  ) {
    return "gift-set";
  }
  return "sculptural-candle";
}

function inferOccasions(name, price, collectionTag) {
  const lower = String(name || "").toLowerCase();
  const tags = new Set();
  if (lower.includes("төрсөн өдөр") || lower.includes("баяр")) tags.add("Төрсөн өдөр");
  if (lower.includes("шинэ жил")) tags.add("Шинэ жил");
  if (lower.includes("бүсгүй") || lower.includes("цэцг") || lower.includes("сарнай") || lower.includes("баглаа")) {
    tags.add("Бүсгүйд бэлэглэх");
  }
  if (lower.includes("будда") || lower.includes("энерги") || lower.includes("8н өнгийн") || lower.includes("8 өнгийн")) {
    tags.add("Энерги ба Аз жаргал");
  }
  if (lower.includes("цагаан") || lower.includes("тансаг") || price >= 200000) {
    tags.add("VIP / Хурим ба Ойн баяр");
  }
  if (collectionTag === "decor-souvenir" || price <= 40000) {
    tags.add("Дурсгалын сувинер");
  }
  if (collectionTag === "bath-soap") {
    tags.add("Амралт ба Спа");
  }
  if (tags.size === 0) tags.add("Гэр бүл ба Гэр чимэглэл");
  return [...tags];
}

function countTree(nodes, products) {
  for (const node of nodes) {
    countTree(node.children, products);
    const matching = products.filter(
      (p) =>
        p.categoryIds.includes(node.id) ||
        p.rootCategoryIds.includes(node.id) ||
        p.categoryId === node.id ||
        p.rootCategoryId === node.id
    );
    node.productCount = matching.length;
  }
}

async function run() {
  console.log(`[import] Fetching LW Organic (${DOMAIN}, shop ${SHOP_ID})...`);
  const shopRes = await fetch(
    `https://api.zochil.io/v3/storefront/shops/by-domain/${DOMAIN}`,
    { signal: AbortSignal.timeout(20000) }
  ).then((r) => r.json());

  const shop = shopRes?.data?.shop;
  if (!shop) throw new Error("Failed to load lworganic.mn shop metadata");

  const categories = flattenCategories(shopRes?.data?.categories || []);
  const { rootMap, nameMap } = buildLookups(categories);

  let page = 1;
  const rawProducts = [];
  while (page <= 30) {
    const r = await fetch(
      `https://api.zochil.io/v3/storefront/products/by-shop/${SHOP_ID}?page=${page}&limit=100`,
      { signal: AbortSignal.timeout(20000) }
    ).then((x) => x.json());
    const list = r?.data || [];
    if (!Array.isArray(list) || list.length === 0) break;
    rawProducts.push(...list);
    if (list.length < 100) break;
    page++;
  }

  console.log(`[import] Fetched ${rawProducts.length} products. Enriching short descriptions from detail API...`);

  // Enrich with detail endpoint in small batches of 6
  const detailMap = new Map();
  for (let i = 0; i < rawProducts.length; i += 6) {
    const chunk = rawProducts.slice(i, i + 6);
    const results = await Promise.all(
      chunk.map((p) =>
        fetch(`https://api.zochil.io/v3/storefront/products/by-shop-and-id/${SHOP_ID}/${p.id}`, {
          signal: AbortSignal.timeout(15000),
        })
          .then((r) => r.json())
          .then((j) => [p.id, j?.data || null])
          .catch(() => [p.id, null])
      )
    );
    for (const [id, detail] of results) {
      if (detail) detailMap.set(id, detail);
    }
  }

  const products = rawProducts.map((p) => {
    const detail = detailMap.get(p.id) || {};
    const name = String(p.name || "").trim().replace(/,\s*$/, "");
    const price = Math.round(Number(p.price || 0));
    const rawSale = p.sale_price ?? p.sale_discount_price ?? p.sale_campaign_price ?? detail.sale_price ?? null;
    const salePrice =
      rawSale !== null && Number(rawSale) > 0 && Number(rawSale) < price
        ? Math.round(Number(rawSale))
        : null;
    const discountPercent =
      salePrice !== null ? Math.round(((price - salePrice) / price) * 100) : null;

    const images = parseImages(detail.images ?? p.images, detail.image ?? p.image);
    const rawDesc = cleanHtmlToText(detail.description || p.description || "");
    const rawShort = cleanHtmlToText(detail.short_description || p.short_description || "");
    const extraDesc = cleanHtmlToText(detail.extra_description || "");

    const combinedDesc = [rawDesc, extraDesc].filter(Boolean).join("\n\n");
    const shortDescription = rawShort || combinedDesc.split("\n")[0] || "";

    // Resolve category mapping cleanly (including uncategorized gift sets & orphan cat 118582)
    let rawCatId = Number(p.category_id || 0);
    let rawCatIds =
      Array.isArray(p.category_ids) && p.category_ids.length > 0
        ? p.category_ids.map(Number).filter((x) => x > 0)
        : rawCatId > 0
          ? [rawCatId]
          : [];

    const lower = name.toLowerCase();
    if (rawCatId === 0 || !nameMap.has(rawCatId)) {
      if (lower.includes("ванны")) {
        rawCatId = 118575;
        rawCatIds = [...new Set([...rawCatIds, 118575, 118591])];
      } else if (lower.includes("будда") && lower.includes("давсан")) {
        rawCatId = 192893;
        rawCatIds = [...new Set([...rawCatIds, 192893, 118575])];
      } else if (lower.includes("лаа") || lower.includes("цэцгийн") || lower.includes("багц") || lower.includes("сет")) {
        rawCatId = 118591;
        rawCatIds = [...new Set([...rawCatIds, 118591, 118416])];
      } else {
        rawCatId = 118416;
        rawCatIds = [118416];
      }
    }

    const validCatIds = [...new Set(rawCatIds.filter((cid) => nameMap.has(cid)))];
    if (validCatIds.length === 0) validCatIds.push(rawCatId);

    const rootCategoryId = rootMap.get(rawCatId) ?? 118416;
    const rootCategoryIds = [...new Set(validCatIds.map((cid) => rootMap.get(cid) ?? rootCategoryId))];

    const collectionTag = classifyCollection(name, rootCategoryId, validCatIds);
    const occasionTags = inferOccasions(name, salePrice ?? price, collectionTag);
    const giftWrapIncluded =
      /уут|хайрцаг|сав баглаа|багц|сет|сагс/i.test(`${name} ${shortDescription} ${combinedDesc}`);

    const stock = Number(p.stock ?? detail.stock ?? 0);
    const inStock = p.has_inventory === false ? true : stock > 0;

    return {
      id: Number(p.id),
      slug: slugify(name, p.id),
      name,
      price,
      salePrice,
      discountPercent,
      stock,
      inStock,
      images,
      shortDescription,
      description: combinedDesc || shortDescription,
      categoryId: rawCatId,
      categoryName: nameMap.get(rawCatId) ?? "Лаа",
      rootCategoryId,
      rootCategoryName: nameMap.get(rootCategoryId) ?? "Лаа",
      categoryIds: validCatIds,
      rootCategoryIds,
      collectionTag,
      occasionTags,
      giftWrapIncluded,
      options: parseOptions(detail.options ?? p.options),
      featured: Boolean(p.featured) || price >= 100000 || salePrice !== null,
      sku: detail.sku || p.sku || `LW-${p.id}`,
    };
  });

  countTree(categories, products);

  const deliveryOpts = shopRes?.data?.delivery_options || [];
  const primaryOpt = deliveryOpts[0] || {};
  const freeOver = Number(primaryOpt.delivery_price_limit || 500000) || 500000;
  const expressFee = Number(primaryOpt.delivery_price || 10000) || 10000;

  const snapshot = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    shop: {
      id: Number(shop.id),
      name: "LW Organic",
      tagline: shop.description || "LW organic DIY House",
      logo: shop.logo || "/images/lw-logo.jpg",
      phone: String(shop.phone || "99175760"),
      email: String(shop.email || "amgaa_ts88@yahoo.com"),
      address: String(shop.address || "БЗД, 1-р хороо, сансар 14-01"),
      facebookUrl: shop.facebook_url || "https://www.facebook.com/LWorganic",
      instagramUrl: shop.instagram_url && shop.instagram_url !== "https://www.instagram.com/" ? shop.instagram_url : null,
      paymentRule:
        shop.payment_rule ||
        "Та төлбөрөө 100% урьдчилан шилжүүлснээр таны захиалга баталгаажих болно.",
      deliveryRule:
        shop.delivery_rule ||
        "Захиалга баталгаажсанаас хойш 24-48 цагийн дотор хүргэгдэнэ. Хүргэлтийн төлбөр 5,000 төгрөг. Хөдөө орон нутаг руу Монгол шуудан, Нарантуулын өргөтгөлөөс явуулна.",
      freeDeliveryThreshold: freeOver,
      deliveryFeeStandard: 5000,
      deliveryFeeExpress: expressFee,
    },
    categories: categories.filter((c) => c.productCount > 0 || c.id === 118416 || c.id === 192893 || c.id === 118591),
    products,
  };

  const outPath = path.join(process.cwd(), "src", "data", "catalog.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2), "utf8");

  console.log(`[import] Saved ${products.length} products and ${snapshot.categories.length} categories to ${outPath}`);
  const byTag = {};
  for (const p of products) byTag[p.collectionTag] = (byTag[p.collectionTag] || 0) + 1;
  console.log("[import] Collections:", JSON.stringify(byTag));
  console.log("[import] Products with descriptions:", products.filter((p) => p.shortDescription.length > 0).length);
}

run().catch((err) => {
  console.error("[import] ERROR:", err);
  process.exit(1);
});
