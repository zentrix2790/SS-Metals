import type { Metadata } from "next";
import { Suspense } from "react";
import { Building2, ExternalLink, Factory, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import ContactFormFromQuery from "@/components/ContactFormFromQuery";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Enquiry & Contact" };

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4275.283955109856!2d78.7458092!3d28.787674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390afd178307073f%3A0xc5860a89ebc02066!2sSS%20METALS!5e0!3m2!1sen!2sin!4v1791954183413!5m2!1sen!2sin";

const GOOGLE_MAPS_DIRECT_URL =
  "https://www.google.com/maps/place/SS+METALS/@28.787674,78.7458092,17z/data=!3m1!4b1!4m6!3m5!1s0x390afd178307073f:0xc5860a89ebc02066!8m2!3d28.787674!4d78.7458092!16s%2Fg%2F11w43p0w1_";

export default function ContactPage() {
  return (
    <>
      <section className="bg-ink text-white overflow-hidden">
        <div className="wrap py-14 sm:py-16" data-aos="fade-down">
          <h1 className="h-page">Contact</h1>
          <p className="mt-4 max-w-2xl text-lg text-steel-200">
            Tell us what you need. We reply with specifications, pricing and dispatch time.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <Suspense fallback={<ContactForm />}>
              <ContactFormFromQuery />
            </Suspense>
          </div>
          <aside aria-label="Contact information" className="min-w-0 overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-lg shadow-ink/5 lg:sticky lg:top-36">
            <section className="border-b-4 border-brass bg-ink px-6 py-6 text-white">
              <h2 className="font-display text-3xl font-semibold">Get in touch</h2>
              <p className="mt-4 text-sm text-steel-200">{SITE.proprietor}</p>
              <a href="tel:+919410480440" className="inline-flex min-h-11 items-center gap-3 rounded text-xl font-semibold tracking-tight hover:underline focus-visible:outline-brass">
                <Phone aria-hidden="true" className="size-5 text-brass" />
                +91 9410480440
              </a>
              <div className="border-t border-white/15 pt-1">
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 max-w-full items-center gap-3 rounded text-sm text-steel-100 hover:underline focus-visible:outline-brass">
                  <Mail aria-hidden="true" className="size-4 shrink-0 text-brass" />
                  <span className="break-all">{SITE.email}</span>
                </a>
              </div>
            </section>
            <section className="px-6 py-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Office &amp; Works</h2>
              <dl className="mt-4 divide-y divide-steel-200">
                {[
                  { label: "Office", address: SITE.officeAddress, Icon: Building2 },
                  { label: "Works", address: SITE.worksAddress, Icon: Factory },
                ].map(({ label, address, Icon }) => (
                  <div key={label} className="grid grid-cols-[2.25rem_1fr] gap-x-3 py-4 first:pt-0 last:pb-0">
                    <dt className="col-span-2 grid grid-cols-subgrid items-center font-semibold text-ink">
                      <span className="grid size-9 place-items-center rounded-lg bg-brass-light text-brass-dark">
                        <Icon aria-hidden="true" className="size-[18px]" />
                      </span>
                      {label}
                    </dt>
                    <dd className="col-start-2 text-sm leading-relaxed text-steel-700">{address}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <div className="border-t border-steel-200 bg-steel-50 p-4">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full justify-start rounded-lg">
                <MessageCircle aria-hidden="true" className="size-5" />
                Chat on WhatsApp
                <ExternalLink aria-hidden="true" className="ml-auto size-4" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="visit-heading" className="border-t border-steel-200 bg-white py-12 sm:py-16">
        <div className="wrap">
          <div className="grid overflow-hidden rounded-2xl border border-steel-200 shadow-lg shadow-ink/10 lg:grid-cols-[minmax(18rem,1fr)_2fr]">
            <div className="border-t-4 border-brass bg-ink px-6 py-7 text-white sm:p-8">
              <h2 id="visit-heading" className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Visit our works &amp; office
              </h2>
              <div className="mt-6 divide-y divide-white/15">
                {[
                  { label: "Works", address: SITE.worksAddress, destination: "28.787674,78.7458092" },
                  { label: "Office", address: SITE.officeAddress, destination: SITE.officeAddress },
                ].map(({ label, address, destination }) => (
                  <div key={label} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-xl font-semibold">{label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-steel-200">{address}</p>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-brass underline-offset-4 hover:underline focus-visible:outline-brass"
                    >
                      Directions to {label.toLowerCase()}
                      <ExternalLink aria-hidden="true" className="size-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <figure className="flex min-w-0 flex-col bg-steel-50">
              <iframe
                src={MAP_EMBED_SRC}
                title="Map showing the SS Metals works in Moradabad"
                width="100%"
                height="420"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-80 w-full flex-1 basis-auto border-0 lg:min-h-96"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-x-4 border-t border-steel-200 bg-white px-5 py-1 text-sm">
                <span className="inline-flex items-center gap-2 py-2 font-semibold text-ink">
                  <MapPin aria-hidden="true" className="size-4 text-brass-dark" />
                  Works · Moradabad
                </span>
                <a href={GOOGLE_MAPS_DIRECT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded text-brand hover:underline">
                  Open in Google Maps <ExternalLink aria-hidden="true" className="size-3.5" />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
