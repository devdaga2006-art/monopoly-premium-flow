import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { breadcrumbJsonLd } from "@/lib/breadcrumb-jsonld";
import { POLYMERS } from "@/data/products";
import ogProducts from "@/assets/og-products.jpg";
import { Seo } from "@/lib/Seo";

const PAGE_URL = "https://monopolymers.in/products";

const PROCESSES: { id: string; label: string; match: RegExp }[] = [
  { id: "injection", label: "Injection Moulding", match: /injection|over-moulding/i },
  { id: "blow", label: "Blow Moulding", match: /blow moulding|isbm/i },
  { id: "film", label: "Film", match: /film|extrusion coating/i },
  { id: "pipe", label: "Pipe & Profile", match: /pipe|profile/i },
  { id: "sheet", label: "Sheet & Thermoforming", match: /sheet|thermoform|calender/i },
  { id: "roto", label: "Rotomoulding", match: /rotational/i },
  { id: "fibre", label: "Fibre & Raffia", match: /fibre|raffia/i },
];

const processesOf = (p: (typeof POLYMERS)[number]) =>
  PROCESSES.filter((pr) => (p.processing ?? []).some((x) => pr.match.test(x)));

export default function ProductsPage() {
  const [proc, setProc] = useState("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return POLYMERS.filter((p) => {
      if (proc !== "all" && !processesOf(p).some((x) => x.id === proc)) return false;
      if (!term) return true;
      return [p.code, p.name, p.fullName, p.shortDesc, ...(p.applications ?? []), ...(p.processing ?? []), ...(p.brands ?? [])]
        .join(" ").toLowerCase().includes(term);
    });
  }, [proc, q]);
  const activeLabel = PROCESSES.find((x) => x.id === proc)?.label;
  return (
    <>
      <Seo
        title="Products, Polymer Grades We Supply | MONOPOLYMERS"
        description="PP, LDPE, LLDPE, HDPE, ABS, EVA, HIPS, GPPS, PC, PVC, TPR, PA, POM, Acrylic and PET, supplied across India by MONOPOLYMERS."
        canonical={PAGE_URL}
        ogUrl={PAGE_URL}
        ogImage={ogProducts}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Polymer grades supplied by MONOPOLYMERS",
            itemListElement: POLYMERS.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.fullName,
              url: `https://monopolymers.in/products/${p.slug}`,
            })),
          },
          breadcrumbJsonLd("Products", "/products"),
        ]}
      />
      <section className="bg-hero-gradient text-white py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Products</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold text-balance max-w-3xl">
            Polymer grades we <span className="text-primary">supply.</span>
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-2xl">
            From commodity polyolefins to high-performance engineering plastics, sourced from
            trusted producers and delivered across India.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our portfolio" title="Commodity & engineering polymers" />
          <div className="mt-10 space-y-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search grade, e.g. PP, Delrin, pipe, caps" aria-label="Search polymer grades" className="pl-9" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap" role="group" aria-label="Filter by process">
              {[{ id: "all", label: "All processes" }, ...PROCESSES].map((pr) => (
                <button key={pr.id} type="button" onClick={() => setProc(pr.id)} aria-pressed={proc === pr.id}
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${proc === pr.id ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground hover:border-primary/50"}`}>
                  {pr.label}
                </button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Showing {list.length} of {POLYMERS.length} polymers{activeLabel ? ` for ${activeLabel}` : ""}
              {(proc !== "all" || q) && (
                <button type="button" onClick={() => { setProc("all"); setQ(""); }} className="ml-3 inline-flex items-center gap-1 text-primary font-medium">
                  <X className="h-3.5 w-3.5" /> Reset
                </button>
              )}
            </p>
          </div>
          {list.length === 0 && (
            <p className="mt-10 text-muted-foreground">No polymer matches. Try another process or <Link to="/contact" className="text-primary font-medium">ask our team</Link>.</p>
          )}
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                aria-label={`View ${p.fullName} (${p.code}) polymer grade`}
                title={`${p.fullName} (${p.code}) — polymer grade`}
                className="group bg-card border border-border rounded-2xl p-7 hover:border-primary/40 hover:shadow-elegant transition-all flex flex-col"
              >
                <div className="inline-flex items-center justify-center min-w-14 h-14 px-3 rounded-xl bg-red-gradient text-white font-display font-bold text-lg shadow-elegant group-hover:scale-105 transition-transform self-start">
                  {p.code}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-charcoal">{p.name}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed flex-1">{p.shortDesc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {processesOf(p).map((pr) => (
                    <span key={pr.id} className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">{pr.label}</span>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all">
                  View {p.code} grade <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
