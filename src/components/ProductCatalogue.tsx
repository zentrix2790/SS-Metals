"use client";

import { X, MessageCircle, FileText } from "lucide-react";
import Link from "next/link";
import ImagePreview from "@/components/ImagePreview";
import { useMemo, useRef, useState } from "react";
import ProductVisual from "./ProductVisual";
import { waLink } from "@/lib/site";
import type { Product } from "@/lib/types";

export default function ProductCatalogue({
  products,
  initialCategory = "All",
  initialQuery = "",
}: {
  products: Product[];
  initialCategory?: string;
  initialQuery?: string;
}) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products],
  );
  const cat = categories.includes(initialCategory) ? initialCategory : "All";
  const [q, setQuery] = useState(initialQuery);

  function updateFilters(category: string, search: string) {
    setQuery(search);
    const url = new URL(window.location.href);
    if (category === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", category);
    if (search) url.searchParams.set("q", search);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  const [active, setActive] = useState<Product | null>(null);

  const dialog = useRef<HTMLDialogElement>(null);

  const list = products.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      p.name.toLowerCase().includes(q.trim().toLowerCase()),
  );

  return (
    <div>
      <div className="rounded-2xl border border-steel-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 gap-2 overflow-x-auto p-1 sm:flex-wrap" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => updateFilters(c, q)}
              aria-pressed={cat === c}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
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
          onChange={(e) => updateFilters(cat, e.target.value)}
          placeholder="Search products"
          aria-label="Search products"
          className="field rounded-lg text-base md:max-w-[15rem] md:text-sm"
        />
      </div>
      </div>

      <p role="status" className="mt-4 text-sm text-steel-500">
        {list.length} product{list.length === 1 ? "" : "s"}
      </p>

      {list.length === 0 ? (
        <p className="mt-6 rounded border border-dashed border-steel-300 p-8 text-center text-steel-700">
          No products match.
          <button type="button" className="ml-2 font-semibold text-brand underline" onClick={() => updateFilters("All", "")}>Clear filters</button>
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <article
              key={p.id}
              suppressHydrationWarning
              className="group relative flex flex-col overflow-hidden rounded-xl border border-steel-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brass/60 hover:shadow-lg"
            >
              <div className="overflow-hidden bg-steel-50">
                <ProductVisual product={p} sizes="(max-width: 639px) 45vw, (max-width: 767px) 45vw, (max-width: 1279px) 30vw, 22vw" className="aspect-square w-full object-contain! p-3 transition-transform duration-500 group-hover:scale-105 sm:p-5" />
              </div>
              <div className="flex flex-1 flex-col border-t-2 border-brass p-3 sm:p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-brass-dark sm:text-xs">{p.category}</p>
                <h3 className="mt-1 font-display text-base font-semibold leading-tight text-ink sm:text-lg">{p.name}</h3>
                <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-3 text-xs font-semibold sm:text-sm">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`Quick view ${p.name}`}
                    onClick={() => {
                      setActive(p);
                      dialog.current?.showModal();
                    }}
                    className="min-h-8 cursor-pointer text-brand hover:underline after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-brand"
                  >
                    Quick view
                  </button>
                  <a
                    href={waLink(`Hello, I am inquiring about ${p.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex min-h-8 items-center text-steel-700 hover:underline"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="product-title"
        onClose={(event) => {
          // The zoom preview is a dialog inside this product dialog. Ignore its
          // close event so the product details remain visible underneath.
          if (event.target === event.currentTarget) setActive(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto h-fit max-h-[86dvh] w-[calc(100%_-_2rem)] max-w-[52rem] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden rounded-2xl border-0 bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm open:grid sm:w-[88vw]"
      >
        <header className="flex items-center justify-between border-b border-steel-200 py-1 pr-2 pl-5">
          <span className="border-l-4 border-brass pl-3 text-base font-semibold">Product details</span>
          <button
            type="button"
            aria-label="Close product details"
            onClick={() => dialog.current?.close()}
            className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-steel-100 focus-visible:outline-brand"
          >
            <X size={22} />
          </button>
        </header>
        {active && (
          <>
            <div className="grid overflow-y-auto overscroll-contain md:grid-cols-[38%_1fr]">
              <div className="relative flex items-center justify-center border-b border-steel-200 bg-steel-50 p-5 md:border-r md:border-b-0">
                <ProductVisual key={active.id} product={active}
                  className="h-[24dvh] w-full rounded-xl object-contain! md:h-[min(42dvh,17rem)]"
                />
                {active.image_url && <ImagePreview src={active.image_url} label={active.name} />}
              </div>
              <div className="min-w-0 p-5 wrap-anywhere sm:px-6">
                <p className="text-xs font-semibold tracking-widest text-brass-dark uppercase">{active.category}</p>
                <h2 id="product-title" className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">{active.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-steel-700">{active.description}</p>
                <dl className="mt-4 divide-y divide-steel-100 border-t border-steel-200 text-sm">
                  {Object.entries(active.specs ?? {}).map(([label, value]) => (
                    <div key={label} className="grid gap-1 py-2 last:pb-0 sm:grid-cols-[7rem_1fr] sm:gap-3">
                      <dt className="font-semibold">{label}</dt>
                      <dd className="text-steel-700">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <footer className="border-t border-steel-200 p-3 sm:px-6">
              <div className="grid grid-cols-2 gap-2 sm:ml-auto sm:max-w-[27rem] sm:gap-3">
                <a
                  href={waLink(`Hello, I am inquiring about ${active.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary rounded-lg px-1 text-center text-xs sm:px-4 sm:text-sm"
                >
                  <MessageCircle size={18} className="hidden sm:block" /> WhatsApp enquiry
                </a>
                <Link
                  onClick={() => dialog.current?.close()}
                  href={`/contact?product=${encodeURIComponent(active.name)}`}
                  className="btn btn-outline rounded-lg px-1 text-center text-xs sm:px-4 sm:text-sm"
                >
                  <FileText size={18} className="hidden sm:block" /> Request quote
                </Link>
              </div>
            </footer>
          </>
        )}
      </dialog>
    </div>
  );
}
