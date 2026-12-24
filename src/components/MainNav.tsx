"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

function MainNavContent({ isUrgent }: { isUrgent: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      const origOverflow = document.body.style.overflow;
      const origTouchAction = document.body.style.touchAction;
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";

      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      window.addEventListener("keydown", handleKey);

      return () => {
        document.body.style.overflow = origOverflow;
        document.body.style.touchAction = origTouchAction;
        window.removeEventListener("keydown", handleKey);
      };
    }
  }, [open]);

  const active = (href: string) => {
    if (href === "/") return path === "/";
    if (href.includes("?")) {
      const [hPath, hQuery] = href.split("?");
      if (path !== hPath) return false;
      if (hQuery.includes("urgent")) {
        return isUrgent;
      }
      return false;
    }
    if (href === "/contact") {
      return path === "/contact" && !isUrgent;
    }
    return path.startsWith(href);
  };

  const isProductsActive = path.startsWith("/products");
  const isSupplierActive = path.startsWith("/supplier");

  return (
    <div className="border-b border-steel-200 bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8 lg:py-3.5">
        {/* Left: Brand Logo */}
        <Link href="/" className="flex shrink-0 items-center py-1" onClick={() => setOpen(false)}>
          <Image
            src="/ss-metals-logo-new.png"
            alt={`${SITE.name} Logo`}
            width={160}
            height={160}
            priority
            className="h-11 w-11 sm:h-13 sm:w-13 lg:h-16 lg:w-16 object-contain transition-transform duration-200 hover:scale-105"
          />
        </Link>

        {/* Center: Main Navigation in one clean line */}
        <nav className="hidden items-center gap-1 whitespace-nowrap lg:flex xl:gap-2" aria-label="Main">
          {NAV.slice(0, 2).map((n) => (
            <Link
              key={`${n.label}-${n.href}`}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`rounded-lg px-2.5 py-1.5 text-[15px] font-semibold transition-all duration-150 xl:px-3.5 xl:py-2 ${active(n.href)
                  ? "bg-brand-light text-brand-dark shadow-2xs"
                  : "text-steel-700 hover:bg-steel-100/70 hover:text-brand"
                }`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/products"
            aria-current={isProductsActive ? "page" : undefined}
            className={`rounded-lg px-2.5 py-1.5 text-[15px] font-semibold transition-all duration-150 xl:px-3.5 xl:py-2 ${isProductsActive ? "bg-brand-light text-brand-dark shadow-2xs" : "text-steel-700 hover:bg-steel-100/70 hover:text-brand"}`}
          >
            Utensils
          </Link>
          <Link
            href="/supplier"
            aria-current={isSupplierActive ? "page" : undefined}
            className={`rounded-lg px-2.5 py-1.5 text-[15px] font-semibold transition-all duration-150 xl:px-3.5 xl:py-2 ${isSupplierActive ? "bg-brand-light text-brand-dark shadow-2xs" : "text-steel-700 hover:bg-steel-100/70 hover:text-brand"}`}
          >
            Supplier
          </Link>
          {NAV.slice(2).map((n) => (
            <Link
              key={`${n.label}-${n.href}`}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`rounded-lg px-2.5 py-1.5 text-[15px] font-semibold transition-all duration-150 xl:px-3.5 xl:py-2 ${active(n.href)
                  ? "bg-brand-light text-brand-dark shadow-2xs"
                  : "text-steel-700 hover:bg-steel-100/70 hover:text-brand"
                }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="hidden shrink-0 items-center lg:flex">
          <a
            href="tel:+919410480440"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-light px-4 py-2 text-sm font-semibold text-brand-dark shadow-2xs transition-all duration-200 hover:bg-ink hover:text-white active:scale-[0.98] xl:px-5 xl:py-2.5 xl:text-base"
          >
            <Phone className="h-4 w-4 text-brand-dark transition-colors duration-200 group-hover:text-brass" />
            <span>Call</span>
          </a>
        </div>

        {/* Mobile menu 3-bar icon button */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-steel-300 bg-white text-steel-700 transition hover:bg-steel-50 hover:text-brand focus:outline-hidden lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <>
          {/* Backdrop overlay to blur and darken the background */}
          <div
            className="fixed inset-0 z-30 bg-ink/60 backdrop-blur-md lg:hidden touch-none"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <nav
            id="mobile-nav"
            className="relative z-40 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-steel-200 bg-white shadow-xl touch-pan-y lg:hidden"
            aria-label="Mobile"
          >
            <div className="mx-auto flex w-full max-w-[1440px] flex-col px-4 py-3 pb-12 sm:px-6">
              {/* Mobile Drawer Top Header: Logo & Cut/Close Button */}
              <div className="flex items-center justify-between border-b border-steel-200 pb-3 pt-1">
                <Link href="/" onClick={() => setOpen(false)} className="flex items-center">
                  <Image
                    src="/ss-metals-logo-new.png"
                    alt={`${SITE.name} Logo`}
                    width={96}
                    height={96}
                    className="h-8 w-8 object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-steel-300 bg-steel-50 text-steel-700 transition hover:bg-steel-100 hover:text-ink active:scale-95"
                  aria-label="Close menu"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Primary mobile navigation links */}
              {NAV.slice(0, 2).map((n) => (
                <Link
                  key={`${n.label}-${n.href}`}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-steel-100 py-3 text-base font-medium transition-colors ${active(n.href) ? "font-semibold text-brand" : "text-steel-800 hover:text-brand"
                    }`}
                >
                  {n.label}
                </Link>
              ))}

              <Link
                href="/products"
                onClick={() => setOpen(false)}
                aria-current={isProductsActive ? "page" : undefined}
                className={`border-b border-steel-100 py-3 text-base font-medium transition-colors ${isProductsActive ? "font-semibold text-brand" : "text-steel-800 hover:text-brand"}`}
              >
                Utensils
              </Link>

              <Link
                href="/supplier"
                onClick={() => setOpen(false)}
                aria-current={isSupplierActive ? "page" : undefined}
                className={`border-b border-steel-100 py-3 text-base font-medium transition-colors ${isSupplierActive ? "font-semibold text-brand" : "text-steel-800 hover:text-brand"}`}
              >
                Supplier
              </Link>

              {/* 5. Urgent Requirement, Infrastructure, Contact */}
              {NAV.slice(2).map((n) => (
                <Link
                  key={`${n.label}-${n.href}`}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-steel-100 py-3 text-base font-medium transition-colors ${active(n.href) ? "font-semibold text-brand" : "text-steel-800 hover:text-brand"
                    }`}
                >
                  {n.label}
                </Link>
              ))}

              {/* Action Call Button */}
              <div className="pt-4 pb-2">
                <a
                  href="tel:+919410480440"
                  className="group btn w-full justify-center gap-2 bg-brand-light text-brand-dark shadow-2xs transition-all duration-200 hover:bg-ink hover:text-white"
                >
                  <Phone className="h-4 w-4 text-brand-dark transition-colors duration-200 group-hover:text-brass" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </nav>
        </>
      ) : null}
    </div>
  );
}

function MainNavWithParams() {
  const searchParams = useSearchParams();
  const isUrgent = searchParams.get("type") === "urgent" || searchParams.has("urgent");
  return <MainNavContent isUrgent={isUrgent} />;
}

export default function MainNav() {
  return (
    <Suspense fallback={<MainNavContent isUrgent={false} />}>
      <MainNavWithParams />
    </Suspense>
  );
}
