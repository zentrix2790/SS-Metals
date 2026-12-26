import type { Metadata } from "next";
import Link from "next/link";
import ImagePreview from "@/components/ImagePreview";
import { ArrowDown, ArrowRight, ClipboardCheck, Factory, MapPin, PackageCheck, Settings2 } from "lucide-react";
import SmartImage from "@/components/SmartImage";
import { INFRA, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Infrastructure & Plant",
  description: "Explore the infrastructure, materials and manufacturing capabilities behind SS Metals in Moradabad.",
};

const capabilities = [
  { title: "Manufacturing", description: "Dedicated facilities for stainless steel production.", Icon: Settings2 },
  { title: "Material processing", description: "Processing capabilities for a wide range of customer needs.", Icon: Factory },
  { title: "Quality focused", description: "Careful attention to material, finish and product requirements.", Icon: ClipboardCheck },
  { title: "Order dispatch", description: "Organised handling and preparation for customer orders.", Icon: PackageCheck },
];

export default function InfrastructurePage() {
  return (
    <>
      <section className="relative isolate min-h-[400px] overflow-hidden bg-ink text-white sm:min-h-[450px] lg:min-h-[490px]">
        <SmartImage priority sizes="100vw" src="/about/plant-overview.webp" alt="Stainless steel production facility" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
        <div className="wrap flex min-h-[400px] items-center py-10 sm:min-h-[450px] sm:py-12 lg:min-h-[490px]">
          <div className="max-w-2xl" data-aos="fade-up">
            <span className="inline-flex items-center gap-2 border-l-2 border-brass pl-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              <Factory aria-hidden="true" className="size-4" /> Infrastructure · Moradabad
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[.98] tracking-tight sm:text-5xl lg:text-6xl">
              Made for <span className="text-brass">making.</span>
              <span className="mt-2 block text-white">Built on experience.</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
              Stainless steel manufacturing and material supply, supported by decades of industry experience.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="#facility-gallery" className="btn btn-brass">Explore our facilities <ArrowDown aria-hidden="true" className="size-4" /></Link>
              <Link href="/contact" className="btn btn-dark-outline">Arrange a visit</Link>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="h-1 bg-gradient-to-r from-brand via-brass to-brand" />
      </section>

      <section aria-label="Our capabilities" className="relative z-10 bg-steel-50 py-10 sm:py-14">
        <div className="wrap">
          <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between" data-aos="fade-up">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brass-dark">How we work</span>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Built around your requirements</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-steel-700">From material preparation to dispatch, each step is handled with care.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ title, description, Icon }, index) => (
              <article key={title} className="group relative flex min-h-52 flex-col overflow-hidden rounded-xl border border-steel-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brass/60 hover:shadow-lg sm:p-6" data-aos="fade-up" data-aos-delay={index * 70}>
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brass to-brass-dark transition-transform duration-300 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-brass-light text-brass-dark transition duration-300 group-hover:bg-ink group-hover:text-brass"><Icon aria-hidden="true" className="size-5" /></span>
                  <span className="font-display text-sm font-semibold tracking-[0.12em] text-steel-400">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink sm:text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-700">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="facility-gallery" className="section bg-steel-50">
        <div className="wrap">
          <header className="mb-8 flex flex-col gap-5 border-b border-steel-200 pb-7 sm:flex-row sm:items-end sm:justify-between" data-aos="fade-up">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brass-dark">Inside SS Metals</span>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">Our plant, materials &amp; capabilities</h2>
              <p className="mt-3 text-sm leading-relaxed text-steel-700 sm:text-base">See our facility overview and explore some of the materials we work with.</p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-steel-700"><MapPin aria-hidden="true" className="size-4 text-brass-dark" />{SITE.worksAddressShort}</div>
          </header>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INFRA.map((image, index) => (
              <figure key={image.src} data-aos="fade-up" data-aos-delay={(index % 3) * 70} className="group overflow-hidden rounded-xl border border-steel-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brass/60 hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden bg-steel-100">
                  <SmartImage src={image.src} alt={image.caption} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-ink/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    {index === 0 ? "Plant overview" : "Materials"}
                  </span>
                  <ImagePreview src={image.src} label={image.caption} />
                </div>
                <figcaption className="min-h-[5.25rem] border-t-2 border-brass px-4 py-4 sm:px-5">
                  <h3 className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">{image.caption}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="wrap">
          <div className="relative isolate overflow-hidden rounded-2xl bg-ink px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12" data-aos="fade-up">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_90%_0%,rgba(223,170,115,0.22),transparent_40%)]" />
            <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Come see us</span>
                <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">See our work up close.</h2>
                <p className="mt-3 text-sm leading-relaxed text-steel-200 sm:text-base">Talk with our team about your requirements or plan a visit to our works.</p>
              </div>
              <Link href="/contact" className="btn btn-brass shrink-0">Contact our team <ArrowRight aria-hidden="true" className="size-4" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
