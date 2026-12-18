/* CLUTCH admin — static cutover build.
 * Data source: embedded export of the own-build store (2026-12-06).
 * Nothing here is invented: 18 products, 0 orders, 3 customers,
 * CLUTCH10 active 10%, money $0 / $0, 0 gift cards, 0 waitlist.
 * New orders / money entries / customers / codes added here are saved
 * in this browser's localStorage until the Supabase backend is connected
 * (see config.js). Add Order also emails a copy via FormSubmit to
 * clutchbuiltdifferent@gmail.com.
 */

"use strict";

/* ---- Embedded export (2026-12-06, from clutch-own/export-2026-12-06.json) ---- */
const CLUTCH_EXPORT = {
  exported_at: "2026-12-06T20:05:00-05:00",
  products: [
    { id: 1, slug: "ues-mesh-shorts", name: "UES Mesh Shorts", color: "Cream / Tan Map Print", category: "shorts", price_cents: 2500, shipping_cents: 1000, sizes: ["S", "M", "L", "XL"], stock: { S: 10, M: 10, L: 5, XL: 5 }, made_to_order: false, drop_label: "Drop 001" },
    { id: 2, slug: "boxy-hoodie-baby-blue", name: "CLUTCH Boxy Hoodie", color: "Baby Blue", category: "hoodie", price_cents: 7000, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 3, slug: "boxy-hoodie-pink", name: "CLUTCH Boxy Hoodie", color: "Pink", category: "hoodie", price_cents: 7000, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 4, slug: "boxy-hoodie-heather-gray", name: "CLUTCH Boxy Hoodie", color: "Heather Gray", category: "hoodie", price_cents: 7000, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 5, slug: "boxy-hoodie-brick-red", name: "CLUTCH Boxy Hoodie", color: "Brick Red", category: "hoodie", price_cents: 7000, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 6, slug: "boxy-hoodie-black", name: "CLUTCH Boxy Hoodie", color: "Black", category: "hoodie", price_cents: 7000, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 7, slug: "zip-up-hoodie-flower-gray", name: "CLUTCH Zip-Up Hoodie", color: "Flower Gray", category: "zipup", price_cents: 7500, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 8, slug: "zip-up-hoodie-navy-blue", name: "CLUTCH Zip-Up Hoodie", color: "Navy Blue", category: "zipup", price_cents: 7500, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 9, slug: "zip-up-hoodie-apricot", name: "CLUTCH Zip-Up Hoodie", color: "Apricot", category: "zipup", price_cents: 7500, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 10, slug: "zip-up-hoodie-light-purple", name: "CLUTCH Zip-Up Hoodie", color: "Light Purple", category: "zipup", price_cents: 7500, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 11, slug: "zip-up-hoodie-haze-blue", name: "CLUTCH Zip-Up Hoodie", color: "Haze Blue", category: "zipup", price_cents: 7500, sizes: ["S", "M", "L", "XL", "2XL"], made_to_order: true },
    { id: 12, slug: "tee-black", name: "CLUTCH Tee", color: "Black", category: "tee", price_cents: 3500, sizes: ["S", "M", "L", "XL", "2XL", "3XL"], made_to_order: true },
    { id: 13, slug: "tee-pink", name: "CLUTCH Tee", color: "Pink", category: "tee", price_cents: 3500, sizes: ["S", "M", "L", "XL", "2XL", "3XL"], made_to_order: true },
    { id: 14, slug: "tee-blue", name: "CLUTCH Tee", color: "Blue", category: "tee", price_cents: 3500, sizes: ["S", "M", "L", "XL", "2XL", "3XL"], made_to_order: true },
    { id: 15, slug: "tee-dark-gray", name: "CLUTCH Tee", color: "Dark Gray", category: "tee", price_cents: 3500, sizes: ["S", "M", "L", "XL", "2XL", "3XL"], made_to_order: true },
    { id: 16, slug: "tee-wine-red", name: "CLUTCH Tee", color: "Wine Red", category: "tee", price_cents: 3500, sizes: ["S", "M", "L", "XL", "2XL", "3XL"], made_to_order: true },
    { id: 17, slug: "tee-coffee", name: "CLUTCH Tee", color: "Coffee", category: "tee", price_cents: 3500, sizes: ["S", "M", "L", "XL", "2XL", "3XL"], made_to_order: true },
    { id: 18, slug: "tee-navy-blue", name: "CLUTCH Tee", color: "Navy Blue", category: "tee", price_cents: 3500, sizes: ["S", "M", "L", "XL", "2XL", "3XL"], made_to_order: true }
  ],
  customers: [
    { name: "Ben", relation: "Uncle", size: "M", note: "In person", contact: "" },
    { name: "Charlie Warr", relation: "Cousin", size: "XL", note: "", contact: "" },
    { name: "Sebastian", relation: "Owner", size: "S", note: "Pink + Baby Blue Boxy Hoodies", contact: "" }
  ],
  discount_codes: [{ code: "CLUTCH10", percent_off: 10, active: true }],
  money_totals_cents: { income: 0, spent: 0 },
  store_facts: {
    email: "clutchbuiltdifferent@gmail.com",
    instagram: "@clutchny1",
    tiktok: "@clutchnewyork6",
    snapchat: "@clutchny1",
    greenlight_pay_link: "https://gl.me/u/qqMvQlZ6mTpb",
    checkout: "Greenlight only, via DM @clutchny1. No Cash App, no cash, no Stripe.",
    gift_card_amount_cents: 2500,
    drive_mockups_folder: "https://drive.google.com/drive/folders/1FHlRetusMNvCidZ5tZ2M74VxrKzTY_lf"
  }
};

