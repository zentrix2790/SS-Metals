import type { Metadata } from "next";
import Link from "next/link";
import { productNavItems } from "@/lib/product-pages";
import { Suspense } from "react";
import { ArrowDown, Boxes, Sparkles } from "lucide-react";
import ProductCatalogue from "@/components/ProductCatalogue";
import ProductCatalogueFromQuery from "@/components/ProductCatalogueFromQuery";
import { getAllProducts } from "@/lib/static-catalog";

export const metadata: Metadata = { title: "Products Catalogue" };

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_5%,rgba(223,170,115,0.2),transparent_40%),linear-gradient(120deg,#12273a,#173f5c)]" />
        <div className="wrap grid gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:py-20" data-aos="fade-up">
          <div>
            <p className="inline-flex items-center gap-2 border-l-2 border-brass pl-3 text-xs font-semibold uppercase tracking-[0.18em] text-brass"><Sparkles aria-hidden="true" className="size-4" />Made by SS Metals</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Stainless steel <span className="text-brass">utensils</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-steel-200 sm:text-base">
              Explore our unfinished Kalvat utensils, barware, bathware and kitchenware. Custom sizes and weights available on request.
            </p>
          </div>
          <a href="#catalogue" className="btn btn-brass w-fit">Browse collection <ArrowDown aria-hidden="true" className="size-4" /></a>
        </div>
        <div aria-hidden="true" className="h-1 bg-gradient-to-r from-brand via-brass to-brand" />
      </section>
      <section id="catalogue" className="section overflow-hidden bg-steel-50">
        <div className="wrap" data-aos="fade-up">
          <div className="mb-7 flex items-center gap-3 border-b border-steel-200 pb-5">
            <span className="grid size-11 place-items-center rounded-xl bg-brass-light text-brass-dark"><Boxes aria-hidden="true" className="size-5" /></span>
            <div>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Our collection</h2>
              <p className="mt-0.5 text-sm text-steel-600">Browse by category or search for an item.</p>
            </div>
          </div>
          <Suspense fallback={<ProductCatalogue products={products} initialCategory="All" />}>
            <ProductCatalogueFromQuery products={products} />
          </Suspense>
          <nav aria-label="Product guides" className="mt-10 border-t border-steel-200 pt-6">
            <h2 className="text-xl font-semibold">Product guides</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {productNavItems.map(item => (
                <Link key={item.slug} href={`/products/${item.slug}`} className="btn btn-outline">{item.label}</Link>
              ))}
            </div>
          </nav>
        </div>
      </section>
    </>
  );
}
