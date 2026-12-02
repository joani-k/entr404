/*
 * Pit Stop catalog and store settings.
 *
 * This is the one file to edit for prices, products and the order email.
 * Prices are in cents and match "Project Homework 2_ Forecast First Draft.xlsx"
 * (Products & Suppliers tab). "drawing" names a symbol in img/parts.svg.
 * Set soldOut: true on a product to show it as sold out and disable ordering.
 */
window.PitStop = window.PitStop || {};

PitStop.config = {
  // Where orders are emailed. Replace before launch (see README.md).
  orderEmail: "orders@example.com",
  // Michigan sales tax, applied to the item subtotal.
  salesTaxRate: 0.06,
  // Campus delivery fee in cents (the forecast assumes no delivery charge).
  deliveryFeeCents: 0,
  // Largest quantity of a single item in one order.
  maxQtyPerItem: 99,
  // Discount codes shoppers can type at checkout (any capitalization): CODE → percent off every item.
  discountCodes: {
    RISHI: 100,
  },
};

PitStop.categories = [
  { id: "fasteners", name: "Fasteners" },
  { id: "connectors", name: "Connectors & wire" },
  { id: "consumables", name: "Consumables" },
  { id: "filament", name: "Filament" },
  { id: "kits", name: "Kits" },
];

PitStop.products = [
  {
    id: "m3-screws",
    category: "fasteners",
    name: "M3 socket head screws",
    spec: "Stainless steel, pack of 10",
    unit: "pack",
    priceCents: 200,
    drawing: "screw",
    desc: "A go-to fastener for frames, brackets and mounts.",
  },
  {
    id: "m3-nuts",
    category: "fasteners",
    name: "M3 hex nuts",
    spec: "Stainless steel, pack of 20",
    unit: "pack",
    priceCents: 150,
    drawing: "nut",
    desc: "Pairs with the M3 screws.",
  },
  {
    id: "m3-inserts",
    category: "fasteners",
    name: "M3 brass heat-set inserts",
    spec: "Brass, pack of 20",
    unit: "pack",
    priceCents: 300,
    drawing: "insert",
    desc: "Press in with a soldering iron for strong threads in 3D-printed parts.",
  },
  {
    id: "zip-ties",
    category: "fasteners",
    name: "Nylon zip ties, 150 mm",
    spec: "Self-locking, pack of 25",
    unit: "pack",
    priceCents: 150,
    drawing: "zip",
    desc: "For cable runs, harnesses and quick fixes.",
  },
  {
    id: "xt60",
    category: "connectors",
    name: "XT60 connector pair",
    spec: "1 male and 1 female",
    unit: "pair",
    priceCents: 200,
    drawing: "xt60",
    desc: "A common power connector for battery packs and motor controllers.",
  },
  {
    id: "jst-xh",
    category: "connectors",
    name: "JST-XH 2-pin pigtails",
    spec: "Pre-wired, pack of 5",
    unit: "pack",
    priceCents: 300,
    drawing: "jst",
    desc: "For sensors, balance leads and small signal connections.",
  },
  {
    id: "ring-terminals",
    category: "connectors",
    name: "Insulated ring terminals",
    spec: "22–16 AWG, pack of 10",
    unit: "pack",
    priceCents: 150,
    drawing: "ring",
    desc: "Crimp-on terminals for screw posts and bus bars.",
  },
  {
    id: "wire-18",
    category: "connectors",
    name: "Silicone wire, 18 AWG",
    spec: "Sold by the meter",
    unit: "m",
    priceCents: 150,
    drawing: "coil-red",
    desc: "Flexible, heat-resistant wire for power runs.",
  },
  {
    id: "wire-22",
    category: "connectors",
    name: "Silicone wire, 22 AWG",
    spec: "Sold by the meter",
    unit: "m",
    priceCents: 100,
    drawing: "coil-black",
    desc: "Flexible wire for signals, sensors and low-current runs.",
  },
  {
    id: "heat-shrink",
    category: "consumables",
    name: "Heat shrink tubing kit",
    spec: "About 580 pieces, assorted sizes",
    unit: "kit",
    priceCents: 900,
    drawing: "shrink",
    desc: "Insulate and strain-relieve every splice.",
  },
  {
    id: "solder",
    category: "consumables",
    name: "Solder 63/37, 0.8 mm",
    spec: "100 g spool, contains lead",
    unit: "spool",
    priceCents: 800,
    drawing: "solder",
    desc: "Tin-lead solder for electronics. Work in a ventilated area and wash your hands after use.",
  },
  {
    id: "electrical-tape",
    category: "consumables",
    name: "Electrical tape, ¾ in",
    spec: "PVC, 1 roll",
    unit: "roll",
    priceCents: 150,
    drawing: "tape",
    desc: "For marking, bundling and insulating.",
  },
  {
    id: "pla",
    category: "filament",
    name: "PLA filament, 1.75 mm",
    spec: "1 kg spool",
    unit: "spool",
    priceCents: 1600,
    drawing: "spool",
    desc: "Put the color you want in your order notes.",
  },
  {
    id: "kit-emergency",
    category: "kits",
    name: "Competition Emergency Kit",
    spec: "Grab-and-go kit",
    unit: "kit",
    priceCents: 2000,
    drawing: "kit-bolt",
    desc: "Spares for the parts that fail at the worst time.",
    contents: [
      [2, "XT60 connector pairs"],
      [10, "M3 socket head screws"],
      [20, "M3 hex nuts"],
      [25, "zip ties, 150 mm"],
      [10, "insulated ring terminals"],
      ["2 m", "18 AWG silicone wire"],
      [1, "roll of electrical tape"],
    ],
  },
  {
    id: "kit-wiring",
    category: "kits",
    name: "Wiring Restock Pack",
    spec: "Grab-and-go kit",
    unit: "kit",
    priceCents: 2500,
    drawing: "kit",
    desc: "Restock a wiring bench in one order.",
    contents: [
      ["4 m", "18 AWG silicone wire"],
      ["2 m", "22 AWG silicone wire"],
      [5, "JST-XH 2-pin pigtails"],
      [20, "insulated ring terminals"],
      [1, "heat shrink kit (~580 pieces)"],
    ],
  },
];