/* Mockups gallery — 23 items. 21 load from the public site's product
 * photos (same images); ut0371-white.jpg and the internal-only
 * ut0371-listing.jpg (supplier pricing, never public) are embedded as
 * data URIs in mockups-embedded.js because the mockups/ folder itself
 * was never deployed to this repo. */
const MOCKUPS = [
  { file: "shorts-front.jpg", src: "https://clutchbuiltdifferent.com/products/front.jpg", garment: "Shorts", label: "UES Mesh Shorts — Front", product: "Drop 001 shorts", color: "Cream / Tan" },
  { file: "shorts-back.jpg", src: "https://clutchbuiltdifferent.com/products/back.jpg", garment: "Shorts", label: "UES Mesh Shorts — Back", product: "Drop 001 shorts", color: "Cream / Tan" },
  { file: "shorts-pocket.jpg", src: "https://clutchbuiltdifferent.com/products/pocket.jpg", garment: "Shorts", label: "UES Mesh Shorts — Pocket", product: "Drop 001 shorts", color: "Cream / Tan" },
  { file: "logo.png", src: "https://clutchbuiltdifferent.com/logo.png", garment: "Logo", label: "CLUTCH logo", product: "Brand", color: "—" },
  { file: "ut0371-baby-blue.jpg", src: "https://clutchbuiltdifferent.com/products/hoodie-baby-blue.jpg", garment: "Hoodie", label: "CLUTCH Boxy Hoodie — Baby Blue", product: "Boxy Hoodie", color: "Baby Blue" },
  { file: "ut0371-pink.jpg", src: "https://clutchbuiltdifferent.com/products/hoodie-pink.jpg", garment: "Hoodie", label: "CLUTCH Boxy Hoodie — Pink", product: "Boxy Hoodie", color: "Pink" },
  { file: "ut0371-heather-gray.jpg", src: "https://clutchbuiltdifferent.com/products/hoodie-heather-gray.jpg", garment: "Hoodie", label: "CLUTCH Boxy Hoodie — Heather Gray", product: "Boxy Hoodie", color: "Heather Gray" },
  { file: "ut0371-brick-red.jpg", src: "https://clutchbuiltdifferent.com/products/hoodie-brick-red.jpg", garment: "Hoodie", label: "CLUTCH Boxy Hoodie — Brick Red", product: "Boxy Hoodie", color: "Brick Red" },
  { file: "ut0371-black.jpg", src: "https://clutchbuiltdifferent.com/products/hoodie-black.jpg", garment: "Hoodie", label: "CLUTCH Boxy Hoodie — Black", product: "Boxy Hoodie", color: "Black" },
  { file: "ut0371-white.jpg", garment: "Hoodie", label: "CLUTCH Boxy Hoodie — White", product: "Boxy Hoodie", color: "White" },
  { file: "ut0371-listing.jpg", garment: "Hoodie", label: "Boxy Hoodie — supplier listing sheet", product: "Boxy Hoodie", color: "—", internal: true },
  { file: "rq0023-flower-gray.jpg", src: "https://clutchbuiltdifferent.com/products/zipup-flower-gray.jpg", garment: "Zip-up", label: "CLUTCH Zip-Up Hoodie — Flower Gray", product: "Zip-Up Hoodie", color: "Flower Gray" },
  { file: "rq0023-navy-blue.jpg", src: "https://clutchbuiltdifferent.com/products/zipup-navy-blue.jpg", garment: "Zip-up", label: "CLUTCH Zip-Up Hoodie — Navy Blue", product: "Zip-Up Hoodie", color: "Navy Blue" },
  { file: "rq0023-apricot.jpg", src: "https://clutchbuiltdifferent.com/products/zipup-apricot.jpg", garment: "Zip-up", label: "CLUTCH Zip-Up Hoodie — Apricot", product: "Zip-Up Hoodie", color: "Apricot" },
  { file: "rq0023-light-purple.jpg", src: "https://clutchbuiltdifferent.com/products/zipup-light-purple.jpg", garment: "Zip-up", label: "CLUTCH Zip-Up Hoodie — Light Purple", product: "Zip-Up Hoodie", color: "Light Purple" },
  { file: "rq0023-haze-blue.jpg", src: "https://clutchbuiltdifferent.com/products/zipup-haze-blue.jpg", garment: "Zip-up", label: "CLUTCH Zip-Up Hoodie — Haze Blue", product: "Zip-Up Hoodie", color: "Haze Blue" },
  { file: "rt0063-black.jpg", src: "https://clutchbuiltdifferent.com/products/tee-black.jpg", garment: "Tee", label: "CLUTCH Tee — Black", product: "Tee", color: "Black" },
  { file: "rt0063-pink.jpg", src: "https://clutchbuiltdifferent.com/products/tee-pink.jpg", garment: "Tee", label: "CLUTCH Tee — Pink", product: "Tee", color: "Pink" },
  { file: "rt0063-blue.jpg", src: "https://clutchbuiltdifferent.com/products/tee-blue.jpg", garment: "Tee", label: "CLUTCH Tee — Blue", product: "Tee", color: "Blue" },
  { file: "rt0063-dark-gray.jpg", src: "https://clutchbuiltdifferent.com/products/tee-dark-gray.jpg", garment: "Tee", label: "CLUTCH Tee — Dark Gray", product: "Tee", color: "Dark Gray" },
  { file: "rt0063-wine-red.jpg", src: "https://clutchbuiltdifferent.com/products/tee-wine-red.jpg", garment: "Tee", label: "CLUTCH Tee — Wine Red", product: "Tee", color: "Wine Red" },
  { file: "rt0063-coffee.jpg", src: "https://clutchbuiltdifferent.com/products/tee-coffee.jpg", garment: "Tee", label: "CLUTCH Tee — Coffee", product: "Tee", color: "Coffee" },
  { file: "rt0063-navy-blue.jpg", src: "https://clutchbuiltdifferent.com/products/tee-navy-blue.jpg", garment: "Tee", label: "CLUTCH Tee — Navy Blue", product: "Tee", color: "Navy Blue" }
];

