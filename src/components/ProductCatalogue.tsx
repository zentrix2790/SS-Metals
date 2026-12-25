"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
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

  const list = products.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      p.name.toLowerCase().includes(q.trim().toLowerCase()),
  );

  return (
    <div>
      <div className="rounded-2xl border border-steel-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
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
          className="field rounded-lg md:max-w-xs"
        />
      </div>
      </div>

      <p className="mt-4 text-sm text-steel-500">
        {list.length} product{list.length === 1 ? "" : "s"}
      </p>

      {list.length === 0 ? (
        <p className="mt-6 rounded border border-dashed border-steel-300 p-8 text-center text-steel-700">
          No products match. Try another category or clear the search.
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <article
              key={p.id}
              suppressHydrationWarning
              className="group relative flex flex-col overflow-hidden rounded-xl border border-steel-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brass/60 hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => setActive((current) => current?.id === p.id ? null : p)}
                className="w-full overflow-hidden bg-steel-50 text-left"
                aria-label={`Quick view ${p.name}`}
              >
                <SmartImage src={p.image_url} alt={p.name} className="aspect-square w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:p-5" />
              </button>
              <div className="flex flex-1 flex-col border-t-2 border-brass p-3 sm:p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-brass-dark sm:text-xs">{p.category}</p>
                <h3 className="mt-1 font-display text-base font-semibold leading-tight text-ink sm:text-lg">{p.name}</h3>
                <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-3 text-xs font-semibold sm:text-sm">
                  <button
                    type="button"
                    onClick={() => setActive((current) => current?.id === p.id ? null : p)}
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
              {active?.id === p.id && (
                <div className="absolute inset-x-2 bottom-2 z-20 rounded-xl border border-steel-200 bg-white p-3 shadow-xl sm:inset-x-3 sm:bottom-3 sm:p-4">
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    className="absolute right-2 top-2 rounded-md border border-steel-200 px-2 py-1 text-[10px] font-semibold text-steel-600 hover:bg-steel-50"
                  >
                    Close
                  </button>
                  <p className="pr-12 text-[10px] font-semibold uppercase tracking-wide text-brass-dark">{p.category}</p>
                  <h4 className="mt-1 pr-12 font-display text-base font-bold leading-tight text-ink sm:text-lg">{p.name}</h4>
                  <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-steel-700 sm:text-xs">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={waLink(`Hello, I am inquiring about ${p.name}`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary min-h-8 px-2.5 py-1.5 text-[10px] sm:text-xs">
                      WhatsApp enquiry
                    </a>
                    <Link href={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-outline min-h-8 px-2.5 py-1.5 text-[10px] sm:text-xs">
                      Request quote
                    </Link>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}


    </div>
  );
}
