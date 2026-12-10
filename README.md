# LW Organic — Гар хийцийн лаа, бэлэг дурсгалын урлан (`lworganic.mn`)

Next.js 16 storefront migrated from Zochil (`lworganic.mn`, Shop ID `16461`) for **LW Organic DIY House** — handmade sculptural candles, floral candle bouquets, souvenir decor, bath sets, and luxury gift boxes.

## Features
- Live Zochil catalog importer (`npm run catalog:import`) syncing all 39 authentic products, categories, prices, and short descriptions
- Velvet Plum, Botanical Emerald & Antique Gold candlelight gift-boutique aesthetic with verified Mongolian (`Ө/ө/Ү/ү`) Google Fonts (`Cormorant Garamond` + `Montserrat`)
- Interactive **Бэлэг ба Ил захидал угсрагч** (`/gifts`) with custom ribbon & greeting card messages attached to cart items
- QPay v2 API integration (with automatic Sandbox Demo Mode fallback) + callback webhook
- eBarimt PosAPI 3.0 API integration (B2C + 7-digit Mongolian РД B2B validation)
- Delivery zones, fees, and 7-stage order status workflow
- End-to-end verification (`npm run verify:e2e`)