/* ---- Local state (until Supabase is connected) ---- */
const LS = {
  get(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem("clutch-admin:" + key)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  },
  set(key, value) { try { localStorage.setItem("clutch-admin:" + key, JSON.stringify(value)); } catch (e) {} }
};

let products = CLUTCH_EXPORT.products.map(p => ({ ...p, stock: p.stock ? { ...p.stock } : null }));
let localOrders = LS.get("orders", []);
let localMoney = LS.get("money", []);
let localCustomers = LS.get("customers", null) || CLUTCH_EXPORT.customers.map(c => ({ ...c }));
let localCodes = LS.get("codes", null) || CLUTCH_EXPORT.discount_codes.map(c => ({ ...c }));
let stockOverrides = LS.get("stock", {}); // { productId: { size: qty } } — shorts tick down locally
const DROP002_CANDIDATES = CLUTCH_EXPORT.store_facts.drop002_votes || ["The 6 Train", "The Anthora Cup", "The Locals"];
const DROP002_DEFAULT_TASKS = [
  "Pick the winning concept",
  "Lock product, colorway, and size range",
  "Source or create a mockup",
  "Confirm price, quantity, and supplier",
  "Set an announcement date"
];
let drop002 = LS.get("drop002", { status: "Concept selection", selectedConcept: "", notes: "", tasks: {} });
for (const pid of Object.keys(stockOverrides)) {
  const p = products.find(x => String(x.id) === pid);
  if (p && p.stock) p.stock = { ...p.stock, ...stockOverrides[pid] };
}

