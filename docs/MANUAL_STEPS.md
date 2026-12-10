# LW Organic (`lworganic.mn`) — erxes 3.0 & Production Manual Steps

These merchant-side administrative actions require credentials and access inside your **erxes 3.0** workspace and Mongolian merchant portals (QPay / eBarimt PosAPI 3.0) and cannot be automated without live production keys.

## 1. QPay Live Merchant Credentials
- **erxes 3.0 path:** `Settings → Payments → QPay`
- Enter your live QPay v2 merchant credentials (`QPAY_USERNAME`, `QPAY_PASSWORD`, `QPAY_INVOICE_CODE`) and set `QPAY_CALLBACK_SECRET` in Vercel Environment Variables (`Settings → Environment Variables`).
- Callback webhook URL: `https://lworganic-web.vercel.app/api/payments/qpay/callback`
- Until live credentials are configured, checkout automatically operates in **QPay Sandbox Demo Mode** with QR generation and simulated payment confirmation.

## 2. eBarimt PosAPI 3.0 Connection
- **erxes 3.0 path:** `Settings → Integrations → eBarimt (PosAPI)`
- Connect your live PosAPI 3.0 REST gateway (`EBARIMT_POSAPI_URL`), merchant TIN (`EBARIMT_MERCHANT_TIN`), district code (`EBARIMT_DISTRICT_CODE=23` for Баянзүрх дүүрэг), branch (`EBARIMT_BRANCH_NO`), and POS number (`EBARIMT_POS_NO`).
- Set `EBARIMT_VAT_ENABLED=true` if LW Organic is VAT-registered (`НӨАТ төлөгч`).
- Until configured, receipts are issued in **eBarimt Sandbox Demo Mode** with full B2C lottery format and B2B 7-digit Mongolian РД validation.

## 3. Delivery Zones, Fees & Order Statuses in erxes 3.0
- **erxes 3.0 path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- Mirror the storefront's configured zones:
  - **Улаанбаатар хот (Стандарт · 24–48 цаг):** `5,000₮` (`500,000₮`-өөс дээш үнэгүй)
  - **Улаанбаатар хот (Яаралтай / A бүс · 24 цаг):** `10,000₮` (`500,000₮`-өөс дээш үнэгүй)
  - **Орон нутаг (Монгол шуудан / Нарантуулын өргөтгөл):** `10,000₮`
  - **Урлангаас өөрөө авах (БЗД, 1-р хороо, Сансар 14-01):** `0₮`
- Mirror the 7-stage order workflow: `Төлбөр хүлээгдэж байна` → `Төлбөр төлөгдсөн` → `Баталгаажсан` → `Урлаж / Бэлтгэж байна` → `Хүргэлтэд гарсан` → `Хүргэгдсэн` / `Цуцлагдсан`.

## 4. Custom Domain (`lworganic.mn`)
- In Vercel Project `lworganic-web` → `Settings → Domains`, attach `lworganic.mn` and `www.lworganic.mn`, then update DNS A/CNAME records at your registrar.
