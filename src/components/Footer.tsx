import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { business, navLinks } from "@/lib/site";
import { FacebookIcon } from "./FacebookIcon";
import { Logo } from "./Logo";

async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="bg-ink-950 pb-24 text-white/70 md:pb-0">
      <div className="container-x grid gap-12 border-b border-white/10 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed">
            Roofing services in {business.locality}, {business.region}. Get in touch to discuss your
            roofing requirements and request a quote.
          </p>
          <a
            href={business.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${business.name} on Facebook (opens in a new tab)`}
            className="mt-7 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-copper-500 hover:bg-copper-500 hover:text-ink-950"
          >
            <FacebookIcon className="h-5 w-5" />
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Quick links</h2>
          <ul className="mt-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-2.5 transition-colors hover:text-copper-400">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="inline-block py-2.5 transition-colors hover:text-copper-400">
                Request a Free Quote
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Get in touch</h2>
          <ul className="mt-4 space-y-1">
            {business.phone && (
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-copper-400" aria-hidden="true" />
                <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="inline-flex min-h-11 items-center hover:text-white">
                  {business.phone}
                </a>
              </li>
            )}
            {business.email && (
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-copper-400" aria-hidden="true" />
                <a href={`mailto:${business.email}`} className="inline-flex min-h-11 items-center hover:text-white">
                  {business.email}
                </a>
              </li>
            )}
            <li className="flex items-center gap-3">
              <FacebookIcon className="h-4 w-4 text-copper-400" />
              <a
                href={business.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 hover:text-white"
              >
                Facebook <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3">
              <MapPin className="h-4 w-4 text-copper-400" aria-hidden="true" />
              {business.locality}, {business.region}
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col gap-3 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <CurrentYear /> {business.name}. Registered in England &amp; Wales, company no.{" "}
          {business.companyNumber}.
        </p>
        <p className="text-white/45">Illustrative photography via Unsplash.</p>
      </div>
    </footer>
  );
}