const $ = sel => document.querySelector(sel);
const money = cents => "$" + (cents / 100).toFixed(2);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---- Supabase live read (only when config.js is filled in) ---- */
const SB = (window.CLUTCH_SUPABASE || {});
const sbConfigured = Boolean(SB.url && SB.anonKey);
async function tryLiveRead() {
  if (!sbConfigured) return false;
  try {
    const res = await fetch(SB.url.replace(/\/$/, "") + "/rest/v1/products?select=*&active=eq.true&order=sort", {
      headers: { apikey: SB.anonKey, Authorization: "Bearer " + SB.anonKey }
    });
    if (!res.ok) return false;
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length) {
      products = rows.map(r => ({
        id: r.id, slug: r.slug, name: r.name, color: r.color || "",
        category: r.category || "", price_cents: r.price_cents,
        shipping_cents: r.shipping_cents || 0,
        sizes: Array.isArray(r.sizes) ? r.sizes.map(s => typeof s === "string" ? s : s.size) : [],
        stock: Array.isArray(r.sizes) ? Object.fromEntries(r.sizes.filter(s => s && s.stock != null).map(s => [s.size, s.stock])) : null,
        made_to_order: !!r.made_to_order
      }));
      return true;
    }
    return false;
  } catch (e) { return false; }
}

/* ---- Rendering ---- */
function shortsTotal() {
  const shorts = products.find(p => p.slug === "ues-mesh-shorts");
  if (!shorts || !shorts.stock) return 0;
  return Object.values(shorts.stock).reduce((a, b) => a + b, 0);
}
function moneyTotals() {
  let income = CLUTCH_EXPORT.money_totals_cents.income;
  let spent = CLUTCH_EXPORT.money_totals_cents.spent;
  for (const m of localMoney) {
    if (m.kind === "income") income += m.amount_cents; else spent += m.amount_cents;
  }
  return { income, spent };
}
function lowStock() {
  const out = [];
  for (const p of products) {
    if (!p.stock) continue;
    for (const [size, qty] of Object.entries(p.stock)) {
      if (qty <= 2) out.push({ product: p.name, size, qty });
    }
  }
  return out;
}

function renderDropPlan() {
  const status = drop002.status || "Concept selection";
  $("#stat-drop-stage").textContent = status;
  $("#drop002-status-badge").textContent = status;
  $("#drop002-status").value = status;
  $("#drop002-notes").value = drop002.notes || "";
  $("#drop002-candidates").innerHTML = DROP002_CANDIDATES.map(candidate => {
    const selected = drop002.selectedConcept === candidate;
    return `<label class="candidate ${selected ? "selected" : ""}"><input type="radio" name="drop002-concept" value="${esc(candidate)}" ${selected ? "checked" : ""}>` +
      `<span><b>${esc(candidate)}</b><small>Saved concept vote</small></span></label>`;
  }).join("");
  $("#drop002-tasks").innerHTML = DROP002_DEFAULT_TASKS.map((task, i) =>
    `<label class="task"><input type="checkbox" data-drop-task="${i}" ${drop002.tasks && drop002.tasks[i] ? "checked" : ""}><span>${esc(task)}</span></label>`).join("");
  document.querySelectorAll("[name=drop002-concept]").forEach(input => input.addEventListener("change", () => {
    drop002.selectedConcept = input.value;
    LS.set("drop002", drop002);
    renderDropPlan();
  }));
  document.querySelectorAll("[data-drop-task]").forEach(input => input.addEventListener("change", () => {
    drop002.tasks = { ...(drop002.tasks || {}), [input.getAttribute("data-drop-task")]: input.checked };
    LS.set("drop002", drop002);
  }));
}

