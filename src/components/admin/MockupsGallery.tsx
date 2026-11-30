import { useMemo, useState } from "react";
import shortsFront from "@/assets/mockups/shorts-front.jpg";
import shortsBack from "@/assets/mockups/shorts-back.jpg";
import shortsPocket from "@/assets/mockups/shorts-pocket.jpg";
import logo from "@/assets/mockups/logo.png";
import ut0371Listing from "@/assets/mockups/ut0371-listing.jpg";
import ut0371BabyBlue from "@/assets/mockups/ut0371-baby-blue.jpg";
import ut0371Pink from "@/assets/mockups/ut0371-pink.jpg";
import ut0371HeatherGray from "@/assets/mockups/ut0371-heather-gray.jpg";
import ut0371BrickRed from "@/assets/mockups/ut0371-brick-red.jpg";
import ut0371Black from "@/assets/mockups/ut0371-black.jpg";
import ut0371White from "@/assets/mockups/ut0371-white.jpg";
import rq0023FlowerGray from "@/assets/mockups/rq0023-flower-gray.jpg";
import rq0023NavyBlue from "@/assets/mockups/rq0023-navy-blue.jpg";
import rq0023Apricot from "@/assets/mockups/rq0023-apricot.jpg";
import rq0023LightPurple from "@/assets/mockups/rq0023-light-purple.jpg";
import rq0023HazeBlue from "@/assets/mockups/rq0023-haze-blue.jpg";
import rt0063Black from "@/assets/mockups/rt0063-black.jpg";
import rt0063Pink from "@/assets/mockups/rt0063-pink.jpg";
import rt0063Blue from "@/assets/mockups/rt0063-blue.jpg";
import rt0063DarkGray from "@/assets/mockups/rt0063-dark-gray.jpg";
import rt0063WineRed from "@/assets/mockups/rt0063-wine-red.jpg";
import rt0063Coffee from "@/assets/mockups/rt0063-coffee.jpg";
import rt0063NavyBlue from "@/assets/mockups/rt0063-navy-blue.jpg";

export type Mockup = {
  id: string;
  label: string;
  garment: "Shorts" | "Hoodie" | "Zip-up hoodie" | "Tee" | "Logo";
  product: "Drop 001 shorts" | "UT0371" | "RQ0023" | "RT0063" | "Brand";
  color: string;
  src: string;
  note?: string;
};

/** Every CLUTCH mockup in one place. Colors follow the Tapstitch sheet order.
 *  The white UT0371 hoodie is not in the Tapstitch sheet yet. The Drive
 *  folder will be linked here once Google Drive is connected. */
export const mockups: Mockup[] = [
  { id: "shorts-front", label: "Drop 001 shorts — front", garment: "Shorts", product: "Drop 001 shorts", color: "Cream / Tan", src: shortsFront },
  { id: "shorts-back", label: "Drop 001 shorts — back", garment: "Shorts", product: "Drop 001 shorts", color: "Cream / Tan", src: shortsBack },
  { id: "shorts-pocket", label: "Drop 001 shorts — pocket", garment: "Shorts", product: "Drop 001 shorts", color: "Cream / Tan", src: shortsPocket },
  { id: "logo", label: "CLUTCH logo", garment: "Logo", product: "Brand", color: "Black", src: logo },
  { id: "ut0371-listing", label: "UT0371 — Tapstitch listing", garment: "Hoodie", product: "UT0371", color: "—", src: ut0371Listing, note: "Tapstitch product page — $29.99 + $5.49 print." },
  { id: "ut0371-baby-blue", label: "Boxy hoodie — Baby Blue", garment: "Hoodie", product: "UT0371", color: "Baby Blue", src: ut0371BabyBlue },
  { id: "ut0371-pink", label: "Boxy hoodie — Pink", garment: "Hoodie", product: "UT0371", color: "Pink", src: ut0371Pink },
  { id: "ut0371-heather-gray", label: "Boxy hoodie — Heather Gray", garment: "Hoodie", product: "UT0371", color: "Heather Gray", src: ut0371HeatherGray },
  { id: "ut0371-brick-red", label: "Boxy hoodie — Brick Red", garment: "Hoodie", product: "UT0371", color: "Brick Red", src: ut0371BrickRed },
  { id: "ut0371-black", label: "Boxy hoodie — Black", garment: "Hoodie", product: "UT0371", color: "Black", src: ut0371Black },
  { id: "ut0371-white", label: "Boxy hoodie — White", garment: "Hoodie", product: "UT0371", color: "White", src: ut0371White, note: "Not in the Tapstitch sheet yet." },
  { id: "rq0023-flower-gray", label: "Zip-up hoodie — Flower Gray", garment: "Zip-up hoodie", product: "RQ0023", color: "Flower Gray", src: rq0023FlowerGray },
  { id: "rq0023-navy-blue", label: "Zip-up hoodie — Navy Blue", garment: "Zip-up hoodie", product: "RQ0023", color: "Navy Blue", src: rq0023NavyBlue },
  { id: "rq0023-apricot", label: "Zip-up hoodie — Apricot", garment: "Zip-up hoodie", product: "RQ0023", color: "Apricot", src: rq0023Apricot },
  { id: "rq0023-light-purple", label: "Zip-up hoodie — Light Purple", garment: "Zip-up hoodie", product: "RQ0023", color: "Light Purple", src: rq0023LightPurple },
  { id: "rq0023-haze-blue", label: "Zip-up hoodie — Haze Blue", garment: "Zip-up hoodie", product: "RQ0023", color: "Haze Blue", src: rq0023HazeBlue },
  { id: "rt0063-black", label: "Tee — Black", garment: "Tee", product: "RT0063", color: "Black", src: rt0063Black },
  { id: "rt0063-pink", label: "Tee — Pink", garment: "Tee", product: "RT0063", color: "Pink", src: rt0063Pink },
  { id: "rt0063-blue", label: "Tee — Blue", garment: "Tee", product: "RT0063", color: "Blue", src: rt0063Blue },
  { id: "rt0063-dark-gray", label: "Tee — Dark Gray", garment: "Tee", product: "RT0063", color: "Dark Gray", src: rt0063DarkGray },
  { id: "rt0063-wine-red", label: "Tee — Wine Red", garment: "Tee", product: "RT0063", color: "Wine Red", src: rt0063WineRed },
  { id: "rt0063-coffee", label: "Tee — Coffee", garment: "Tee", product: "RT0063", color: "Coffee", src: rt0063Coffee },
  { id: "rt0063-navy-blue", label: "Tee — Navy Blue", garment: "Tee", product: "RT0063", color: "Navy Blue", src: rt0063NavyBlue },
];

