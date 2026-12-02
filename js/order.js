/* Pit Stop: order page (send-by-email step and printable itemized summary). */
(function () {
  "use strict";

  const P = window.PitStop;
  const found = document.getElementById("order-found");
  const missing = document.getElementById("order-missing");
  if (!P || !P.el || !found) return;

  const raw = P.storage.read("session", "pitstop.order.v1");
  const order = normalize(raw);
  if (!order) {
    missing.hidden = false;
    return;
  }

  // Rebuild lines and totals from the catalog so the email always shows real prices.
  function normalize(o) {
    if (!o || typeof o !== "object" || typeof o.id !== "string" || !Array.isArray(o.lines)) return null;
    const str = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");
    const lines = [];
    for (const l of o.lines) {
      const p = l && P.getProduct(l.id);
      const qty = Math.min(Math.floor(Number(l && l.qty)), P.config.maxQtyPerItem);
      if (p && qty > 0) lines.push({ product: p, qty, lineCents: p.priceCents * qty });
    }
    if (!lines.length || !o.customer || !o.fulfillment || !o.payment) return null;
    const delivery = o.fulfillment.method === "delivery";
    const subtotal = lines.reduce((s, l) => s + l.lineCents, 0);
    return {
      id: str(o.id, 24),
      placedAt: new Date(o.placedAt),
      customer: {
        name: str(o.customer.name, 80),
        email: str(o.customer.email, 120),
        phone: str(o.customer.phone, 20),
        org: str(o.customer.org, 80),
      },
      delivery,
      location: delivery ? str(o.fulfillment.location, 120) : "",
      neededBy: str(o.neededBy, 60),
      invoice: o.payment.method === "invoice",
      treasurer: str(o.payment.treasurer, 120),
      notes: str(o.notes, 500),
      lines,
      totals: P.totals(subtotal, delivery, P.discount(o.discount)),
    };
  }

  const placed = isNaN(order.placedAt)
    ? ""
    : order.placedAt.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
  const fulfillmentText = order.delivery ? `Campus delivery to ${order.location}` : "Pickup on campus";
  const paymentText = order.invoice ? `Invoice my org (treasurer: ${order.treasurer})` : "Pay at pickup or delivery";

  function emailText() {
    const L = [
      `PIT STOP ORDER ${order.id}`,
      `Placed: ${placed}`,
      "",
      `Name: ${order.customer.name}`,
      `Email: ${order.customer.email}`,
    ];
    if (order.customer.phone) L.push(`Phone: ${order.customer.phone}`);
    L.push(`Team / org: ${order.customer.org}`, `Fulfillment: ${fulfillmentText}`);
    if (order.neededBy) L.push(`Needed by: ${order.neededBy}`);
    L.push(`Payment: ${paymentText}`, "", "ITEMS");
    for (const { product: p, qty, lineCents } of order.lines) {
      L.push(`${qty} x ${p.name} (${p.spec}) @ ${P.money(p.priceCents)}/${p.unit} = ${P.money(lineCents)}`);
    }
    const t = order.totals;
    L.push("", `Subtotal: ${P.money(t.subtotalCents)}`);
    if (t.discountCents) L.push(`${P.discountLabel(t)}: -${P.money(t.discountCents)}`);
    L.push(`${P.shippingLabel(t)}: ${t.shippingCents ? P.money(t.shippingCents) : "Free"}`);
    L.push(`${P.taxLabel()}: ${P.money(t.taxCents)}`, `Total: ${P.money(t.totalCents)}`);
    if (order.notes) L.push("", `Notes: ${order.notes}`);
    return L.join("\r\n");
  }

  const text = emailText();
  const subject = `Pit Stop order ${order.id} (${order.customer.org})`;
  const mailto = `mailto:${P.config.orderEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  /* ---------- Send panel ---------- */

  document.querySelectorAll("[data-order-id]").forEach((el) => (el.textContent = order.id));
  document.getElementById("send-email").href = mailto;
  const textarea = document.getElementById("order-text");
  textarea.value = text;

  document.getElementById("copy-order").addEventListener("click", () => {
    const fallback = () => {
      textarea.focus();
      textarea.select();
      P.announce("Order text selected. Press Ctrl+C or ⌘C to copy it.");
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => P.announce("Order copied to your clipboard."), fallback);
    } else {
      fallback();
    }
  });
  document.getElementById("print-order").addEventListener("click", () => window.print());

  /* ---------- Itemized summary ---------- */

  const detail = (label, value) => [P.el("dt", { text: label }), P.el("dd", { text: value })];
  const details = [
    detail("Order", order.id),
    detail("Placed", placed),
    detail("Name", order.customer.name),
    detail("Email", order.customer.email),
    order.customer.phone ? detail("Phone", order.customer.phone) : null,
    detail("Team / org", order.customer.org),
    detail("Fulfillment", fulfillmentText),
    order.neededBy ? detail("Needed by", order.neededBy) : null,
    detail("Payment", paymentText),
    order.notes ? detail("Notes", order.notes) : null,
  ];

  const rows = order.lines.map(({ product: p, qty, lineCents }) =>
    P.el(
      "tr",
      {},
      P.el("th", { scope: "row" }, P.el("span", { class: "receipt__item", text: p.name }), P.el("span", { class: "receipt__spec", text: p.spec })),
      P.el("td", { class: "num", text: String(qty) }),
      P.el("td", { class: "num", text: P.money(p.priceCents) }),
      P.el("td", { class: "num", text: P.money(lineCents) })
    )
  );

  const table = P.el(
    "table",
    { class: "receipt__table" },
    P.el("caption", { class: "visually-hidden", text: `Items in order ${order.id}` }),
    P.el(
      "thead",
      {},
      P.el(
        "tr",
        {},
        P.el("th", { scope: "col", text: "Item" }),
        P.el("th", { scope: "col", class: "num", text: "Qty" }),
        P.el("th", { scope: "col", class: "num", text: "Unit" }),
        P.el("th", { scope: "col", class: "num", text: "Total" })
      )
    ),
    P.el("tbody", {}, rows)
  );

  document
    .getElementById("receipt")
    .append(
      P.el("dl", { class: "receipt__details" }, details.filter(Boolean).flat()),
      table,
      P.renderTotals(order.totals)
    );

  found.hidden = false;
})();
