import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { photos } from "@/lib/photos";
import { business } from "@/lib/site";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-ink-950">
      <Image
        src={photos.darkTilePattern.src}
        alt=""
        fill
        quality={70}
        placeholder="blur"
        sizes="100vw"
        className="-z-10 object-cover opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 w-1.5 bg-copper-500" />

      <div className="container-x flex flex-col gap-10 py-20 sm:py-28 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2
            id="cta-title"
            className="display reveal text-4xl leading-[1.02] font-extrabold text-white sm:text-6xl"
          >
            Need help with <span className="text-copper-400">your roof?</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Get in touch with {business.name} to discuss your roofing project and request a quote.
          </p>
        </div>
        <a href="#contact" className="btn-primary h-16 shrink-0 self-start px-9 text-lg lg:self-center">
          Contact Us Today <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