const garments = ["All", "Shorts", "Hoodie", "Zip-up hoodie", "Tee", "Logo"] as const;
const products = ["All", "Drop 001 shorts", "UT0371", "RQ0023", "RT0063", "Brand"] as const;

export function MockupsGallery() {
  const [garment, setGarment] = useState<string>("All");
  const [product, setProduct] = useState<string>("All");
  const [color, setColor] = useState<string>("All");
  const [open, setOpen] = useState<Mockup | null>(null);

  const colors = useMemo(() => {
    const seen = new Set<string>();
    mockups.forEach((m) => { if (m.color !== "—") seen.add(m.color); });
    return ["All", ...[...seen].sort()];
  }, []);

  const list = mockups.filter(
    (m) =>
      (garment === "All" || m.garment === garment) &&
      (product === "All" || m.product === product) &&
      (color === "All" || m.color === color),
  );

  const filter = (label: string, value: string, set: (v: string) => void, options: readonly string[]) => (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <select aria-label={`Filter by ${label.toLowerCase()}`} value={value} onChange={(e) => set(e.target.value)} className="h-9 rounded-md border border-input bg-background px-2 text-sm">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        {filter("Garment", garment, setGarment, garments)}
        {filter("Product", product, setProduct, products)}
        {filter("Color", color, setColor, colors)}
        <span className="text-sm text-muted-foreground">{list.length} of {mockups.length} mockups</span>
        {(garment !== "All" || product !== "All" || color !== "All") && (
          <button type="button" className="text-sm font-semibold text-accent" onClick={() => { setGarment("All"); setProduct("All"); setColor("All"); }}>Clear filters</button>
        )}
      </div>
      <p className="text-xs text-muted-foreground">This gallery is the mockups library — the Google Drive file will also live here once Drive is connected. Tap any mockup to see it bigger.</p>
      {list.length === 0 ? (
        <p className="py-10 text-center text-muted-foreground">No mockups match those filters.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {list.map((m) => (
            <button key={m.id} type="button" onClick={() => setOpen(m)} className="overflow-hidden rounded-xl border border-border bg-card text-left hover:border-accent">
              <img src={m.src} alt={m.label} loading="lazy" className="aspect-square w-full object-cover" />
              <span className="block px-3 py-2">
                <span className="block truncate text-sm font-semibold">{m.label}</span>
                <span className="block text-xs text-muted-foreground">{m.product} · {m.color}</span>
                {m.note && <span className="block text-xs text-muted-foreground">{m.note}</span>}
              </span>
            </button>
          ))}
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setOpen(null)} role="dialog" aria-label={open.label}>
          <div className="max-h-full max-w-2xl overflow-y-auto rounded-xl bg-card p-4" onClick={(e) => e.stopPropagation()}>
            <img src={open.src} alt={open.label} className="max-h-[70vh] w-full rounded-lg object-contain" />
            <p className="mt-3 font-bold">{open.label}</p>
            <p className="text-sm text-muted-foreground">{open.garment} · {open.product} · {open.color}</p>
            {open.note && <p className="text-sm text-muted-foreground">{open.note}</p>}
            <button type="button" className="mt-3 rounded-md border border-border px-3 py-1.5 text-sm" onClick={() => setOpen(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
