import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Download, ExternalLink, Instagram, Mail, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AdminGate, type TeamRole } from "@/components/admin/AdminGate";
import { AdminNav } from "@/components/admin/AdminNav";
import { ProductsPanel, teamProductsQuery } from "@/components/admin/ProductsPanel";
import { MockupsGallery } from "@/components/admin/MockupsGallery";
import { AddOrderForm, CustomersTab, DiscountCodesTab, MoneyTab, OrderAlerts, QueueBoard, StockAlerts } from "@/components/admin/AdminPanels";
import { money, orderStatuses } from "@/lib/shop";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — CLUTCH Admin" },
      { name: "description", content: "Orders, messages and products for CLUTCH." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Dashboard — CLUTCH Admin" },
      { property: "og:description", content: "Orders, messages and products for CLUTCH." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AdminGate>{(_s, role) => <Dashboard role={role} />}</AdminGate>,
});

const ordersQuery = {
  queryKey: ["orders"],
  queryFn: async () => {
    const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
};
const messagesQuery = {
  queryKey: ["messages"],
  queryFn: async () => {
    const { data, error } = await supabase.from("messages").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
};

const igUrl = (h: string) => `https://ig.me/m/${h.replace(/^@/, "").trim()}`;

/** Quick links — the places the CLUTCH admin jumps to most. The CLUTCH Admin
 *  space is a Muse space in the sidebar, so it has no public web link; its
 *  tile tells you where to open it instead of linking nowhere. */
const quickLinks = [
  { label: "Live site", sub: "clutchbuiltdifferent.com", href: "https://www.clutchbuiltdifferent.com" },
  { label: "Instagram", sub: "@clutchny1", href: "https://www.instagram.com/clutchny1" },
  { label: "TikTok", sub: "@clutchnewyork6", href: "https://www.tiktok.com/@clutchnewyork6" },
  { label: "Mockups", sub: "filterable gallery", href: "/mockups", internal: true },
  { label: "Lovable project", sub: "Clutch Drop Studio", href: "https://lovable.dev/projects/10ecb28a-cae4-4426-b693-3a15291f2875" },
  { label: "GitHub", sub: "clutch-admin repo", href: "https://github.com/sebastianluis3177-maker/clutch-admin" },
  { label: "Tapstitch", sub: "tapstitch.com", href: "https://www.tapstitch.com" },
];

function QuickLinks() {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Quick links</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {quickLinks.map((l) => (
          l.internal ? (
            <a key={l.label} href={l.href} className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-secondary/60">
              <span className="flex items-center gap-1 font-semibold">{l.label}</span>
              <span className="block truncate text-xs text-muted-foreground">{l.sub}</span>
            </a>
          ) : (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-secondary/60">
              <span className="flex items-center gap-1 font-semibold">{l.label} <ExternalLink className="h-3 w-3 text-muted-foreground" /></span>
              <span className="block truncate text-xs text-muted-foreground">{l.sub}</span>
            </a>
          )
        ))}
        <a href="https://drive.google.com/drive/folders/1FHlRetusMNvCidZ5tZ2M74VxrKzTY_lf" target="_blank" rel="noreferrer" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-secondary/60">
          <span className="flex items-center gap-1 font-semibold">CLUTCH Drive — Mockups <ExternalLink className="h-3 w-3 text-muted-foreground" /></span>
          <span className="block truncate text-xs text-muted-foreground">49 mockups · Drive folder</span>
        </a>
        <a href="https://docs.google.com/spreadsheets/d/1NQwbXieUPZ5NYoDFY6alydSWTxWqC2g1/edit?usp=drivesdk&ouid=117677574153581821126&rtpof=true&sd=true" target="_blank" rel="noreferrer" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-secondary/60">
          <span className="flex items-center gap-1 font-semibold">Mockups list <ExternalLink className="h-3 w-3 text-muted-foreground" /></span>
          <span className="block truncate text-xs text-muted-foreground">Filterable list · spreadsheet</span>
        </a>
        <button
          type="button"
          onClick={() => toast.info("The CLUTCH Admin space lives in your Muse sidebar — open it from there.")}
          className="rounded-lg border border-border px-3 py-2 text-left text-sm hover:bg-secondary/60"
        >
          <span className="flex items-center gap-1 font-semibold">CLUTCH Admin space <ExternalLink className="h-3 w-3 text-muted-foreground" /></span>
          <span className="block truncate text-xs text-muted-foreground">Muse space · sidebar</span>
        </button>
      </div>
    </div>
  );
}
const statusColor: Record<string, string> = {
  pending: "bg-accent/20 text-accent", paid: "bg-chart-2/20 text-chart-2", shipped: "bg-chart-3/30 text-foreground",
  delivered: "bg-secondary text-muted-foreground", cancelled: "bg-destructive/20 text-destructive",
};

function Dashboard({ role }: { role: TeamRole }) {
  const { data: orders = [] } = useQuery(ordersQuery);
  const { data: messages = [] } = useQuery(messagesQuery);
  const { data: products = [] } = useQuery(teamProductsQuery);
  const paid = orders.filter((o) => ["paid", "shipped", "delivered"].includes(o.status));
  const lowStock = products.reduce((n, p) => n + p.sizes.filter((s) => (Number(s.stock) || 0) <= 2).length, 0);
  const stats = [
    { label: "Orders", value: String(orders.filter((o) => o.status !== "cancelled").length) },
    { label: "Waiting for payment", value: String(orders.filter((o) => o.status === "pending").length) },
    { label: "Money in", value: money(paid.reduce((n, o) => n + o.total_cents, 0)) },
    { label: "Money owed", value: money(orders.filter((o) => o.status === "pending").reduce((n, o) => n + o.total_cents, 0)) },
    { label: "New messages", value: String(messages.filter((m) => m.status === "new").length) },
    { label: "Low-stock sizes", value: String(lowStock) },
    { label: "Stock left", value: String(products.reduce((n, p) => n + p.sizes.reduce((m, s) => m + (Number(s.stock) || 0), 0), 0)) },
  ];
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
        <AdminNav role={role} />
        <Button variant="ghost" size="sm" onClick={() => supabase.auth.signOut()}>Sign out</Button>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 p-5">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="mt-1 font-display text-2xl font-black">{s.value}</p>
            </div>
          ))}
        </div>
        <QuickLinks />
        <StockAlerts products={products} />
        <Tabs defaultValue="orders">
          <TabsList className="flex flex-wrap">
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="mockups">Mockups</TabsTrigger>
            <TabsTrigger value="money">Money</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="codes">Codes</TabsTrigger>
          </TabsList>
          <TabsContent value="orders" className="mt-4">
            <div className="space-y-4">
              <OrderAlerts orders={orders} />
              <QueueBoard orders={orders} />
              <AddOrderForm products={products} />
              <Orders orders={orders} />
            </div>
          </TabsContent>
          <TabsContent value="messages" className="mt-4"><Messages messages={messages} /></TabsContent>
          <TabsContent value="products" className="mt-4"><ProductsPanel /></TabsContent>
          <TabsContent value="mockups" className="mt-4"><MockupsGallery /></TabsContent>
          <TabsContent value="money" className="mt-4"><MoneyTab orders={orders} /></TabsContent>
          <TabsContent value="customers" className="mt-4"><CustomersTab orders={orders} /></TabsContent>
          <TabsContent value="codes" className="mt-4"><DiscountCodesTab /></TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

