import Image from "next/image";
import Link from "next/link";
import { FOOTER_RANGES, NAV, SITE } from "@/lib/site";
import { supplierNavItems } from "@/lib/supplier-pages";

export default function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-ink text-steel-300">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-4 gap-y-5 px-3 pt-6 pb-6 sm:gap-x-8 sm:gap-y-8 sm:px-6 sm:pt-12 lg:grid-cols-5 lg:gap-8 lg:pb-16">
        <div className="col-span-2 lg:col-span-1" data-aos="fade-up" data-aos-delay="50" suppressHydrationWarning>
          <Link href="/" className="mb-4 hidden overflow-hidden rounded-full transition-opacity hover:opacity-95 lg:inline-block">
            <Image src="/ss-metals-logo-new.png" alt={`${SITE.name} Logo`} width={160} height={160} className="h-16 w-16 rounded-full object-contain sm:h-20 sm:w-20" />
          </Link>
          <p className="hidden text-sm leading-relaxed text-steel-400 lg:block">
            Building quality stainless steel products and supplying the materials industry depends on. Trusted partnerships, reliable service and nearly four decades of experience from Moradabad.
          </p>
        </div>

        <div className="col-span-1" data-aos="fade-up" data-aos-delay="100" suppressHydrationWarning>
          <h4 className="font-display text-sm font-semibold text-white sm:text-base">Quick links</h4>
          <ul className="mt-2 space-y-0.5 text-sm sm:mt-3 sm:space-y-1">
            {NAV.map((item) => <li key={`${item.label}-${item.href}`}><Link href={item.href} className="inline-flex min-h-7 items-center transition-colors hover:text-white lg:min-h-8">{item.label}</Link></li>)}
            <li><Link href="/products" className="inline-flex min-h-7 items-center transition-colors hover:text-white lg:min-h-8">Products</Link></li>
            <li><Link href="/supplier" className="inline-flex min-h-7 items-center transition-colors hover:text-white lg:min-h-8">Supplier</Link></li>
            <li><Link href="/faq" className="inline-flex min-h-7 items-center transition-colors hover:text-white lg:min-h-8">FAQs</Link></li>
          </ul>
        </div>

        <div className="col-span-1" data-aos="fade-up" data-aos-delay="150" suppressHydrationWarning>
          <h4 className="font-display text-sm font-semibold text-white sm:text-base">Manufactured ranges</h4>
          <ul className="mt-2 space-y-0.5 text-sm sm:mt-3 sm:space-y-1">
            {FOOTER_RANGES.map((range) => <li key={range}><Link href={`/products?category=${encodeURIComponent(range)}`} className="inline-flex min-h-7 items-center leading-snug transition-colors hover:text-white lg:min-h-8">{range}</Link></li>)}
          </ul>
        </div>

        <div className="col-span-1" data-aos="fade-up" data-aos-delay="200" suppressHydrationWarning>
          <h4 className="font-display text-sm font-semibold text-white sm:text-base">Supplier lines</h4>
          <ul className="mt-2 space-y-0.5 text-sm sm:mt-3 sm:space-y-1">
            {supplierNavItems.map((item) => <li key={item.slug}><Link href={`/supplier/${item.slug}`} className="inline-flex min-h-7 items-center transition-colors hover:text-white lg:min-h-8">{item.label}</Link></li>)}
          </ul>
        </div>

        <div className="col-span-1 border-t border-white/10 pt-4 text-xs leading-relaxed sm:pt-6 sm:text-sm lg:border-0 lg:pt-0" data-aos="fade-up" data-aos-delay="250" suppressHydrationWarning>
          <h4 className="font-display text-sm font-semibold text-white sm:text-base">Office &amp; Works</h4>
          <div className="mt-2 grid gap-3 leading-relaxed sm:mt-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1">
            <div><p className="font-semibold text-white">Office:</p><p>{SITE.officeAddress}</p></div>
            <div><p className="font-semibold text-white">Works:</p><p>{SITE.worksAddress}</p></div>
          </div>
          <div className="mt-2 flex flex-col items-start sm:mt-3 sm:flex-row sm:flex-wrap sm:gap-x-4">
            <a href="tel:+919410480440" className="inline-flex min-h-7 items-center transition-colors hover:text-white lg:min-h-8">+91 9410480440</a>
            <a href={`mailto:${SITE.email}`} className="inline-flex min-h-7 items-center break-all transition-colors hover:text-white lg:min-h-8">{SITE.email}</a>
          </div>
          <p className="mt-1 text-xs text-steel-400">{SITE.proprietor}</p>
          <Link href="/contact" className="btn btn-dark-outline mt-3 w-full justify-center !py-2 text-center sm:mt-4 sm:w-auto">Send enquiry</Link>
        </div>
      </div>
      <div className="border-t border-white/10 px-3 pt-3 pb-12 text-center text-xs text-steel-400 sm:px-6 sm:pt-4 sm:pb-8">
        <a className="mb-2 inline-flex min-h-8 items-center font-semibold text-white transition-colors hover:underline sm:mb-3" href="#top">Back to top</a>
        <p>© 2026 {SITE.name}. All rights reserved. Moradabad, India.</p>
      </div>
    </footer>
  );
}