function renderDashboard() {
  const t = moneyTotals();
  const low = lowStock();
  $("#stat-products").textContent = products.length;
  $("#stat-orders").textContent = localOrders.length;
  $("#stat-income").textContent = money(t.income);
  $("#stat-spent").textContent = money(t.spent);
  $("#stat-shorts").textContent = shortsTotal();
  $("#stat-customers").textContent = localCustomers.length;
  const lowEl = $("#low-stock");
  lowEl.innerHTML = low.length
    ? low.map(l => `<div class="order"><span class="badge low">LOW — ${l.qty} left</span><br>${esc(l.product)} — size ${esc(l.size)}</div>`).join("")
    : `<div class="empty">No low-stock alerts. Stock alert fires at 2 left per size. Shorts are at S 10 / M 10 / L 5 / XL 5.</div>`;
  $("#dash-orders").innerHTML = localOrders.length
    ? localOrders.map(orderRow).join("")
    : `<div class="empty">No orders yet — 0 orders in the export. Use the Add an order button above (or the Orders tab) when a real order comes in via DM.</div>`;
}

function orderRow(o) {
  return `<div class="order"><b>${esc(o.number)}</b> — ${esc(o.customer)} · ${esc(o.product)} (${esc(o.size)}) × ${o.qty}<br>` +
    `${money(o.total_cents)} · ${esc(o.payment)} · ${esc(o.delivery)} · <span class="badge">${esc(o.status)}</span><br>` +
    `<span class="note">${esc(o.created_at || "")}</span> ` +
    (o.status !== "Done" ? `<button class="ghost" data-advance="${esc(o.number)}">Move to ${nextStatus(o.status)}</button>` : "") +
    `</div>`;
}
function nextStatus(s) {
  return { "Unpaid": "To Pack", "To Pack": "Shipped", "Shipped": "Done" }[s] || "Done";
}

function renderQueue() {
  const cols = ["Unpaid", "To Pack", "Shipped", "Done"];
  $("#order-queue").innerHTML = cols.map(c => {
    const items = localOrders.filter(o => o.status === c);
    return `<div class="col"><h4>${c} (${items.length})</h4>` +
      (items.length ? items.map(orderRow).join("") : `<p class="note">None yet.</p>`) + `</div>`;
  }).join("");
  document.querySelectorAll("[data-advance]").forEach(btn => {
    btn.addEventListener("click", () => {
      const o = localOrders.find(x => x.number === btn.getAttribute("data-advance"));
      if (o) { o.status = nextStatus(o.status); LS.set("orders", localOrders); renderAll(); }
    });
  });
}

