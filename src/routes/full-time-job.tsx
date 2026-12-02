import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AdminGate, type TeamRole } from "@/components/admin/AdminGate";
import { AdminNav } from "@/components/admin/AdminNav";
import { teamProductsQuery } from "@/components/admin/ProductsPanel";
import { FullTimeJobContent, type AdminOrder } from "@/components/admin/AdminPanels";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/full-time-job")({
  head: () => ({
    meta: [
      { title: "Full Time Job — CLUTCH Admin" },
      { name: "description", content: "Hoodies, tees, zip-ups and orders, all in one place." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Full Time Job — CLUTCH Admin" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AdminGate>{(_s, role) => <FullTimeJobPage role={role} />}</AdminGate>,
});

function FullTimeJobPage({ role }: { role: TeamRole }) {
  void role;
  const { data: products = [] } = useQuery(teamProductsQuery);
  const { data: orders = [] } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as AdminOrder[];
    },
  });
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
        <AdminNav role={role} />
        <Button variant="ghost" size="sm" onClick={() => supabase.auth.signOut()}>Sign out</Button>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 p-5">
        <FullTimeJobContent products={products} orders={orders} />
      </main>
    </div>
  );
}
