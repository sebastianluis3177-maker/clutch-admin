import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { AdminGate, type TeamRole } from "@/components/admin/AdminGate";
import { AdminNav } from "@/components/admin/AdminNav";
import { MockupsGallery } from "@/components/admin/MockupsGallery";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/mockups")({
  head: () => ({
    meta: [
      { title: "Mockups — CLUTCH Admin" },
      { name: "description", content: "Every CLUTCH mockup, filterable by garment, product and color." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Mockups — CLUTCH Admin" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AdminGate>{(_s, role) => <MockupsPage role={role} />}</AdminGate>,
});

function MockupsPage({ role }: { role: TeamRole }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
        <AdminNav role={role} />
        <Button variant="ghost" size="sm" onClick={() => supabase.auth.signOut()}>Sign out</Button>
      </header>
      <main className="mx-auto max-w-6xl space-y-4 p-5">
        <div>
          <h1 className="text-2xl font-black">Mockups</h1>
          <p className="text-sm text-muted-foreground">Shorts, hoodies, zip-ups, tees and the logo — filter by garment, product or color. The Google Drive file will also live here once Drive is connected.</p>
        </div>
        <MockupsGallery />
      </main>
    </div>
  );
}
