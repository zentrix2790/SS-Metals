"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import SmartImage from "@/components/SmartImage";
import { waLink } from "@/lib/site";
import type { Product } from "@/lib/types";

export default function ProductCatalogue({
  products,
  initialCategory = "All",
}: {
  products: Product[];
  initialCategory?: string;
}) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products],
  );
  const [cat, setCat] = useState(
    categories.includes(initialCategory) ? initialCategory : "All",
  );
  const [q, setQ] = useState("");
  const [active, setActive] = useState<Product | null>(null);

  useEffect(() => {
    setCat(categories.includes(initialCategory) ? initialCategory : "All");
  }, [initialCategory, categories]);

  const list = products.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      p.name.toLowerCase().includes(q.trim().toLowerCase()),
  );

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
                cat === c
                  ? "border-brand bg-brand text-white"
                  : "border-steel-300 bg-white hover:border-brand"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products"
          aria-label="Search products"
          className="field md:max-w-xs"
        />
      </div>

      <p className="mt-4 text-sm text-steel-500">
        {list.length} product{list.length === 1 ? "" : "s"}
      </p>

      {list.length === 0 ? (
        <p className="mt-6 rounded border border-dashed border-steel-300 p-8 text-center text-steel-700">
          No products match. Try another category or clear the search.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <article
              key={p.id}
              suppressHydrationWarning
              className="flex flex-col overflow-hidden rounded border border-steel-200 bg-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setActive(p)}
                className="text-left"
                aria-label={`Quick view ${p.name}`}
              >
                <SmartImage src={p.image_url} alt={p.name} className="aspect-square w-full" />
              </button>
              <div className="flex flex-1 flex-col p-3">
                <p className="text-xs text-steel-500">{p.category}</p>
                <h3 className="font-display text-lg font-semibold leading-tight">{p.name}</h3>
                <div className="mt-auto flex gap-3 pt-3 text-sm font-semibold">
                  <button
                    type="button"
                    onClick={() => setActive(p)}
                    className="text-brand hover:underline"
                  >
                    Quick view
                  </button>
                  <a
                    href={waLink(`Hello, I am inquiring about ${p.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-steel-700 hover:underline"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px]"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.name}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-xl border border-white/70 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
              <div className="flex min-h-52 items-center justify-center bg-steel-50 p-3 sm:min-h-64 sm:p-5">
                <SmartImage src={active.image_url} alt={active.name} className="aspect-square w-full rounded-lg object-contain" />
              </div>
              <div className="flex flex-col justify-center p-4 sm:p-6">
                <p className="text-xs font-medium text-brass-dark">{active.category}</p>
                <h2 className="mt-1 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">{active.name}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-steel-700">{active.description}</p>
                <div className="mt-5 flex flex-col gap-2">
                  <a
                    href={waLink(`Hello, I am inquiring about ${active.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary min-h-10 px-3 py-2 text-xs sm:text-sm"
                  >
                    Inquire on WhatsApp
                  </a>
                  <Link
                    href={`/contact?product=${encodeURIComponent(active.name)}`}
                    className="btn btn-outline min-h-10 px-3 py-2 text-xs sm:text-sm"
                  >
                    Request quotation
                  </Link>
                  <button type="button" onClick={() => setActive(null)} className="btn min-h-10 border border-steel-200 px-3 py-2 text-xs text-steel-700 hover:bg-steel-50 sm:text-sm">
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
