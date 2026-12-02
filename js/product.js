/* Pit Stop: product page (product.html?id=...). */
(function () {
  "use strict";

  const P = window.PitStop;
  const root = document.getElementById("product-root");
  if (!P || !P.el || !root) return;

  const id = new URLSearchParams(location.search).get("id");
  const p = id && P.getProduct(id);

  if (!p) {
    document.title = "Part not found · Pit Stop";
    root.replaceChildren(
      P.el(
        "div",
        { class: "page-head" },
        P.el("h1", { text: "We couldn't find that part" }),
        P.el("p", { class: "lede", text: "The link may be old or mistyped. Search for it, or browse everything we stock." }),
        P.el("div", { class: "hero__actions" }, P.el("a", { class: "btn btn--go", href: "shop.html", text: "Shop all parts" }))
      )
    );
    return;
  }

  document.title = `${p.name} · Pit Stop`;
  const catUrl = `shop.html?category=${p.category}`;
  const catName = P.categoryName(p.category);

  /* ---------- About this item ---------- */

  const about = P.el(
    "ul",
    { class: "about" },
    P.el("li", { text: p.desc }),
    P.el("li", { text: P.nbsp(p.spec) + "." }),
    P.el("li", { text: `Priced per ${P.unitLabel(p.unit)}. Order as many as you need, up to ${P.config.maxQtyPerItem}.` })
  );
  const aboutBlock = [P.el("h2", { class: "pdp__h2", text: "About this item" }), about];
  if (p.contents) {
    aboutBlock.push(
      P.el(
        "table",
        { class: "bom" },
        P.el("caption", { class: "pdp__caption", text: "What's in the kit" }),
        P.el("thead", {}, P.el("tr", {}, P.el("th", { scope: "col", text: "Qty" }), P.el("th", { scope: "col", text: "Part" }))),
        P.el(
          "tbody",
          {},
          p.contents.map(([q, what]) =>
            P.el("tr", {}, P.el("td", { class: "bom__qty", text: P.nbsp(String(q)) }), P.el("td", { text: P.nbsp(what[0].toUpperCase() + what.slice(1)) }))
          )
        )
      )
    );
  }

  /* ---------- Buy box ---------- */

  const inCart = P.el("p", { class: "buybox__incart", "aria-live": "off" });
  const added = P.el("div", { class: "added", tabindex: "-1", hidden: true });
  let buy;

  if (p.soldOut) {
    buy = P.el("p", { class: "card__soldout", text: "Sold out. Check back soon, or email us to ask when it's restocked." });
  } else {
    const select = P.el(
      "select",
      { class: "input", id: "qty", name: "qty" },
      Array.from({ length: 30 }, (_, i) => P.el("option", { value: String(i + 1), text: String(i + 1) }))
    );
    buy = P.el(
      "form",
      { class: "buybox__form" },
      P.el("label", { for: "qty", text: "Quantity" }),
      select,
      P.el("button", { type: "submit", class: "btn btn--go btn--block", text: "Add to cart" })
    );
    buy.addEventListener("submit", (e) => {
      e.preventDefault();
      const n = Number(select.value) || 1;
      P.cart.add(p.id, n);
      const count = P.cart.count();
      added.replaceChildren(
        P.el("p", { class: "added__title", text: `Added ${n} to your cart` }),
        P.el("p", { text: `Cart subtotal (${count} ${P.plural(count, "item", "items")}): ${P.money(P.cart.subtotalCents())}` }),
        P.el(
          "div",
          { class: "added__actions" },
          P.el("a", { class: "btn btn--go btn--block", href: "checkout.html", text: "Proceed to checkout" }),
          P.el("a", { class: "btn btn--block", href: "cart.html", text: "Go to cart" })
        )
      );
      added.hidden = false;
      added.focus();
      select.value = "1";
    });
  }

  function syncInCart() {
    const q = P.cart.qty(p.id);
    inCart.textContent = q ? `${q} in your cart` : "";
    inCart.hidden = !q;
  }
  P.cart.subscribe(syncInCart);
  syncInCart();

  const buybox = P.el(
    "aside",
    { class: "buybox", "aria-label": "Buy" },
    P.el("div", { class: "card__price" }, P.price(p.priceCents, "amt amt--big"), P.el("span", { class: "card__unit", text: `per ${P.unitLabel(p.unit)}` })),
    P.el("p", { text: "Pickup on campus or free campus delivery. We aim to have orders ready the same day." }),
    inCart,
    buy,
    added,
    P.el("p", { class: "small", text: "Nothing is charged online. Pay at pickup or delivery, or have us invoice your org." })
  );

  /* ---------- Page ---------- */

  const related = P.products.filter((x) => x.category === p.category && x.id !== p.id);

  root.replaceChildren(
    P.el(
      "nav",
      { class: "crumbs", "aria-label": "Breadcrumb" },
      P.el(
        "ol",
        {},
        P.el("li", {}, P.el("a", { href: "shop.html", text: "Shop" })),
        P.el("li", {}, P.el("a", { href: catUrl, text: catName })),
        P.el("li", { "aria-current": "page", text: P.nbsp(p.name) })
      )
    ),
    P.el(
      "div",
      { class: "pdp" },
      P.el(
        "div",
        { class: "pdp__head" },
        P.el("h1", { class: "pdp__title", text: P.nbsp(p.name) }),
        P.el("p", {}, P.el("a", { href: catUrl, text: `More ${catName.toLowerCase()}` }))
      ),
      P.el("div", { class: "pdp__img" }, P.drawing(p.drawing)),
      buybox,
      P.el("div", { class: "pdp__info" }, ...aboutBlock)
    ),
    ...(related.length
      ? [
          P.el(
            "section",
            { class: "related", "aria-labelledby": "related-title" },
            P.el("h2", { id: "related-title", text: `More in ${catName}` }),
            P.el("ul", { class: "grid", role: "list" }, related.map((x) => P.productCard(x, "h3")))
          ),
        ]
      : [])
  );
})();
