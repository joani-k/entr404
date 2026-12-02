/* Pit Stop: shopping cart page. */
(function () {
  "use strict";

  const P = window.PitStop;
  const items = document.getElementById("cart-items");
  const summary = document.getElementById("cart-summary");
  if (!P || !P.el || !items) return;

  const subtotalText = () => {
    const n = P.cart.count();
    return `Subtotal (${n} ${P.plural(n, "item", "items")}): ${P.money(P.cart.subtotalCents())}`;
  };

  function undoRow() {
    const r = P.lastRemoved;
    const p = r && P.getProduct(r.id);
    if (!p || P.cart.qty(p.id)) return null;
    return P.el(
      "p",
      { class: "undo" },
      P.el("span", {}, P.el("a", { href: P.productUrl(p), text: P.nbsp(p.name) }), " was removed from your cart."),
      P.el("button", {
        type: "button",
        class: "text-btn",
        "data-focus-key": "undo",
        "aria-label": `Undo: put ${p.name} back in your cart`,
        text: "Undo",
        onclick: () => {
          P.lastRemoved = null;
          P.cart.set(p.id, r.qty);
          P.announce(`${p.name} is back in your cart.`);
          const back = items.querySelector(`[data-focus-key="cart-delete-${p.id}"]`);
          if (back) back.focus();
        },
      })
    );
  }

  function row({ product: p, lineCents }) {
    const url = P.productUrl(p);
    return P.el(
      "li",
      { class: "cart-row" },
      P.el("a", { class: "cart-row__img", href: url, tabindex: "-1", "aria-hidden": "true" }, P.drawing(p.drawing)),
      P.el(
        "div",
        { class: "cart-row__info" },
        P.el("h3", { class: "cart-row__name" }, P.el("a", { href: url, text: P.nbsp(p.name) })),
        P.el("p", { class: "small", text: `${P.nbsp(p.spec)}. ${P.money(p.priceCents)} per ${P.unitLabel(p.unit)}.` }),
        P.el(
          "div",
          { class: "cart-row__actions" },
          P.stepper(p, "cart"),
          P.el("button", {
            type: "button",
            class: "text-btn",
            "aria-label": `Delete ${p.name}`,
            "data-focus-key": `cart-delete-${p.id}`,
            text: "Delete",
            onclick: () => {
              P.lastRemoved = { id: p.id, qty: P.cart.qty(p.id) };
              P.cart.set(p.id, 0);
              P.announce(`Removed ${p.name} from your cart.`);
            },
          })
        )
      ),
      P.price(lineCents, "amt cart-row__total")
    );
  }

  function build() {
    const lines = P.cart.lines();
    const undo = undoRow();
    if (!lines.length) {
      return [
        undo,
        P.el(
          "div",
          { class: "empty" },
          P.el("h2", { text: "Your Pit Stop cart is empty" }),
          P.el("p", { text: "Find connectors, fasteners, wire and more in the shop." }),
          P.el("div", { class: "hero__actions" }, P.el("a", { class: "btn btn--go", href: "shop.html", text: "Shop parts" }))
        ),
      ];
    }
    return [
      undo,
      P.el("ul", { class: "cart-rows", role: "list" }, lines.map(row)),
      P.el("p", { class: "cart-subtotal", text: subtotalText() }),
    ];
  }

  function renderSummary() {
    const has = P.cart.count() > 0;
    summary.hidden = !has;
    if (!has) return;
    summary.replaceChildren(
      P.el("p", { class: "buybox__subtotal", text: subtotalText() }),
      P.el("p", { class: "small", text: "Sales tax is added at checkout. Nothing is charged online." }),
      P.el("a", { class: "btn btn--go btn--block", href: "checkout.html", text: "Proceed to checkout" }),
      P.el("a", { class: "btn btn--block", href: "shop.html", text: "Continue shopping" })
    );
  }

  function render() {
    // If the focused control disappears (its line was removed), land on Undo.
    P.rerender(items, build, "undo");
    renderSummary();
  }

  P.cart.subscribe(render);
  render();
})();
