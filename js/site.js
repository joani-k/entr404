/*
 * Pit Stop: shared script for every page.
 * Cart (localStorage), product cards with Amazon-style "Add to cart" → quantity stepper,
 * live pit board, header count/search, and helpers.
 * No dependencies. User-entered text is only ever inserted with textContent.
 */
(function () {
  "use strict";

  const P = window.PitStop;
  if (!P || !P.products) return;

  document.documentElement.classList.add("js");

  const config = P.config;
  const MAX = config.maxQtyPerItem;
  const byId = new Map(P.products.map((p) => [p.id, p]));

  P.getProduct = (id) => byId.get(id);
  P.categoryName = (id) => (P.categories.find((c) => c.id === id) || {}).name || "";
  P.plural = (n, one, many) => (n === 1 ? one : many);
  P.productUrl = (p) => `product.html?id=${encodeURIComponent(p.id)}`;

  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  P.money = (cents) => currency.format(cents / 100);
  P.taxLabel = () => `Michigan sales tax (${Math.round(config.salesTaxRate * 1000) / 10}%)`;
  P.isPlaceholderEmail = () => /@example\.(com|org|net)$/i.test(config.orderEmail);
  P.unitLabel = (unit) => (unit === "m" ? "meter" : unit);
  // Keep numbers and their units together on one line ("150 mm", "2 m", "22 AWG").
  P.nbsp = (text) => String(text).replace(/(\d) (?=(mm|m|g|kg|in|AWG|pieces)\b)/g, "$1 ");

  /* ---------- Storage (can be blocked; never let that break the page) ---------- */

  function getStorage(name) {
    try {
      const s = window[name];
      s.setItem("__ps", "1");
      s.removeItem("__ps");
      return s;
    } catch (e) {
      return null;
    }
  }
  const stores = { local: getStorage("localStorage"), session: getStorage("sessionStorage") };

  P.storage = {
    read(kind, key) {
      const s = stores[kind];
      if (!s) return null;
      try {
        return JSON.parse(s.getItem(key));
      } catch (e) {
        return null;
      }
    },
    write(kind, key, value) {
      const s = stores[kind];
      if (!s) return false;
      try {
        s.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        return false;
      }
    },
  };

  /* ---------- DOM helpers ---------- */

  // el("p", { class: "x", text: "hi" }, child, ...). Strings become text nodes, never HTML.
  P.el = function (tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value == null || value === false) continue;
        if (key === "class") node.className = value;
        else if (key === "text") node.textContent = value;
        else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
        else node.setAttribute(key, value === true ? "" : value);
      }
    }
    for (const child of children.flat()) {
      if (child == null || child === false) continue;
      node.append(child instanceof Node ? child : String(child));
    }
    return node;
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  function svgIcon(d, className) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", className || "icon");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", d);
    svg.append(path);
    return svg;
  }
  const TRASH = "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6";

  // A line drawing from img/parts.svg. Decorative: the product name is always next to it.
  P.drawing = function (id, className) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 160 100");
    svg.setAttribute("class", className || "drawing");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", `img/parts.svg#${id}`);
    svg.append(use);
    return svg;
  };

  // "$2.00" shown Amazon-style ($2 with small raised 00), read out as "$2.00".
  P.price = function (cents, className) {
    const [whole, frac] = (cents / 100).toFixed(2).split(".");
    return P.el(
      "p",
      { class: className || "amt" },
      P.el("span", { class: "visually-hidden", text: P.money(cents) }),
      P.el(
        "span",
        { "aria-hidden": "true" },
        P.el("span", { class: "price__sym", text: "$" }),
        P.el("span", { class: "price__whole", text: Number(whole).toLocaleString("en-US") }),
        P.el("span", { class: "price__frac", text: frac })
      )
    );
  };

  /* ---------- Cart ---------- */

  const CART_KEY = "pitstop.cart.v1";

  // Only known, orderable product ids and whole quantities 1–MAX survive.
  function clean(raw) {
    const out = {};
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      for (const id of Object.keys(raw)) {
        const p = byId.get(id);
        const qty = Math.floor(Number(raw[id]));
        if (p && !p.soldOut && Number.isFinite(qty) && qty > 0) out[id] = Math.min(qty, MAX);
      }
    }
    return out;
  }

  let state = clean(P.storage.read("local", CART_KEY));
  const listeners = new Set();
  const notify = () => listeners.forEach((fn) => fn());
  const commit = () => {
    P.storage.write("local", CART_KEY, state);
    notify();
  };

  P.cart = {
    lines() {
      return P.products
        .filter((p) => state[p.id])
        .map((p) => ({ product: p, qty: state[p.id], lineCents: p.priceCents * state[p.id] }));
    },
    count() {
      return Object.values(state).reduce((sum, q) => sum + q, 0);
    },
    qty(id) {
      return state[id] || 0;
    },
    subtotalCents() {
      return this.lines().reduce((sum, line) => sum + line.lineCents, 0);
    },
    add(id, n = 1) {
      const p = byId.get(id);
      if (!p || p.soldOut) return 0;
      state[id] = Math.min((state[id] || 0) + Math.max(1, Math.floor(n) || 1), MAX);
      commit();
      return state[id];
    },
    set(id, qty) {
      if (!byId.has(id)) return;
      if (qty <= 0) delete state[id];
      else state[id] = Math.min(Math.floor(qty), MAX);
      commit();
    },
    clear() {
      state = {};
      commit();
    },
    subscribe(fn) {
      listeners.add(fn);
    },
  };

  window.addEventListener("storage", (e) => {
    if (e.key === CART_KEY) {
      state = clean(P.storage.read("local", CART_KEY));
      notify();
    }
  });

  // A discount code from catalog.js, or null. Codes are matched without regard to case or spaces.
  P.discount = function (code) {
    const c = String(code || "").trim().toUpperCase();
    const percent = Number((config.discountCodes || {})[c]);
    return c && percent > 0 && percent <= 100 ? { code: c, percent } : null;
  };

  // Totals: items − discount, free shipping/pickup, Michigan tax on what's left.
  P.totals = function (subtotalCents, delivery, discount) {
    const discountCents = discount ? Math.round((subtotalCents * discount.percent) / 100) : 0;
    const shippingCents = delivery ? config.deliveryFeeCents : 0;
    const taxable = subtotalCents - discountCents;
    const taxCents = Math.round(taxable * config.salesTaxRate);
    return {
      subtotalCents,
      discount: discountCents ? discount : null,
      discountCents,
      delivery: !!delivery,
      shippingCents,
      taxCents,
      totalCents: taxable + shippingCents + taxCents,
    };
  };
  P.shippingLabel = (t) => (t.delivery ? "Shipping (campus delivery)" : "Pickup on campus");
  P.discountLabel = (t) => `Discount (${t.discount.code}, ${t.discount.percent}% off)`;

  P.renderTotals = function (t) {
    const row = (label, value, cls) =>
      P.el("div", { class: "sum__row" + (cls ? " " + cls : "") }, P.el("dt", { text: label }), P.el("dd", { text: value }));
    const rows = [row("Subtotal", P.money(t.subtotalCents))];
    if (t.discountCents) rows.push(row(P.discountLabel(t), `−${P.money(t.discountCents)}`, "sum__row--discount"));
    rows.push(row(P.shippingLabel(t), t.shippingCents ? P.money(t.shippingCents) : "Free"));
    rows.push(row(P.taxLabel(), P.money(t.taxCents)));
    rows.push(row("Total", P.money(t.totalCents), "sum__row--total"));
    return P.el("dl", { class: "sum" }, rows);
  };

  // Read-only line list (checkout summary).
  P.renderLines = function (lines) {
    return P.el(
      "ul",
      { class: "lines", role: "list" },
      lines.map(({ product: p, qty, lineCents }) =>
        P.el(
          "li",
          { class: "line" },
          P.el(
            "div",
            {},
            P.el("p", { class: "line__name", text: P.nbsp(p.name) }),
            P.el("p", { class: "line__meta", text: `${qty} × ${P.money(p.priceCents)} per ${P.unitLabel(p.unit)}` })
          ),
          P.el("p", { class: "line__total", text: P.money(lineCents) })
        )
      )
    );
  };

  /* ---------- Announcements (one polite live region, shown as a toast) ---------- */

  const toast = P.el("div", { class: "toast", role: "status", "aria-live": "polite" });
  let toastTimer;
  P.announce = function (message) {
    clearTimeout(toastTimer);
    toast.textContent = "";
    setTimeout(() => {
      toast.textContent = message;
      toast.classList.add("is-visible");
      toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
    }, 60);
  };

  /* ---------- Quantity stepper:  [− or 🗑]  [qty]  [+]  ---------- */

  P.lastRemoved = null; // { id, qty } of the most recent removal, for Undo on the cart page

  P.stepper = function (p, scope) {
    const qty = P.cart.qty(p.id);
    const key = (k) => `${scope}-${k}-${p.id}`;
    const change = (next) => {
      if (next <= 0) P.lastRemoved = { id: p.id, qty: P.cart.qty(p.id) };
      P.cart.set(p.id, next);
      P.announce(next > 0 ? `${p.name}: ${Math.min(next, MAX)} in cart.` : `Removed ${p.name} from your cart.`);
    };
    const input = P.el("input", {
      type: "number",
      inputmode: "numeric",
      min: "0",
      max: String(MAX),
      step: "1",
      value: String(qty),
      "aria-label": `Quantity of ${p.name} in cart`,
      "data-focus-key": key("qty"),
    });
    input.addEventListener("change", () => {
      const v = Math.floor(Number(input.value));
      if (input.value.trim() === "" || !Number.isFinite(v) || v < 0) {
        input.value = String(P.cart.qty(p.id));
        return;
      }
      change(v);
    });
    const left =
      qty > 1
        ? P.el("button", { type: "button", "aria-label": `Decrease quantity of ${p.name}`, "data-focus-key": key("dec"), text: "−", onclick: () => change(P.cart.qty(p.id) - 1) })
        : P.el("button", { type: "button", "aria-label": `Remove ${p.name} from cart`, "data-focus-key": key("dec"), onclick: () => change(0) }, svgIcon(TRASH));
    return P.el(
      "div",
      { class: "stepper", role: "group", "aria-label": `${p.name} in cart` },
      left,
      input,
      P.el("button", {
        type: "button",
        "aria-label": `Increase quantity of ${p.name}`,
        "data-focus-key": key("inc"),
        disabled: qty >= MAX,
        text: "+",
        onclick: () => change(P.cart.qty(p.id) + 1),
      })
    );
  };

  // Re-render `container` with `build()`, keeping keyboard focus on the same control
  // (matched by data-focus-key), or on `fallbackKey` if that control is gone.
  P.rerender = function (container, build, fallbackKey) {
    const active = document.activeElement;
    const inside = active && container.contains(active);
    const key = inside ? active.getAttribute("data-focus-key") : null;
    container.replaceChildren(...[].concat(build()).filter(Boolean));
    if (!inside) return;
    const find = (k) => k && container.querySelector(`[data-focus-key="${k}"]`);
    const target = (find(key) && !find(key).disabled && find(key)) || find(fallbackKey);
    if (target) target.focus();
  };

  /* ---------- Product cards (shop grid, related items) ---------- */

  function buyArea(p) {
    if (p.soldOut) return P.el("p", { class: "card__soldout", text: "Sold out" });
    if (!P.cart.qty(p.id)) {
      return P.el("button", {
        type: "button",
        class: "btn btn--go btn--block",
        "aria-label": `Add to cart: ${p.name}`,
        "data-focus-key": `card-add-${p.id}`,
        text: "Add to cart",
        onclick: () => {
          const n = P.cart.add(p.id, 1);
          P.announce(`Added ${p.name}. ${n} in cart.`);
        },
      });
    }
    return P.stepper(p, "card");
  }

  const cardBuys = new Map(); // product id → [buy area elements on this page]

  // headingTag: "h2" when cards sit directly under the page's h1 (shop), "h3" under a section heading.
  P.productCard = function (p, headingTag) {
    const url = P.productUrl(p);
    const buy = P.el("div", { class: "card__buy" }, buyArea(p));
    cardBuys.set(p.id, (cardBuys.get(p.id) || []).concat(buy));
    const body = P.el(
      "div",
      { class: "card__body" },
      P.el(headingTag === "h2" ? "h2" : "h3", { class: "card__title" }, P.el("a", { href: url, text: P.nbsp(p.name) })),
      P.el("p", { class: "card__spec", text: P.nbsp(p.spec) })
    );
    if (p.contents) body.append(P.el("p", { class: "card__spec", text: `Includes ${p.contents.length} kinds of parts` }));
    body.append(
      P.el("div", { class: "card__price" }, P.price(p.priceCents), P.el("span", { class: "card__unit", text: `per ${P.unitLabel(p.unit)}` }))
    );
    return P.el(
      "li",
      { class: "card" },
      P.el("a", { class: "card__img", href: url, tabindex: "-1", "aria-hidden": "true" }, P.drawing(p.drawing)),
      body,
      buy
    );
  };

  function refreshCards() {
    for (const [id, areas] of cardBuys) {
      const p = byId.get(id);
      areas.forEach((area) => {
        if (!document.contains(area)) return;
        const shown = area.querySelector("input");
        const qty = P.cart.qty(id);
        if ((shown ? Number(shown.value) : 0) === qty) return; // this card is already up to date
        // After "Add to cart" focus moves to "+"; after removing the last one it returns to "Add to cart".
        const fallback = qty ? `card-inc-${id}` : `card-add-${id}`;
        P.rerender(area, () => buyArea(p), fallback);
      });
    }
  }
  P.forgetCards = () => cardBuys.clear();

  /* ---------- Pit board (the home page's live cart) ---------- */

  const COLS = 8;
  function boardRows() {
    const n = P.cart.count();
    return ["PIT STOP", `QTY ${n}`, `$${(P.cart.subtotalCents() / 100).toFixed(2)}`, "BOX BOX"];
  }

  function renderBoard(board, animateAll) {
    const rowsEl = board.querySelectorAll("[data-row]");
    boardRows().forEach((text, r) => {
      const rowEl = rowsEl[r];
      if (!rowEl) return;
      const chars = text.padEnd(Math.max(COLS, text.length)).split("");
      let tiles = rowEl.querySelectorAll(".tile");
      if (tiles.length !== chars.length) {
        rowEl.replaceChildren(...chars.map(() => P.el("span", { class: "tile" })));
        tiles = rowEl.querySelectorAll(".tile");
        animateAll = true;
      }
      chars.forEach((ch, i) => {
        const tile = tiles[i];
        const changed = tile.textContent !== ch.trim();
        tile.textContent = ch.trim();
        tile.classList.toggle("tile--blank", ch === " ");
        if (animateAll || changed) {
          tile.style.setProperty("--i", String(animateAll ? r * COLS + i : i));
          tile.classList.remove("is-flipping");
          requestAnimationFrame(() => tile.classList.add("is-flipping"));
        }
      });
    });
    const n = P.cart.count();
    const label = board.querySelector("[data-pitboard-label]");
    if (label) label.textContent = `Your cart: ${n} ${P.plural(n, "item", "items")}, ${P.money(P.cart.subtotalCents())}. Go to cart`;
  }

  /* ---------- Page wiring ---------- */

  const boards = document.querySelectorAll("[data-pitboard]");

  function updateHeader() {
    const n = P.cart.count();
    document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = String(n)));
    document
      .querySelectorAll("[data-cart-link]")
      .forEach((el) => el.setAttribute("aria-label", `Cart, ${n} ${P.plural(n, "item", "items")}`));
  }

  // Simple "Add to cart" buttons in static pages (home page kits).
  document.addEventListener("click", (e) => {
    const adder = e.target.closest("button[data-add]");
    if (!adder) return;
    const p = byId.get(adder.getAttribute("data-add"));
    if (!p || p.soldOut) return;
    const n = P.cart.add(p.id, 1);
    P.announce(`Added ${p.name}. ${n} in cart.`);
  });

  P.cart.subscribe(() => {
    updateHeader();
    boards.forEach((b) => renderBoard(b, false));
    refreshCards();
  });

  // Static prices on the page always reflect catalog.js; sold-out items can't be added.
  document.querySelectorAll("[data-price]").forEach((el) => {
    const p = byId.get(el.getAttribute("data-price"));
    if (p) el.textContent = P.money(p.priceCents);
  });
  document.querySelectorAll("button[data-add]").forEach((btn) => {
    const p = byId.get(btn.getAttribute("data-add"));
    if (p && p.soldOut) {
      btn.disabled = true;
      btn.textContent = "Sold out";
      btn.removeAttribute("aria-label");
    }
  });

  // Keep the header search box showing the current search.
  const q = new URLSearchParams(location.search).get("q");
  const headerSearch = document.getElementById("site-search-q");
  if (q && headerSearch) headerSearch.value = q.slice(0, 80);

  // Header greeting from the signed-in profile cached by the account page.
  function updateAccountLink() {
    const prof = P.storage.read("local", "pitstop.profile.v1");
    const first = prof && typeof prof.name === "string" ? prof.name.trim().split(/\s+/)[0].slice(0, 24) : "";
    document.querySelectorAll("[data-account-hello]").forEach((el) => (el.textContent = first ? `Hello, ${first}` : "Hello, sign in"));
  }
  document.addEventListener("pitstop:profile", updateAccountLink);
  window.addEventListener("storage", (e) => {
    if (e.key === "pitstop.profile.v1") updateAccountLink();
  });
  updateAccountLink();

  document.body.append(toast);
  updateHeader();
  boards.forEach((b) => renderBoard(b, true));
  document.querySelectorAll("[data-setup-notice]").forEach((el) => (el.hidden = !P.isPlaceholderEmail()));
})();