type Order = Awaited<ReturnType<typeof ordersQuery.queryFn>>[number];

function Orders({ orders }: { orders: Order[] }) {
  const qc = useQueryClient();
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const list = orders.filter((o) => (filter === "all" || o.status === filter) && `${o.customer_name} ${o.instagram} ${o.email} ${o.order_number}`.toLowerCase().includes(q.toLowerCase()));

  const update = async (id: string, patch: Partial<Order>) => {
    const { error } = await supabase.from("orders").update(patch).eq("id", id);
    if (error) { toast.error("Couldn't update order."); return; }
    await qc.invalidateQueries({ queryKey: ["orders"] });
  };
  const remove = async (o: Order) => {
    if (!confirm(`Delete order #${o.order_number}? This does not put stock back.`)) return;
    await supabase.from("orders").delete().eq("id", o.id);
    await qc.invalidateQueries({ queryKey: ["orders"] });
  };
  const exportCsv = () => {
    const cols = ["order_number", "created_at", "status", "customer_name", "instagram", "email", "product_name", "size", "delivery", "address", "pay_method", "total_cents", "tracking", "note", "staff_notes"] as const;
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [cols.join(","), ...list.map((o) => cols.map((c) => esc(o[c])).join(","))].join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "orders.csv"; a.click();
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Input aria-label="Search orders" placeholder="Search name, @, email, #" value={q} onChange={(e) => setQ(e.target.value)} className="w-60" />
        <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-9 rounded-md border border-input bg-background px-2 text-sm capitalize">
          <option value="all">All statuses</option>{orderStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <Button size="sm" variant="outline" onClick={exportCsv}><Download className="h-4 w-4" /> Export CSV</Button>
      </div>
      {list.length === 0 ? <p className="py-10 text-center text-muted-foreground">No orders yet. They show up here when someone orders on the site.</p> : (
        <div className="divide-y divide-border rounded-xl border border-border">
          {list.map((o) => (
            <div key={o.id}>
              <button onClick={() => setOpen(open === o.id ? null : o.id)} className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 text-left hover:bg-secondary/40 sm:grid-cols-[60px_minmax(0,1fr)_140px_90px_100px]">
                <span className="font-mono text-sm text-muted-foreground">#{o.order_number}</span>
                <span className="min-w-0"><span className="block truncate font-semibold">{o.customer_name} <span className="font-normal text-muted-foreground">{o.instagram}</span></span><span className="block truncate text-xs text-muted-foreground">{o.product_name} · {o.size} · {o.delivery === "pickup" ? "Pickup" : "Ship"} · {o.pay_method}</span></span>
                <span className="hidden text-xs text-muted-foreground sm:block">{new Date(o.created_at).toLocaleString()}</span>
                <span className="hidden font-bold sm:block">{money(o.total_cents)}</span>
                <span className={`rounded-full px-2 py-0.5 text-center text-xs font-semibold capitalize ${statusColor[o.status] ?? ""}`}>{o.status}</span>
              </button>
              {open === o.id && <OrderDetail o={o} onUpdate={(p) => update(o.id, p)} onDelete={() => remove(o)} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function OrderDetail({ o, onUpdate, onDelete }: { o: Order; onUpdate: (p: Partial<Order>) => void; onDelete: () => void }) {
  const [notes, setNotes] = useState(o.staff_notes);
  const [tracking, setTracking] = useState(o.tracking);
  return (
    <div className="grid gap-4 bg-card/50 px-4 py-4 md:grid-cols-2">
      <div className="space-y-1 text-sm">
        <p><b>Total:</b> {money(o.total_cents)} via {o.pay_method}</p>
        <p><b>Delivery:</b> {o.delivery === "pickup" ? "Free NYC pickup" : o.address}</p>
        {o.email && <p><b>Email:</b> {o.email}</p>}
        {o.note && <p><b>Their note:</b> {o.note}</p>}
        <div className="flex flex-wrap gap-2 pt-2">
          {o.instagram && <a href={igUrl(o.instagram)} target="_blank" rel="noreferrer"><Button size="sm" variant="outline"><Instagram className="h-4 w-4" /> DM them</Button></a>}
          {o.email && <a href={`mailto:${o.email}?subject=${encodeURIComponent(`Your CLUTCH order #${o.order_number}`)}`}><Button size="sm" variant="outline"><Mail className="h-4 w-4" /> Email</Button></a>}
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1">
          {orderStatuses.map((s) => (
            <Button key={s} size="sm" variant={o.status === s ? "default" : "outline"} className="capitalize" onClick={() => onUpdate({ status: s })}>{s}</Button>
          ))}
        </div>
        <Input aria-label="Tracking number" placeholder="Tracking number" value={tracking} onChange={(e) => setTracking(e.target.value)} onBlur={() => tracking !== o.tracking && onUpdate({ tracking })} />
        <Textarea aria-label="Team notes" placeholder="Team notes (only your team sees these)" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} onBlur={() => notes !== o.staff_notes && onUpdate({ staff_notes: notes })} />
        <Button size="sm" variant="ghost" onClick={onDelete}><Trash2 className="h-4 w-4" /> Delete order</Button>
      </div>
    </div>
  );
}

type Message = Awaited<ReturnType<typeof messagesQuery.queryFn>>[number];

function Messages({ messages }: { messages: Message[] }) {
  const qc = useQueryClient();
  const [openId, setOpenId] = useState<string | null>(messages[0]?.id ?? null);
  const [reply, setReply] = useState("");
  const m = messages.find((x) => x.id === openId);
  const update = async (id: string, patch: Partial<Message>) => {
    await supabase.from("messages").update(patch).eq("id", id);
    await qc.invalidateQueries({ queryKey: ["messages"] });
  };
  const sendReply = async (via: "email" | "ig") => {
    if (!m || !reply.trim()) return;
    await navigator.clipboard?.writeText(reply).catch(() => {});
    if (via === "email") window.open(`mailto:${m.email}?subject=${encodeURIComponent("Re: your message to CLUTCH")}&body=${encodeURIComponent(reply)}`);
    else { window.open(igUrl(m.instagram), "_blank"); toast.success("Reply copied — paste it in the DM."); }
    await update(m.id, { status: "replied", reply, replied_at: new Date().toISOString() });
    setReply("");
  };
  if (messages.length === 0) return <p className="py-10 text-center text-muted-foreground">No messages yet. They show up here when someone uses the contact form.</p>;
  return (
    <div className="grid gap-4 md:grid-cols-[300px_1fr]">
      <ul className="divide-y divide-border rounded-xl border border-border">
        {messages.map((x) => (
          <li key={x.id}>
            <button onClick={() => { setOpenId(x.id); setReply(""); if (x.status === "new") void update(x.id, { status: "read" }); }} className={`block w-full px-3 py-2.5 text-left ${x.id === openId ? "bg-secondary" : "hover:bg-secondary/40"}`}>
              <p className="flex items-center gap-2 truncate text-sm font-semibold">{x.status === "new" && <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />}{x.name}</p>
              <p className="truncate text-xs text-muted-foreground">{x.body}</p>
            </button>
          </li>
        ))}
      </ul>
      {m && (
        <div className="space-y-4 rounded-xl border border-border p-4">
          <div>
            <p className="font-bold">{m.name} <span className="font-normal text-muted-foreground">{m.instagram} {m.email}</span></p>
            <p className="text-xs text-muted-foreground">{new Date(m.created_at).toLocaleString()} · {m.status}</p>
          </div>
          <p className="whitespace-pre-line">{m.body}</p>
          {m.reply && <div className="rounded-lg bg-secondary p-3 text-sm"><p className="text-xs font-semibold text-muted-foreground">Your reply</p><p className="whitespace-pre-line">{m.reply}</p></div>}
          <Textarea aria-label="Reply" placeholder="Write a reply…" rows={3} value={reply} onChange={(e) => setReply(e.target.value)} />
          <div className="flex flex-wrap gap-2">
            {m.email && <Button size="sm" disabled={!reply.trim()} onClick={() => sendReply("email")}><Mail className="h-4 w-4" /> Reply by email</Button>}
            {m.instagram && <Button size="sm" variant="outline" disabled={!reply.trim()} onClick={() => sendReply("ig")}><Instagram className="h-4 w-4" /> Reply in IG DM</Button>}
            <Button size="sm" variant="ghost" onClick={() => update(m.id, { status: "archived" })}>Archive</Button>
            <Button size="sm" variant="ghost" onClick={async () => { if (confirm("Delete this message?")) { await supabase.from("messages").delete().eq("id", m.id); await qc.invalidateQueries({ queryKey: ["messages"] }); } }}><Trash2 className="h-4 w-4" /></Button>
          </div>
        </div>
      )}
    </div>
  );
}
