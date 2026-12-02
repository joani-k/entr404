/* Pit Stop: shop page. Amazon-style results: filters sidebar, sort, product grid. */
(function () {
  "use strict";

  const P = window.PitStop;
  const grid = document.getElementById("grid");
  if (!P || !P.el || !grid) return;

  const countEl = document.getElementById("results-count");
  const titleEl = document.getElementById("results-title");
  const empty = document.getElementById("empty");
  const emptyText = document.getElementById("empty-text");
  const catBox = document.getElementById("filter-categories");
  const priceBox = document.getElementById("filter-prices");
  const sortEl = document.getElementById("sort");
  const toggle = document.getElementById("filters-toggle");
  const activeCount = document.getElementById("filter-count");

  const PRICES = [
    { id: "any", label: "Any price", test: () => true },
    { id: "under2", label: "Under $2", test: (c) => c < 200 },
    { id: "2to5", label: "$2 to $5", test: (c) => c >= 200 && c < 500 },
    { id: "5to10", label: "$5 to $10", test: (c) => c >= 500 && c < 1000 },
    { id: "10plus", label: "$10 & above", test: (c) => c >= 1000 },
  ];
  const SORTS = {
    featured: (a, b) => P.products.indexOf(a) - P.products.indexOf(b),
    "price-asc": (a, b) => a.priceCents - b.priceCents || SORTS.featured(a, b),
    "price-desc": (a, b) => b.priceCents - a.priceCents || SORTS.featured(a, b),
    name: (a, b) => a.name.localeCompare(b.name),
  };

  /* ---------- State from the URL ---------- */

  const params = new URLSearchParams(location.search);
  const validCats = new Set(P.categories.map((c) => c.id));
  const query = (params.get("q") || "").trim().slice(0, 80);
  let cats = new Set((params.get("category") || "").split(",").filter((c) => validCats.has(c)));
  let price = PRICES.some((p) => p.id === params.get("price")) ? params.get("price") : "any";
  let sort = SORTS[params.get("sort")] ? params.get("sort") : "featured";
  sortEl.value = sort;

  /* ---------- Search: forgiving about case, spaces and dashes ("xt 60" finds XT60) ---------- */

  const compact = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  function matchesQuery(p) {
    if (!terms.length) return true;
    const bom = (p.contents || []).map(([q, what]) => `${q} ${what}`);
    const hay = [p.name, p.spec, p.desc, P.categoryName(p.category), ...bom].join(" ").toLowerCase();
    const hayCompact = compact(hay);
    const whole = compact(query);
    return terms.every((t) => hay.includes(t) || hayCompact.includes(compact(t))) || (whole && hayCompact.includes(whole));
  }
  const priceTest = () => PRICES.find((p) => p.id === price).test;

  // With a search, "Featured" means "best match": name, then details, then category.
  function relevance(p) {
    const fields = [
      [p.name, 8],
      [`${p.spec} ${p.desc} ${(p.contents || []).map(([q, w]) => `${q} ${w}`).join(" ")}`, 3],
      [P.categoryName(p.category), 1],
    ];
    let score = 0;
    for (const t of terms) {
      for (const [text, weight] of fields) {
        const low = text.toLowerCase();
        if (low.includes(t) || compact(low).includes(compact(t))) {
          score += weight;
          break;
        }
      }
    }
    return score;
  }

  /* ---------- Filters sidebar ---------- */

  const catInputs = P.categories.map((c) => {
    const input = P.el("input", { type: "checkbox", id: `cat-${c.id}`, value: c.id });
    input.checked = cats.has(c.id);
    input.addEventListener("change", () => {
      input.checked ? cats.add(c.id) : cats.delete(c.id);
      update();
    });
    const count = P.el("span", { class: "filter__count" });
    catBox.append(P.el("label", { class: "filter__option", for: `cat-${c.id}` }, input, P.el("span", { text: c.name }), count));
    return { c, input, count };
  });

  PRICES.forEach((pr) => {
    const input = P.el("input", { type: "radio", name: "price", id: `price-${pr.id}`, value: pr.id });
    input.checked = pr.id === price;
    input.addEventListener("change", () => {
      price = pr.id;
      update();
    });
    priceBox.append(P.el("label", { class: "filter__option", for: `price-${pr.id}` }, input, P.el("span", { text: pr.label })));
  });

  sortEl.addEventListener("change", () => {
    sort = sortEl.value;
    update();
  });

  function clearFilters() {
    cats = new Set();
    price = "any";
    catInputs.forEach(({ input }) => (input.checked = false));
    document.getElementById("price-any").checked = true;
    update();
  }
  document.getElementById("clear-filters").addEventListener("click", clearFilters);
  document.getElementById("empty-clear").addEventListener("click", () => {
    if (query) location.href = "shop.html";
    else clearFilters();
  });

  // Filters sit beside the results on wide screens and fold behind "Filters" on phones.
  const wide = matchMedia("(min-width: 900px)");
  const syncToggle = () => (toggle.open = wide.matches);
  wide.addEventListener("change", syncToggle);
  syncToggle();

  /* ---------- Render ---------- */

  function update() {
    const testPrice = priceTest();
    const base = P.products.filter((p) => matchesQuery(p) && testPrice(p.priceCents));
    const order = sort === "featured" && terms.length ? (a, b) => relevance(b) - relevance(a) || SORTS.featured(a, b) : SORTS[sort];
    const list = base.filter((p) => !cats.size || cats.has(p.category)).sort(order);

    catInputs.forEach(({ c, count }) => (count.textContent = String(base.filter((p) => p.category === c.id).length)));

    P.forgetCards();
    grid.replaceChildren(...list.map((p) => P.productCard(p, "h2")));
    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;

    const n = list.length;
    const forQuery = query ? ` for “${query}”` : "";
    countEl.textContent = `${n} ${P.plural(n, "result", "results")}${forQuery}`;
    titleEl.textContent = cats.size === 1 ? P.categoryName([...cats][0]) : query ? "Search results" : "Shop parts";
    emptyText.textContent = query
      ? `No results for “${query}”${cats.size || price !== "any" ? " with these filters" : ""}. Check the spelling, try a more general word, or ask us to stock it.`
      : "No parts match these filters. Try removing one.";

    const active = cats.size + (price !== "any" ? 1 : 0);
    activeCount.textContent = active ? `(${active} on)` : "";

    // Keep the address shareable.
    const out = new URLSearchParams();
    if (query) out.set("q", query);
    if (cats.size) out.set("category", [...cats].join(","));
    if (price !== "any") out.set("price", price);
    if (sort !== "featured") out.set("sort", sort);
    history.replaceState(null, "", location.pathname + (out.toString() ? `?${out}` : ""));

    // Highlight the matching category link in the header.
    const current = cats.size === 1 ? `shop.html?category=${[...cats][0]}` : cats.size || query ? null : "shop.html";
    document.querySelectorAll(".subnav a").forEach((a) => {
      if (a.getAttribute("href") === current) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  update();
})();
