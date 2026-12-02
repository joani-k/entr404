/* Pit Stop: checkout page (validation, order summary, hand-off to order.html). */
(function () {
  "use strict";

  const P = window.PitStop;
  const form = document.getElementById("checkout-form");
  if (!P || !P.el || !form) return;

  const ORDER_KEY = "pitstop.order.v1";
  const layout = document.getElementById("checkout-layout");
  const emptyState = document.getElementById("checkout-empty");
  const summary = document.getElementById("checkout-summary");
  const errorBox = document.getElementById("error-summary");
  const errorList = document.getElementById("error-list");
  const f = form.elements;

  const fulfillment = () => f.fulfillment.value;
  const payment = () => f.payment.value;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = [
    { name: "name", test: (v) => v.length >= 2, msg: "Enter your name." },
    { name: "email", test: (v) => EMAIL_RE.test(v), msg: "Enter a valid email address, like name@umich.edu." },
    { name: "phone", optional: true, test: (v) => /^[0-9\s()+.-]{7,20}$/.test(v), msg: "Enter a phone number using digits, or leave it blank." },
    { name: "org", test: (v) => v.length >= 2, msg: "Enter your team or student org, or “Personal”." },
    { name: "location", when: () => fulfillment() === "delivery", test: (v) => v.length >= 3, msg: "Enter the building and room for delivery." },
    { name: "treasurer", when: () => payment() === "invoice", test: (v) => EMAIL_RE.test(v), msg: "Enter your treasurer's email so we can send the invoice." },
    { name: "agree", checkbox: true, test: (v) => v, msg: "Confirm that you agree to the Terms of Use." },
  ];

  /* ---------- Discount code (kept in sessionStorage for this visit) ---------- */

  const DISCOUNT_KEY = "pitstop.discount.v1";
  let discount = P.discount(P.storage.read("session", DISCOUNT_KEY));
  const promo = P.el("div", { class: "promo" });

  function renderPromo(focusAfter) {
    if (discount) {
      const remove = P.el("button", {
        type: "button",
        class: "text-btn",
        text: "Remove code",
        onclick: () => {
          discount = null;
          P.storage.write("session", DISCOUNT_KEY, "");
          renderSummary();
          renderPromo(true);
          P.announce("Discount code removed.");
        },
      });
      promo.replaceChildren(P.el("p", { class: "promo__applied", text: `Code ${discount.code} applied: ${discount.percent}% off.` }), remove);
      if (focusAfter) remove.focus();
      return;
    }
    const input = P.el("input", { class: "input", id: "promo-code", type: "text", autocomplete: "off", spellcheck: "false", maxlength: "32" });
    const error = P.el("p", { class: "field__error", id: "promo-error", hidden: true });
    const form = P.el(
      "form",
      { class: "promo__form", novalidate: true },
      P.el("label", { for: "promo-code", text: "Discount code" }),
      P.el("div", { class: "promo__row" }, input, P.el("button", { type: "submit", class: "btn btn--small", text: "Apply" })),
      error
    );
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const found = P.discount(input.value);
      if (!found) {
        error.textContent = input.value.trim() ? "That code isn't valid. Check the spelling and try again." : "Enter a discount code.";
        error.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", "promo-error");
        return input.focus();
      }
      discount = found;
      P.storage.write("session", DISCOUNT_KEY, found.code);
      renderSummary();
      renderPromo(true);
      P.announce(`Code ${found.code} applied: ${found.percent}% off.`);
    });
    promo.replaceChildren(form);
    if (focusAfter) input.focus();
  }

  /* ---------- Summary ---------- */

  function renderSummary() {
    const lines = P.cart.lines();
    const hasItems = lines.length > 0;
    layout.hidden = !hasItems;
    emptyState.hidden = hasItems;
    if (!hasItems) return;
    const delivery = fulfillment() === "delivery";
    summary.replaceChildren(
      P.el(
        "div",
        { class: "summary__head" },
        P.el("h2", { class: "summary__title", id: "summary-title", text: "Order summary" }),
        P.el("a", { class: "text-btn", href: "cart.html", text: "Edit cart" })
      ),
      P.renderLines(lines),
      P.renderTotals(P.totals(P.cart.subtotalCents(), delivery, discount)),
      promo,
      P.el("p", { class: "summary__note small", text: "Nothing is charged online. You pay at pickup or delivery, or we invoice your org." })
    );
  }

  /* ---------- Conditional fields ---------- */

  function syncConditional() {
    const delivery = fulfillment() === "delivery";
    const invoice = payment() === "invoice";
    document.getElementById("delivery-fields").hidden = !delivery;
    document.getElementById("invoice-fields").hidden = !invoice;
    f.location.required = delivery;
    f.treasurer.required = invoice;
    renderSummary();
  }

  /* ---------- Validation ---------- */

  function setDescribedBy(field, id, on) {
    const ids = new Set((field.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean));
    on ? ids.add(id) : ids.delete(id);
    if (ids.size) field.setAttribute("aria-describedby", [...ids].join(" "));
    else field.removeAttribute("aria-describedby");
  }

  function setFieldError(field, msg) {
    const id = `${field.id}-error`;
    let err = document.getElementById(id);
    if (msg) {
      if (!err) {
        err = P.el("p", { class: "field__error", id });
        field.closest(".field").append(err);
      }
      err.textContent = msg;
      field.setAttribute("aria-invalid", "true");
      setDescribedBy(field, id, true);
    } else {
      if (err) err.remove();
      field.removeAttribute("aria-invalid");
      setDescribedBy(field, id, false);
    }
  }

  function validate() {
    const errors = [];
    for (const r of rules) {
      const field = f[r.name];
      const value = r.checkbox ? field.checked : field.value.trim();
      const active = !r.when || r.when();
      const ok = !active || (r.optional && value === "") || r.test(value);
      setFieldError(field, ok ? "" : r.msg);
      if (!ok) errors.push({ field, msg: r.msg });
    }
    return errors;
  }

  function showErrors(items) {
    errorList.replaceChildren(
      ...items.map(({ field, msg }) => P.el("li", {}, field ? P.el("a", { href: `#${field.id}`, text: msg }) : msg))
    );
    errorBox.hidden = false;
    errorBox.focus();
  }

  /* ---------- Order ---------- */

  function newOrderId(date) {
    const pad = (n) => String(n).padStart(2, "0");
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 symbols, no 0/O or 1/I
    const bytes = crypto.getRandomValues(new Uint8Array(4));
    const suffix = Array.from(bytes, (b) => alphabet[b % 32]).join("");
    return `PS-${String(date.getFullYear()).slice(2)}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${suffix}`;
  }

  function buildOrder() {
    const val = (name, max) => (f[name].value || "").trim().slice(0, max);
    const delivery = fulfillment() === "delivery";
    const invoice = payment() === "invoice";
    const now = new Date();
    return {
      v: 1,
      id: newOrderId(now),
      placedAt: now.toISOString(),
      customer: { name: val("name", 80), email: val("email", 120), phone: val("phone", 20), org: val("org", 80) },
      fulfillment: delivery ? { method: "delivery", location: val("location", 120) } : { method: "pickup" },
      neededBy: val("neededBy", 60),
      payment: invoice ? { method: "invoice", treasurer: val("treasurer", 120) } : { method: "on-receipt" },
      notes: val("notes", 500),
      discount: discount ? discount.code : "",
      lines: P.cart.lines().map(({ product, qty }) => ({ id: product.id, qty })),
    };
  }

  /* ---------- Wiring ---------- */

  let attempted = false;
  let dirty = false;
  let leaving = false;

  window.addEventListener("beforeunload", (e) => {
    if (dirty && !leaving) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  form.addEventListener("change", (e) => {
    if (e.target.name === "fulfillment" || e.target.name === "payment") syncConditional();
    if (attempted) validate();
  });
  form.addEventListener("input", () => {
    dirty = true;
    if (attempted) validate();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    attempted = true;
    if (!P.cart.count()) return renderSummary();
    const errors = validate();
    if (errors.length) return showErrors(errors);
    errorBox.hidden = true;
    if (!P.storage.write("session", ORDER_KEY, buildOrder())) {
      return showErrors([{ msg: `Your browser is blocking site storage, so we can't prepare the order page. Email your order to ${P.config.orderEmail} instead.` }]);
    }
    P.cart.clear();
    leaving = true;
    location.href = "order.html";
  });

  // Signed in? Fill in name and email from the account (only into empty fields).
  const profile = P.storage.read("local", "pitstop.profile.v1");
  if (profile && typeof profile === "object") {
    if (!f.name.value && typeof profile.name === "string") f.name.value = profile.name.slice(0, 80);
    if (!f.email.value && typeof profile.email === "string") f.email.value = profile.email.slice(0, 120);
  }

  renderPromo(false);
  P.cart.subscribe(renderSummary);
  form.hidden = false;
  syncConditional();
})();
