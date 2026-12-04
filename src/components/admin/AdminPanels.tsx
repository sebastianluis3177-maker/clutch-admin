import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { money, type Product } from "@/lib/shop";
import { siteContentQuery } from "@/lib/site-content";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

/** Shared admin types — the orders table has no quantity column: one row is
 *  one product + one size, created by the place_order RPC (which also ticks
 *  stock down by 1 and totals price + shipping). */
export type AdminOrder = {
  id: string;
  order_number: number;
  created_at: string;
  status: string;
  customer_name: string;
  instagram: string;
  email: string;
  product_name: string;
  size: string;
  delivery: string;
  address: string;
  pay_method: string;
  total_cents: number;
  tracking: string;
  note: string;
  staff_notes: string;
};

/** Queue stages Sebastian uses, mapped onto the DB statuses. */
export const queueStages = [
  { key: "pending", label: "Unpaid" },
  { key: "paid", label: "To Pack" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Done" },
] as const;
export const queueLabel = (status: string) =>
  queueStages.find((s) => s.key === status)?.label ?? status;
export const nextStage = (status: string) => {
  const i = queueStages.findIndex((s) => s.key === status);
  return i >= 0 && i < queueStages.length - 1 ? queueStages[i + 1] : null;
};

/* ---------------- 1 + 2. Order alerts + queue board ---------------- */

export function OrderAlerts({ orders }: { orders: AdminOrder[] }) {
  const unpaid = orders.filter((o) => o.status === "pending");
  const fresh = orders.filter(
    (o) => Date.now() - new Date(o.created_at).getTime() < 24 * 60 * 60 * 1000,
  );
  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-4">
        <p className="font-bold">No orders yet</p>
        <p className="text-sm text-muted-foreground">
          Nothing is pre-logged here — Sebastian adds every order himself with
          the “Add order” form below. New orders from the site show up here
          too, with a loud alert.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {unpaid.length > 0 && (
        <div className="rounded-xl border border-accent/60 bg-accent/10 p-4">
          <p className="font-bold">
            🔔 {unpaid.length} unpaid order{unpaid.length > 1 ? "s" : ""} — waiting
            for Greenlight
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {unpaid.map((o) => (
              <li key={o.id}>
                <b>{o.customer_name}</b> — {o.product_name} · {o.size} ·{" "}
                {money(o.total_cents)} · {o.pay_method} ·{" "}
                {new Date(o.created_at).toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      )}
      {fresh.length > 0 && (
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="font-bold">New in the last 24 hours ({fresh.length})</p>
          <ul className="mt-2 space-y-1 text-sm">
            {fresh.map((o) => (
              <li key={o.id}>
                <b>{o.customer_name}</b> — {o.product_name} · {o.size} ·{" "}
                {money(o.total_cents)} · {queueLabel(o.status)} ·{" "}
                {new Date(o.created_at).toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function QueueBoard({ orders }: { orders: AdminOrder[] }) {
  const qc = useQueryClient();
  const move = async (o: AdminOrder, to: string) => {
    const { error } = await supabase.from("orders").update({ status: to }).eq("id", o.id);
    if (error) { toast.error("Couldn't move order."); return; }
    await qc.invalidateQueries({ queryKey: ["orders"] });
  };
  return (
    <div>
      <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
        Orders queue — Unpaid → To Pack → Shipped → Done
      </p>
      <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {queueStages.map((stage) => {
          const list = orders.filter((o) => o.status === stage.key);
          return (
            <div key={stage.key} className="rounded-xl border border-border bg-card p-3">
              <p className="flex items-center justify-between font-bold">
                {stage.label}
                <span className="rounded-full bg-secondary px-2 py-0.5 text-xs">{list.length}</span>
              </p>
              {list.length === 0 ? (
                <p className="mt-2 text-xs text-muted-foreground">Nothing here.</p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {list.map((o) => {
                    const next = nextStage(o.status);
                    return (
                      <li key={o.id} className="rounded-lg border border-border p-2 text-sm">
                        <p className="font-semibold">{o.customer_name}</p>
                        <p className="text-xs text-muted-foreground">
                          #{o.order_number} · {o.product_name} · {o.size} · {money(o.total_cents)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {o.pay_method} · {new Date(o.created_at).toLocaleDateString()}
                        </p>
                        {next && (
                          <Button size="sm" variant="outline" className="mt-2" onClick={() => move(o, next.key)}>
                            Move to {next.label} →
                          </Button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Add order (Sebastian adds orders himself) ---------------- */

export function AddOrderForm({ products }: { products: Product[] }) {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [instagram, setInstagram] = useState("");
  const [email, setEmail] = useState("");
  // Only active products can be ordered: place_order rejects hidden ones
  // with "Product not available". Hidden products must not appear here.
  const activeProducts = products.filter((p) => p.active);
  const [productId, setProductId] = useState(activeProducts[0]?.id ?? "");
  const [size, setSize] = useState("");
  const [delivery, setDelivery] = useState<"ship" | "pickup">("ship");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ number: number; total: number } | null>(null);

  // Products load async, so the first render has none — re-sync the
  // selection once they arrive instead of keeping the empty initial id.
  useEffect(() => {
    if (!activeProducts.some((p) => p.id === productId)) {
      setProductId(activeProducts[0]?.id ?? "");
      setSize("");
    }
  }, [products, productId]);

  const product = activeProducts.find((p) => p.id === productId) ?? activeProducts[0];
  const hiddenCount = products.length - activeProducts.length;
  const sizes = (product?.sizes ?? []).filter((s) => (Number(s.stock) || 0) > 0);
  const total =
    product == null
      ? 0
      : product.price_cents + (delivery === "ship" ? product.shipping_cents : 0);

  const submit = async () => {
    if (!product || !size) { toast.error("Pick a product and a size."); return; }
    if (!name.trim() || (!instagram.trim() && !email.trim())) {
      toast.error("Add the customer's name and their Instagram or email.");
      return;
    }
    if (delivery === "ship" && !address.trim()) { toast.error("Add a shipping address."); return; }
    setBusy(true);
    const { data, error } = await supabase.rpc("place_order", {
      _product_id: product.id, _size: size, _name: name.trim(),
      _instagram: instagram.trim(), _email: email.trim(),
      _delivery: delivery, _address: address.trim(),
      _pay_method: "Greenlight", _note: note.trim(),
    });
    setBusy(false);
    if (error) {
      toast.error(
        error.message === "Product not available"
          ? "That product is hidden \u2014 turn on \u201cShow on site\u201d in Dashboard \u2192 Products, save, then try again."
          : error.message,
      );
      return;
    }
    const row = (data as { order_number: number; total_cents: number }[] | null)?.[0];
    setDone({ number: row?.order_number ?? 0, total: row?.total_cents ?? total });
    await qc.invalidateQueries({ queryKey: ["orders"] });
    await qc.invalidateQueries({ queryKey: ["products"] });
    setName(""); setInstagram(""); setEmail(""); setSize(""); setAddress(""); setNote("");
  };

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="font-bold">Add order</p>
      <p className="text-sm text-muted-foreground">
        Log an order yourself — it ticks stock down by 1 and totals price +
        shipping. Payment is Greenlight only.
      </p>
      {done && (
        <p className="mt-2 rounded-lg bg-secondary p-2 text-sm font-semibold">
          Order #{done.number} added — {money(done.total)} via Greenlight.
        </p>
      )}
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="space-y-1"><label className="text-xs font-semibold text-muted-foreground">Customer name</label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ben" /></div>
        <div className="space-y-1"><label className="text-xs font-semibold text-muted-foreground">Instagram</label><Input value={instagram} onChange={(e) => setInstagram(e.target.value)} placeholder="@clutchny1 DM name" /></div>
        <div className="space-y-1"><label className="text-xs font-semibold text-muted-foreground">Email (if no IG)</label><Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@email.com" /></div>
        <div className="space-y-1"><label className="text-xs font-semibold text-muted-foreground">Product</label>
          <select aria-label="Product" value={product?.id ?? ""} onChange={(e) => { setProductId(e.target.value); setSize(""); }} className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm">
            {activeProducts.map((p) => <option key={p.id} value={p.id}>{p.name} — {p.price_cents ? money(p.price_cents) : "Price TBD"}</option>)}
          </select>
          {hiddenCount > 0 && <p className="text-xs text-muted-foreground">{hiddenCount} hidden product{hiddenCount > 1 ? "s" : ""} not listed — turn on “Show on site” in Products to order {hiddenCount > 1 ? "them" : "it"}.</p>}
        </div>
        <div className="space-y-1"><label className="text-xs font-semibold text-muted-foreground">Size</label>
          <select aria-label="Size" value={size} onChange={(e) => setSize(e.target.value)} className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm">
            <option value="">Pick a size</option>
            {sizes.map((s) => <option key={s.size} value={s.size}>{s.size} ({s.stock} left)</option>)}
          </select>
          {product && sizes.length === 0 && <p className="text-xs text-muted-foreground">No sizes in stock for this product — add stock in Products.</p>}
        </div>
        <div className="space-y-1"><label className="text-xs font-semibold text-muted-foreground">Delivery</label>
          <select aria-label="Delivery" value={delivery} onChange={(e) => setDelivery(e.target.value as "ship" | "pickup")} className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm">
            <option value="ship">Ship (+ shipping)</option>
            <option value="pickup">Free NYC pickup</option>
          </select>
        </div>
        {delivery === "ship" && <div className="space-y-1 md:col-span-2"><label className="text-xs font-semibold text-muted-foreground">Shipping address</label><Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, city, ZIP" /></div>}
        <div className="space-y-1 md:col-span-2"><label className="text-xs font-semibold text-muted-foreground">Note (optional)</label><Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Anything to remember about this order" /></div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <Button disabled={busy || !product} onClick={submit}>{busy ? "Adding…" : "Add order"}</Button>
        <span className="text-sm font-bold">Total: {money(total)} via Greenlight</span>
      </div>
    </div>
  );
}

/* ---------------- 3. Stock alerts ---------------- */

export function StockAlerts({ products }: { products: Product[] }) {
  const low: { name: string; size: string; stock: number }[] = [];
  for (const p of products) {
    for (const s of p.sizes ?? []) {
      if ((Number(s.stock) || 0) <= 2) low.push({ name: p.name, size: s.size, stock: Number(s.stock) || 0 });
    }
  }
  if (low.length === 0) {
    return <p className="text-sm text-muted-foreground">Stock check: no size is at 2 or below right now.</p>;
  }
  return (
    <div className="rounded-xl border border-destructive/60 bg-destructive/10 p-4">
      <p className="font-bold">⚠ Low stock — {low.length} size{low.length > 1 ? "s" : ""} at 2 or below</p>
      <ul className="mt-2 space-y-1 text-sm">
        {low.map((l, i) => (
          <li key={i}><b>{l.name}</b> — size {l.size}: <b>{l.stock === 0 ? "sold out" : `${l.stock} left`}</b></li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">Drop 001 starts at 10 S / 10 M / 5 L / 5 XL. Logging an order ticks stock down by 1.</p>
    </div>
  );
}

/* ---------------- 4. Money tab ---------------- */

type Expense = { id: string; label: string; amount_cents: number; date: string };
const EXPENSE_KEY = "clutch-admin-expenses-v1";

function loadExpenses(): Expense[] {
  try {
    const raw = localStorage.getItem(EXPENSE_KEY);
    return raw ? (JSON.parse(raw) as Expense[]) : [];
  } catch { return []; }
}

export function MoneyTab({ orders }: { orders: AdminOrder[] }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  useEffect(() => { setExpenses(loadExpenses()); }, []);
  const saveExpenses = (next: Expense[]) => {
    setExpenses(next);
    localStorage.setItem(EXPENSE_KEY, JSON.stringify(next));
  };
  const addExpense = () => {
    const cents = Math.round(Number(amount) * 100);
    if (!label.trim() || !cents || cents <= 0) { toast.error("Add what it was for and an amount over $0."); return; }
    saveExpenses([{ id: crypto.randomUUID(), label: label.trim(), amount_cents: cents, date: new Date().toISOString().slice(0, 10) }, ...expenses]);
    setLabel(""); setAmount("");
  };

  const collected = orders.filter((o) => ["paid", "shipped", "delivered"].includes(o.status));
  const owed = orders.filter((o) => o.status === "pending");
  const income = collected.reduce((n, o) => n + o.total_cents, 0);
  const owedTotal = owed.reduce((n, o) => n + o.total_cents, 0);
  const spent = expenses.reduce((n, e) => n + e.amount_cents, 0);
  const byMethod = new Map<string, number>();
  const byProduct = new Map<string, number>();
  for (const o of collected) {
    byMethod.set(o.pay_method, (byMethod.get(o.pay_method) ?? 0) + o.total_cents);
    byProduct.set(o.product_name, (byProduct.get(o.product_name) ?? 0) + o.total_cents);
  }
  const exportCsv = () => {
    const rows = [
      ["type", "label", "amount_cents", "pay_method_or_kind", "date"],
      ...collected.map((o) => ["income", `${o.customer_name} — ${o.product_name} ${o.size}`, o.total_cents, o.pay_method, o.created_at.slice(0, 10)]),
      ...expenses.map((e) => ["expense", e.label, e.amount_cents, "spent", e.date]),
    ];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv" }));
    a.download = "clutch-money.csv"; a.click();
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "Money in (paid)", value: money(income) },
          { label: "Money owed (unpaid)", value: money(owedTotal) },
          { label: "Money spent", value: money(spent) },
          { label: "Net (in − spent)", value: money(income - spent) },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-1 font-display text-2xl font-black">{s.value}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        For taxes: this tracks income AND money spent, not just what CLUTCH made.
        Income comes from real orders. Expenses below are saved in this browser only —
        ask Lovable to add a money table so they sync for the whole team.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="font-bold">Income by payment method</p>
          {byMethod.size === 0 ? <p className="mt-2 text-sm text-muted-foreground">No paid orders yet. Payments are Greenlight only.</p> : (
            <ul className="mt-2 space-y-1 text-sm">{[...byMethod.entries()].map(([k, v]) => <li key={k} className="flex justify-between"><span>{k}</span><b>{money(v)}</b></li>)}</ul>
          )}
          <p className="mt-4 font-bold">Income by product</p>
          {byProduct.size === 0 ? <p className="mt-2 text-sm text-muted-foreground">No paid orders yet.</p> : (
            <ul className="mt-2 space-y-1 text-sm">{[...byProduct.entries()].map(([k, v]) => <li key={k} className="flex justify-between"><span>{k}</span><b>{money(v)}</b></li>)}</ul>
          )}
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="font-bold">Money spent (expenses)</p>
          <div className="mt-2 flex gap-2">
            <Input aria-label="What was it for" placeholder="e.g. Nana Wang — Drop 001 shorts" value={label} onChange={(e) => setLabel(e.target.value)} />
            <Input aria-label="Amount in dollars" placeholder="$" type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-24" />
            <Button size="sm" onClick={addExpense}>Add</Button>
          </div>
          {expenses.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">Nothing logged yet — add costs when the $ info comes in (supplier, shipping, Tapstitch).</p> : (
            <ul className="mt-2 space-y-1 text-sm">
              {expenses.map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-2">
                  <span>{e.label} <span className="text-muted-foreground">· {e.date}</span></span>
                  <span className="flex items-center gap-2"><b>{money(e.amount_cents)}</b><button className="text-xs text-destructive" onClick={() => saveExpenses(expenses.filter((x) => x.id !== e.id))}>Delete</button></span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <Button size="sm" variant="outline" onClick={exportCsv}>Export money CSV</Button>
    </div>
  );
}

/* ---------------- 5. Customers ---------------- */

const KNOWN_CUSTOMERS = [
  { name: "Ben", note: "Uncle — orders in person", size: "M", item: "Details to confirm" },
  { name: "Carlos “Charlie” Warr", note: "Cousin", size: "XL", item: "Details to confirm" },
  { name: "Sebastian Gallegos", note: "You — the owner", size: "S", item: "Pink + Baby Blue CLUTCH Boxy Hoodies" },
];

export function CustomersTab({ orders }: { orders: AdminOrder[] }) {
  const derived = new Map<string, { orders: number; spent: number; last: string; sizes: string[] }>();
  for (const o of orders) {
    const d = derived.get(o.customer_name) ?? { orders: 0, spent: 0, last: "", sizes: [] };
    d.orders += 1; d.spent += o.total_cents;
    if (!d.last || o.created_at > d.last) d.last = o.created_at;
    if (!d.sizes.includes(o.size)) d.sizes.push(o.size);
    derived.set(o.customer_name, d);
  }
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Your first three customers, from your notes — item / total / payment are
        still to confirm for Ben and Charlie. Customers also appear here
        automatically once their orders are logged.
      </p>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {KNOWN_CUSTOMERS.map((c) => {
          const d = [...derived.entries()].find(([n]) => n.toLowerCase().includes(c.name.split(" ")[0].toLowerCase()));
          return (
            <div key={c.name} className="rounded-xl border border-border bg-card p-4">
              <p className="font-bold">{c.name}</p>
              <p className="text-sm text-muted-foreground">{c.note}</p>
              <p className="mt-2 text-sm">Size {c.size} · {c.item}</p>
              {d ? <p className="mt-1 text-sm">Orders in admin: {d[1].orders} · spent {money(d[1].spent)} · last {new Date(d[1].last).toLocaleDateString()}</p>
                : <p className="mt-1 text-sm text-muted-foreground">No order logged in the admin yet.</p>}
            </div>
          );
        })}
        {[...derived.entries()]
          .filter(([n]) => !KNOWN_CUSTOMERS.some((c) => n.toLowerCase().includes(c.name.split(" ")[0].toLowerCase())))
          .map(([n, d]) => (
            <div key={n} className="rounded-xl border border-border bg-card p-4">
              <p className="font-bold">{n}</p>
              <p className="mt-2 text-sm">Orders: {d.orders} · spent {money(d.spent)} · sizes {d.sizes.join(", ")} · last {new Date(d.last).toLocaleDateString()}</p>
            </div>
          ))}
      </div>
    </div>
  );
}

/* ---------------- 6. Discount codes (stored in site_content) ---------------- */

export function DiscountCodesTab() {
  const qc = useQueryClient();
  const { data: content } = useQuery(siteContentQuery);
  const codes = content?.discountCodes ?? [];
  const [code, setCode] = useState("");
  const [percent, setPercent] = useState("10");
  const [busy, setBusy] = useState(false);

  const save = async (next: { code: string; percent: number; active: boolean }[]) => {
    if (!content) return;
    setBusy(true);
    const { error } = await supabase
      .from("site_content")
      .upsert({ id: "main", data: { ...content, discountCodes: next } as never, updated_at: new Date().toISOString() });
    setBusy(false);
    if (error) { toast.error("Couldn't save codes."); return; }
    await qc.invalidateQueries({ queryKey: siteContentQuery.queryKey });
    toast.success("Codes saved");
  };
  const add = () => {
    const c = code.trim().toUpperCase();
    const p = Number(percent);
    if (!c || !p || p <= 0 || p >= 100) { toast.error("Add a code and a % between 1 and 99."); return; }
    if (codes.some((x) => x.code === c)) { toast.error("That code already exists."); return; }
    void save([...codes, { code: c, percent: p, active: true }]);
    setCode(""); setPercent("10");
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Codes live here in the admin. Note: the site checkout does not apply a
        code automatically yet — when someone uses a code, take the % off their
        total by hand in the DM. (Auto-apply needs a Lovable change.)
      </p>
      <div className="flex flex-wrap gap-2">
        <Input aria-label="New code" placeholder="e.g. CLUTCH20" value={code} onChange={(e) => setCode(e.target.value)} className="w-40" />
        <Input aria-label="Percent off" placeholder="%" type="number" value={percent} onChange={(e) => setPercent(e.target.value)} className="w-20" />
        <Button size="sm" disabled={busy} onClick={add}>Add code</Button>
      </div>
      {codes.length === 0 ? <p className="py-6 text-center text-muted-foreground">No codes yet.</p> : (
        <div className="divide-y divide-border rounded-xl border border-border">
          {codes.map((c) => (
            <div key={c.code} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <span><b className="font-mono">{c.code}</b> · {c.percent}% off · {c.active ? "Active" : "Off"}</span>
              <span className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-sm">Active
                  <Switch checked={c.active} onCheckedChange={(v) => void save(codes.map((x) => x.code === c.code ? { ...x, active: v } : x))} />
                </label>
                <Button size="sm" variant="ghost" onClick={() => void save(codes.filter((x) => x.code !== c.code))}>Delete</Button>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- 7. Full Time Job (shared by the /full-time-job route) ---------------- */

export function FullTimeJobContent({ products, orders }: { products: Product[]; orders: AdminOrder[] }) {
  const group = (test: (n: string) => boolean) => products.filter((p) => test(p.name)).sort((a, b) => a.sort - b.sort);
  const shorts = group((n) => /shorts/i.test(n));
  const hoodies = group((n) => /hoodie/i.test(n) && !/zip/i.test(n));
  const zipups = group((n) => /zip/i.test(n));
  const tees = group((n) => /tee/i.test(n));
  const other = products.filter((p) => ![...shorts, ...hoodies, ...zipups, ...tees].includes(p));
  const sections: { title: string; items: Product[] }[] = [
    { title: "Drop 001 — Shorts", items: shorts },
    { title: "Hoodies", items: hoodies },
    { title: "Zip-ups", items: zipups },
    { title: "Tees", items: tees },
    { title: "Everything else", items: other },
  ].filter((s) => s.items.length > 0);
  const counts = queueStages.map((s) => ({ ...s, n: orders.filter((o) => o.status === s.key).length }));
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black">Full Time Job</h1>
        <p className="text-sm text-muted-foreground">
          Hoodies, tees, zip-ups and orders — all in one place. Prices come
          straight from the live products table; a $0 price means “Price TBD —
          set it in Products”.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {counts.map((c) => (
          <div key={c.key} className="rounded-xl border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">{c.label}</p>
            <p className="mt-1 font-display text-2xl font-black">{c.n}</p>
          </div>
        ))}
      </div>
      {products.length === 0 && (
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          Products couldn’t load right now — live stock is being fixed. Check the
          Products tab on the Dashboard; the shop catalog is on the main site.
        </p>
      )}
      {sections.map((s) => (
        <section key={s.title}>
          <h2 className="text-lg font-black">{s.title}</h2>
          <div className="mt-2 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {s.items.map((p) => {
              const stock = p.sizes.reduce((n, x) => n + (Number(x.stock) || 0), 0);
              const low = p.sizes.some((x) => (Number(x.stock) || 0) <= 2);
              return (
                <div key={p.id} className="rounded-xl border border-border bg-card p-4">
                  <p className="font-bold">{p.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {p.price_cents ? money(p.price_cents) : "Price TBD"} · {stock} in stock
                    {low ? " · ⚠ low" : ""}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {p.sizes.map((x) => `${x.size} ${x.stock}`).join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      ))}
      <p className="text-sm text-muted-foreground">
        Orders live in the queue above and on the Dashboard — Sebastian adds and
        manages every order himself, nothing is pre-logged here.
      </p>
    </div>
  );
}
