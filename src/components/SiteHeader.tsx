import { Mail, MapPin, Phone } from "lucide-react";
import MainNav from "@/components/MainNav";
import { SITE } from "@/lib/site";

export default function SiteHeader() {
  return (
    <>
      {/* Sticky header: Stays pinned at top on both mobile and desktop */}
      <header className="sticky top-0 inset-x-0 z-50 w-full bg-white shadow-xs">
        {/* Topbar: Contact & Address */}
        <div className="border-b border-white/10 bg-ink text-xs sm:text-[13px] text-steel-200">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-3 py-1.5 max-sm:text-[11px] sm:py-2 sm:px-6 lg:px-8">
            {/* Left: Phone numbers */}
            <div className="flex items-center gap-x-3 sm:gap-x-4 whitespace-nowrap">
              <a
                href="tel:+919410480440"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Phone className="hidden h-3.5 w-3.5 text-brass min-[360px]:block" />
                <span>+91 9410480440</span>
              </a>
            </div>

            {/* Right: Email and Address */}
            <div className="flex shrink-0 items-center gap-x-3 sm:gap-x-4 whitespace-nowrap">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="hidden h-3.5 w-3.5 text-brass min-[360px]:block" />
                <span>{SITE.email}</span>
              </a>
              <span className="hidden lg:inline text-white/20">|</span>
              <span className="hidden lg:inline-flex items-center gap-1.5 text-steel-400">
                <MapPin className="hidden h-3.5 w-3.5 text-brass min-[360px]:block" />
                <span>Office: {SITE.officeAddressShort}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <MainNav />
      </header>
    </>
  );
}