function renderStock() {
  const shorts = products.find(p => p.slug === "ues-mesh-shorts");
  let html = "";
  if (shorts && shorts.stock) {
    html += `<h3>Drop 001 — UES Mesh Shorts ($25 + $10 ship / free NYC pickup)</h3><table><tr><th>Size</th><th>In stock</th><th>Status</th></tr>` +
      Object.entries(shorts.stock).map(([size, qty]) =>
        `<tr><td>${esc(size)}</td><td>${qty}</td><td>${qty <= 2 ? `<span class="badge low">LOW — ${qty} left</span>` : `<span class="badge good">OK</span>`}</td></tr>`).join("") +
      `</table><p class="note">Total shorts in stock: ${shortsTotal()} of 30. Stock ticks down here when an order is added; made-to-order hoodies / zip-ups / tees have no stock count.</p>`;
  }
  html += `<h3>All products (${products.length})</h3><table><tr><th>Product</th><th>Color</th><th>Price</th><th>Sizes</th><th>Type</th></tr>` +
    products.map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.color)}</td><td>${money(p.price_cents)}</td><td>${esc(p.sizes.join(", "))}</td><td>${p.made_to_order ? "Made to order" : "Drop 001 — stocked"}</td></tr>`).join("") + `</table>`;
  $("#stock-table").innerHTML = html;
}

function renderMoney() {
  const t = moneyTotals();
  $("#money-income").textContent = money(t.income);
  $("#money-spent").textContent = money(t.spent);
  $("#money-net").textContent = money(t.income - t.spent);
  $("#money-rows").innerHTML = localMoney.length
    ? `<table><tr><th>Date</th><th>Kind</th><th>Label</th><th>Method</th><th>Amount</th></tr>` +
      localMoney.map(m => `<tr><td>${esc(m.date)}</td><td>${esc(m.kind)}</td><td>${esc(m.label)}</td><td>${esc(m.method || "")}</td><td>${money(m.amount_cents)}</td></tr>`).join("") + `</table>`
    : `<div class="empty">No money entries yet — income $0, spent $0 in the export. Add income (a sale) or spending (e.g. supplier cost) below. Money is tracked as income vs spent, not just what CLUTCH made.</div>`;
}

function renderCustomers() {
  $("#customer-list").innerHTML = localCustomers.map(c =>
    `<div class="card"><b>${esc(c.name)}</b><br><span class="note">${esc(c.relation || "")}${c.size ? " · size " + esc(c.size) : ""}</span><br>${esc(c.note || "")}<br><span class="note">Contact: ${esc(c.contact || "— not recorded")}</span></div>`).join("");
}

function renderCodes() {
  $("#code-list").innerHTML = localCodes.map((c, i) =>
    `<div class="card"><b>${esc(c.code)}</b> — ${c.percent_off}% off<br>` +
    `<span class="badge ${c.active ? "good" : "off"}">${c.active ? "Active" : "Off"}</span> ` +
    `<button class="ghost" data-toggle-code="${i}">${c.active ? "Turn off" : "Turn on"}</button></div>`).join("") +
    `<p class="note">Discount codes are taken off by hand in the DM — they do not auto-apply at checkout yet.</p>`;
  document.querySelectorAll("[data-toggle-code]").forEach(btn => {
    btn.addEventListener("click", () => {
      const c = localCodes[+btn.getAttribute("data-toggle-code")];
      c.active = !c.active; LS.set("codes", localCodes); renderAll();
    });
  });
}

function renderFullTimeJob() {
  const groups = [["hoodie", "CLUTCH Boxy Hoodies — $70"], ["zipup", "CLUTCH Zip-Up Hoodies — $75"], ["tee", "CLUTCH Tees — $35"]];
  let html = `<p>17 made-to-order listings + Drop 001 shorts. Orders in the queue: ${localOrders.length}.</p>`;
  for (const [cat, title] of groups) {
    const items = products.filter(p => p.category === cat);
    html += `<h3>${title} (${items.length})</h3><table><tr><th>Product</th><th>Color</th><th>Price</th><th>Sizes</th></tr>` +
      items.map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.color)}</td><td>${money(p.price_cents)}</td><td>${esc(p.sizes.join(", "))}</td></tr>`).join("") + `</table>`;
  }
  const shorts = products.find(p => p.slug === "ues-mesh-shorts");
  if (shorts) html += `<h3>Drop 001 — UES Mesh Shorts ($25)</h3><p>${shortsTotal()} of 30 in stock. Free NYC pickup, $10 shipping.</p>`;
  $("#ftj").innerHTML = html;
}

let mockupFilter = "All";
function renderMockups() {
  const garments = ["All", "Shorts", "Hoodie", "Zip-up", "Tee", "Logo"];
  $("#mockup-filters").innerHTML = garments.map(g =>
    `<button class="${g === mockupFilter ? "active" : ""}" data-filter="${g}">${g}</button>`).join("");
  document.querySelectorAll("[data-filter]").forEach(b =>
    b.addEventListener("click", () => { mockupFilter = b.getAttribute("data-filter"); renderMockups(); }));
  const items = MOCKUPS.filter(m => mockupFilter === "All" || m.garment === mockupFilter);
  $("#mockup-count").textContent = `${items.length} of ${MOCKUPS.length} mockups shown`;
  $("#mockup-gallery").innerHTML = items.map(m =>
    `<figure><img src="${esc(m.src || (window.CLUTCH_MOCKUP_EMBEDDED || {})[m.file] || ("mockups/" + m.file))}" alt="${esc(m.label)}" loading="lazy">` +
    `<figcaption>${esc(m.label)}${m.internal ? ` <span class="internal">· Internal only — do not publish</span>` : ""}</figcaption></figure>`).join("");
}

