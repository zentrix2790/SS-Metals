import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, Box, Cable, CircleDot, Layers3, PackageCheck, Ruler, Shell, Truck, MessagesSquare, MapPinned, SlidersHorizontal } from "lucide-react";
import { SITE } from "@/lib/site";
import { supplierNavItems } from "@/lib/supplier-pages";

export const metadata: Metadata = {
  title: "Stainless Steel Supplier",
  description: "Explore stainless steel coils, sheets, circles, blanks, wire, rods and pipes supplied by SS Metals.",
};

const supplyDetails = [
  { label: "Coil", Icon: Layers3, image: "/images/company-profile/hero-steel-coils-generated.png" },
  { label: "Sheet", Icon: Ruler, image: "/hero/perforated-sheets.jpg" },
  { label: "Circle", Icon: CircleDot, image: "/products/round-bars.jpg" },
  { label: "Blank", Icon: Box, image: "/images/company-profile/automatic-circle-production-illustrative.png" },
  { label: "Wire", Icon: Cable, image: "/hero/flanges.jpg" },
  { label: "Rod", Icon: Shell, image: "/products/round-bars.jpg" },
  { label: "Pipe", Icon: Truck, image: "/hero/pipes-tubes.jpg" },
];

export default function SupplierIndexPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/company-profile/hero-steel-coils-generated.png"
          alt="Stainless steel coils ready for industrial supply"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/95 to-ink/55" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/65 via-transparent to-ink/20" />
        <div className="wrap flex min-h-[380px] items-center py-10 sm:min-h-[430px] sm:py-14 lg:min-h-[460px]">
          <div data-aos="fade-up" className="max-w-3xl">
            <p className="inline-flex items-center gap-2 border-l-2 border-brass pl-3 text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              <PackageCheck aria-hidden="true" className="size-4" />Industrial supply · Moradabad
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              Industrial materials.
              <span className="mt-2 block text-brass">Supplied with confidence.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-steel-200 sm:text-base">
              {SITE.name} supplies stainless steel and industrial metal lines for manufacturers, fabricators and project teams.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#supply-lines" className="btn btn-brass">Explore supply lines <ArrowDown aria-hidden="true" className="size-4" /></Link>
              <Link href="/contact?type=urgent" className="btn btn-dark-outline">Send a requirement</Link>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="h-1 bg-gradient-to-r from-brand via-brass to-brand" />
      </section>

      <section className="bg-steel-50 py-8 sm:py-10">
        <div className="wrap">
          <div className="overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-sm">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Material options", text: "Grades and forms to suit your brief.", Icon: Layers3 },
                { title: "Clear specifications", text: "Share size, grade and quantity.", Icon: SlidersHorizontal },
                { title: "Responsive enquiries", text: "Talk directly with our team.", Icon: MessagesSquare },
                { title: "Moradabad based", text: "Supplying customers from our home base.", Icon: MapPinned },
              ].map(({ title, text, Icon }, index) => (
                <article
                  key={title}
                  className="group relative flex min-h-36 items-start gap-4 border-b border-steel-200 p-5 last:border-b-0 sm:min-h-40 sm:p-6 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
                  data-aos="fade-up"
                  data-aos-delay={index * 60}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brass-light text-brass-dark transition-colors group-hover:bg-ink group-hover:text-brass">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="pt-0.5">
                    <h2 className="font-display text-lg font-semibold leading-tight text-ink">{title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-steel-700">{text}</p>
                  </div>
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand to-brass transition-transform group-hover:scale-x-100" />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="supply-lines" className="section scroll-mt-28 bg-steel-50">
        <div className="wrap">
          <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between" data-aos="fade-up">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass-dark">Browse materials</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Our supply lines</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-steel-700">Choose a category to view available details, common specifications and enquiry options.</p>
          </header>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supplierNavItems.map((item, index) => {
              const detail = supplyDetails[index];
              const Icon = detail?.Icon ?? PackageCheck;
              return (
                <Link
                  key={item.slug}
                  href={`/supplier/${item.slug}`}
                  data-aos="fade-up"
                  data-aos-delay={(index % 3) * 60}
                  className="group relative flex min-h-[19rem] flex-col overflow-hidden rounded-2xl border border-steel-200 bg-ink shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brass/70 hover:shadow-xl"
                >
                  <Image src={detail.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/5" />
                  <div className="relative mt-auto p-5 sm:p-6">
                    <span className="grid size-10 place-items-center rounded-lg border border-white/20 bg-ink/60 text-brass backdrop-blur-sm">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-white">{item.label}</h3>
                    <p className="mt-1 text-sm text-white/75">Grades, sizes and supply details</p>
                    <span className="mt-4 inline-flex items-center gap-2 border-b border-brass pb-1 text-sm font-semibold text-brass">
                      View supply line <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="wrap">
          <div className="flex flex-col gap-6 rounded-2xl bg-ink px-6 py-8 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-9">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Have a specific requirement?</p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Let’s find the right supply line.</h2>
              <p className="mt-2 text-sm leading-relaxed text-steel-200">Send your grade, dimensions and required quantity to our team.</p>
            </div>
            <Link href="/contact?type=urgent" className="btn btn-brass shrink-0">Share requirement <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
