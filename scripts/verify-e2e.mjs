import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3201;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(`${BASE_URL}/`);
      if (r.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error("Next.js server did not start within timeout");
}

async function run() {
  const catalog = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "src", "data", "catalog.json"), "utf8")
  );
  assert(catalog.products.length >= 35, `Expected >=35 products, got ${catalog.products.length}`);

  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const child = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
    shell: false,
    env: { ...process.env, NODE_ENV: "production" },
  });

  try {
    await waitForServer();
    console.log("[e2e] Server is up on", BASE_URL);

    // 1. Verify storefront routes + favicons return HTTP 200
    const firstProduct = catalog.products[0];
    const routes = [
      "/",
      "/shop",
      "/gifts",
      "/delivery",
      "/about",
      "/cart",
      "/checkout",
      "/orders",
      "/wishlist",
      "/account",
      `/products/${firstProduct.slug}`,
      "/favicon.ico",
      "/icon.png",
    ];

    for (const route of routes) {
      const r = await fetch(`${BASE_URL}${route}`);
      assert(r.status === 200, `Route ${route} expected 200, got ${r.status}`);
    }
    console.log(`[e2e] All ${routes.length} routes + favicons returned HTTP 200`);

    // 2. Test B2C QPay order with UB standard delivery (5,000₮)
    const p1 = catalog.products.find((p) => p.id === 533697) || catalog.products[0]; // 130,000₮
    const b2cRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: p1.id, quantity: 1 }],
        deliveryZone: "ub-standard",
        paymentMethod: "qpay",
        customer: {
          fullName: "Тест Хэрэглэгч",
          phone: "99175760",
          district: "Баянзүрх дүүрэг (БЗД)",
          address: "Сансар 14-01",
        },
        giftCard: {
          ribbon: "Алтан торгон тууз + Лац",
          recipient: "Ээждээ",
          message: "Төрсөн өдрийн мэнд!",
        },
        ebarimtType: "B2C_RECEIPT",
      }),
    });
    assert(b2cRes.status === 201, `B2C order expected 201, got ${b2cRes.status}`);
    const b2cData = await b2cRes.json();
    const b2cOrder = b2cData.order;
    assert(b2cOrder.subtotal === (p1.salePrice ?? p1.price), "B2C subtotal mismatch");
    assert(b2cOrder.deliveryFee === 5000, `Expected 5000 UB delivery fee, got ${b2cOrder.deliveryFee}`);
    assert(b2cOrder.total === b2cOrder.subtotal + 5000, "B2C total mismatch");
    assert(b2cOrder.qpay && b2cOrder.qpay.invoiceId, "QPay invoice missing");

    // Confirm payment & verify eBarimt B2C lottery receipt
    const payRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderNumber: b2cOrder.orderNumber,
        action: "confirm_payment",
      }),
    });
    assert(payRes.status === 200, `Confirm payment expected 200, got ${payRes.status}`);
    const payData = await payRes.json();
    assert(payData.order.paymentStatus === "paid", "Order should be marked paid");
    assert(payData.order.ebarimt?.ddtd, "eBarimt DDTD missing");
    assert(payData.order.ebarimt?.lottery, "eBarimt B2C lottery missing");

    // Verify order receipt page loads 200
    const receiptPage = await fetch(`${BASE_URL}/orders/${b2cOrder.orderNumber}`);
    assert(receiptPage.status === 200, "Order receipt page expected 200");
    console.log(`[e2e] B2C order ${b2cOrder.orderNumber} passed: QPay + 5,000₮ fee + eBarimt lottery ${payData.order.ebarimt.lottery}`);

    // 3. Test B2B order over 500,000₮ (free UB delivery + 7-digit RD)
    const bigItem = catalog.products.find((p) => p.price >= 450000) || catalog.products[0];
    const b2bRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: bigItem.id, quantity: 2 }],
        deliveryZone: "ub-standard",
        paymentMethod: "qpay",
        customer: {
          fullName: "LW Corporate",
          phone: "99175760",
          district: "Сүхбаатар дүүрэг (СБД)",
          address: "Централ тауэр",
        },
        ebarimtType: "B2B_RECEIPT",
        ebarimtCompanyRd: "5116461",
      }),
    });
    assert(b2bRes.status === 201, `B2B order expected 201, got ${b2bRes.status}`);
    const b2bOrder = (await b2bRes.json()).order;
    assert(b2bOrder.deliveryFee === 0, `Expected 0 free delivery >=500k, got ${b2bOrder.deliveryFee}`);
    const b2bPay = await fetch(`${BASE_URL}/api/orders`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderNumber: b2bOrder.orderNumber, action: "confirm_payment" }),
    }).then((r) => r.json());
    assert(b2bPay.order.ebarimt?.receiptType === "B2B_RECEIPT", "Expected B2B_RECEIPT");
    assert(b2bPay.order.ebarimt?.customerTin === "5116461", "Expected customerTin 5116461");
    assert(b2bPay.order.ebarimt?.lottery === null, "B2B receipt should have null lottery");
    console.log(`[e2e] B2B order ${b2bOrder.orderNumber} passed: 0₮ free delivery + RD 5116461`);

    // 4. Test invalid 3-digit company RD returns HTTP 400
    const badRdRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: p1.id, quantity: 1 }],
        deliveryZone: "pickup",
        paymentMethod: "qpay",
        customer: { fullName: "Bad RD", phone: "99112233", address: "" },
        ebarimtType: "B2B_RECEIPT",
        ebarimtCompanyRd: "123",
      }),
    });
    assert(badRdRes.status === 400, `Invalid RD expected 400, got ${badRdRes.status}`);
    console.log("[e2e] Invalid company RD properly rejected with HTTP 400");

    console.log("[e2e] ALL CHECKS PASSED!");
  } finally {
    try {
      child.kill("SIGTERM");
    } catch {
      // ignore
    }
  }
}

run().catch((err) => {
  console.error("[e2e] FAILED:", err);
  process.exit(1);
});