function renderAll() {
  renderDashboard(); renderQueue(); renderStock(); renderMoney();
  renderCustomers(); renderCodes(); renderFullTimeJob(); renderMockups(); renderDropPlan();
}

/* ---- Forms ---- */
function fillOrderForm() {
  const sel = $("#order-product");
  sel.innerHTML = products.map(p =>
    `<option value="${p.id}">${esc(p.name)} — ${esc(p.color)} — ${money(p.price_cents)}</option>`).join("");
  const cust = $("#order-customer");
  cust.innerHTML = localCustomers.map(c => `<option>${esc(c.name)}</option>`).join("") + `<option value="__other">Someone else…</option>`;
  syncOrderSizePrice();
}
function syncOrderSizePrice() {
  const p = products.find(x => String(x.id) === $("#order-product").value) || products[0];
  const sizeSel = $("#order-size");
  const sizes = p.sizes || [];
  sizeSel.innerHTML = sizes.map(s => {
    const qty = p.stock ? p.stock[s] : null;
    const out = qty != null && qty <= 0;
    return `<option value="${esc(s)}" ${out ? "disabled" : ""}>${esc(s)}${qty != null ? ` (${qty} left)` : ""}${out ? " — sold out" : ""}</option>`;
  }).join("");
  $("#order-price").value = (p.price_cents / 100).toFixed(2);
  const ship = p.slug === "ues-mesh-shorts" ? 10 : 0;
  $("#order-shipping-note").textContent = p.slug === "ues-mesh-shorts"
    ? "Shorts: $10 shipping, or free NYC pickup (pick delivery below)."
    : "Made to order: DM @clutchny1 for the shipping total before paying.";
}

async function submitOrder(e) {
  e.preventDefault();
  const p = products.find(x => String(x.id) === $("#order-product").value);
  const customer = $("#order-customer").value === "__other" ? $("#order-customer-other").value.trim() : $("#order-customer").value;
  const size = $("#order-size").value;
  const qty = Math.max(1, parseInt($("#order-qty").value, 10) || 1);
  const price = Math.round(parseFloat($("#order-price").value || "0") * 100);
  const delivery = $("#order-delivery").value;
  const shipCents = (p.slug === "ues-mesh-shorts" && delivery === "Ship") ? 1000 : 0;
  const total = price * qty + shipCents;
  const order = {
    number: "CLT-" + (1001 + localOrders.length),
    customer, product: p.name + " — " + p.color, size, qty,
    total_cents: total, payment: "Greenlight",
    delivery, status: "Unpaid",
    instagram: $("#order-instagram").value.trim(),
    note: $("#order-note").value.trim(),
    created_at: new Date().toISOString().slice(0, 16).replace("T", " ")
  };
  localOrders.push(order);
  LS.set("orders", localOrders);
  // Stock ticks down locally (shorts only — POD is made to order).
  if (p.stock && p.stock[size] != null) {
    p.stock[size] = Math.max(0, p.stock[size] - qty);
    stockOverrides[p.id] = { ...(stockOverrides[p.id] || {}), [size]: p.stock[size] };
    LS.set("stock", stockOverrides);
  }
  // Email a copy via FormSubmit (same route as the public order form).
  let emailed = false;
  try {
    const res = await fetch("https://formsubmit.co/ajax/clutchbuiltdifferent@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        _subject: `CLUTCH admin order ${order.number} — ${customer}`,
        name: customer, product: order.product, size, quantity: qty,
        total: money(total), payment: "Greenlight", delivery,
        instagram: order.instagram, note: order.note
      })
    });
    emailed = res.ok;
  } catch (err) { emailed = false; }
  $("#order-result").innerHTML = `<div class="card ok"><b>Order ${esc(order.number)} saved locally.</b><br>` +
    `${esc(customer)} — ${esc(order.product)} (${esc(size)}) × ${qty} — ${money(total)} — Greenlight — ${esc(delivery)}.<br>` +
    `<span class="note">${emailed ? "A copy was emailed to clutchbuiltdifferent@gmail.com." : "Email copy could not be sent right now (offline?) — the order is still saved in this browser. Re-send from the Orders tab later if needed."} ` +
    `Until Supabase is connected, orders live in this browser only — they are NOT in the shared store yet.</span></div>`;
  e.target.reset();
  fillOrderForm();
  renderAll();
}

function submitMoney(e) {
  e.preventDefault();
  const amount = Math.round(parseFloat($("#money-amount").value || "0") * 100);
  if (!amount || amount <= 0) return;
  localMoney.push({
    kind: $("#money-kind").value, label: $("#money-label").value.trim(),
    amount_cents: amount, method: $("#money-method").value.trim(),
    date: new Date().toISOString().slice(0, 10)
  });
  LS.set("money", localMoney);
  e.target.reset();
  renderAll();
}

function submitCustomer(e) {
  e.preventDefault();
  localCustomers.push({
    name: $("#cust-name").value.trim(), relation: $("#cust-relation").value.trim(),
    size: $("#cust-size").value.trim(), note: $("#cust-note").value.trim(), contact: ""
  });
  LS.set("customers", localCustomers);
  e.target.reset();
  renderAll();
}

function submitCode(e) {
  e.preventDefault();
  localCodes.push({
    code: $("#code-value").value.trim().toUpperCase(),
    percent_off: Math.max(0, Math.min(100, parseInt($("#code-percent").value, 10) || 0)),
    active: true
  });
  LS.set("codes", localCodes);
  e.target.reset();
  renderAll();
}

function exportMoneyCSV() {
  const t = moneyTotals();
  const rows = [["date", "kind", "label", "method", "amount_cents", "amount_usd"]];
  for (const m of localMoney) rows.push([m.date, m.kind, m.label, m.method || "", m.amount_cents, (m.amount_cents / 100).toFixed(2)]);
  rows.push(["", "TOTAL INCOME", "", "", t.income, (t.income / 100).toFixed(2)]);
  rows.push(["", "TOTAL SPENT", "", "", t.spent, (t.spent / 100).toFixed(2)]);
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "clutch-money.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}

function exportAdminSnapshot() {
  const snapshot = {
    exported_at: new Date().toISOString(),
    drop002,
    orders: localOrders,
    money: localMoney,
    customers: localCustomers,
    discount_codes: localCodes,
    stock_overrides: stockOverrides
  };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" }));
  a.download = "clutch-admin-snapshot.json";
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ---- Tabs + boot ---- */
function initTabs() {
  const activate = tab => {
    document.querySelectorAll("nav.tabs button").forEach(b => b.classList.toggle("active", b.getAttribute("data-tab") === tab));
    document.querySelectorAll("section.tab").forEach(s => s.classList.toggle("active", s.id === "tab-" + tab));
  };
  document.querySelectorAll("nav.tabs button").forEach(btn => {
    btn.addEventListener("click", () => {
      activate(btn.getAttribute("data-tab"));
    });
  });
  document.querySelectorAll("[data-go-tab]").forEach(btn => btn.addEventListener("click", () => activate(btn.getAttribute("data-go-tab"))));
}

document.addEventListener("DOMContentLoaded", async () => {
  const modeEl = $("#mode-badge");
  const live = await tryLiveRead();
  modeEl.textContent = live ? "Live — Supabase connected" : (sbConfigured ? "Supabase set — live read failed, showing export" : "Local mode — Supabase not connected yet");
  modeEl.classList.toggle("live", live);
  $("#export-date").textContent = new Date(CLUTCH_EXPORT.exported_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  initTabs();
  fillOrderForm();
  $("#order-product").addEventListener("change", syncOrderSizePrice);
  $("#order-customer").addEventListener("change", () => {
    $("#order-customer-other").style.display = $("#order-customer").value === "__other" ? "block" : "none";
  });
  $("#order-form").addEventListener("submit", submitOrder);
  $("#money-form").addEventListener("submit", submitMoney);
  $("#customer-form").addEventListener("submit", submitCustomer);
  $("#code-form").addEventListener("submit", submitCode);
  $("#export-csv").addEventListener("click", exportMoneyCSV);
  $("#save-drop002").addEventListener("click", () => {
    drop002.status = $("#drop002-status").value;
    drop002.notes = $("#drop002-notes").value.trim();
    LS.set("drop002", drop002);
    $("#drop002-save-state").textContent = "Saved just now";
    renderDropPlan();
  });
  $("#export-snapshot").addEventListener("click", exportAdminSnapshot);
  renderAll();
});
