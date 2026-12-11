import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";

import { photos } from "@/lib/photos";
import { business } from "@/lib/site";

const facts = [
  { label: "Based in", value: `${business.locality}, ${business.region}` },
  { label: "Registered company", value: `No. ${business.companyNumber}` },
  { label: "Incorporated", value: business.incorporatedYear },
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink-950">
      <div className="absolute inset-0 -z-10">
        <Image
          src={photos.hero.src}
          alt=""
          fill
          preload
          fetchPriority="high"
          quality={80}
          placeholder="blur"
          sizes="100vw"
          className="hero-zoom object-cover object-[46%_center] sm:object-[60%_center] lg:object-[70%_center]"
        />
        {/* Legibility overlays: strong on the left/bottom where text sits, light over the roofers */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30 lg:bg-gradient-to-r lg:from-ink-950 lg:via-ink-950/80 lg:to-ink-950/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="container-x flex min-h-[100svh] flex-col justify-end pt-32 pb-10 lg:min-h-[max(46rem,100svh)] lg:justify-center lg:pb-32">
        <div className="max-w-2xl">
          <p className="eyebrow hero-in text-copper-400">Roofing contractor · {business.locality}</p>
          <h1
            id="hero-title"
            className="display hero-in mt-6 text-[2.75rem] leading-[0.98] font-extrabold text-white [animation-delay:120ms] sm:text-6xl lg:text-[5.25rem]"
          >
            Reliable roofing solutions you can{" "}
            <span className="text-copper-400">count on.</span>
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:240ms] sm:text-xl">
            Professional roofing services with quality workmanship and attention to detail. Get in
            touch with {business.name} to discuss your roofing requirements.
          </p>
          <div className="hero-in mt-9 flex flex-col gap-3 [animation-delay:360ms] sm:flex-row">
            <a href="#contact" className="btn-primary h-14 px-7 text-base">
              Request a Free Quote <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#services" className="btn-ghost-light h-14 px-7 text-base">
              Explore Our Services
            </a>
          </div>
        </div>

        {/* Verified company facts */}
        <dl className="hero-in mt-14 grid grid-cols-1 border-t border-white/15 [animation-delay:500ms] sm:grid-cols-3 lg:absolute lg:inset-x-8 lg:bottom-0 lg:mx-auto lg:max-w-[1176px]">
          {facts.map((f) => (
            <div
              key={f.label}
              className="flex items-baseline justify-between gap-4 border-b border-white/10 py-4 sm:block sm:border-b-0 sm:border-l sm:py-6 sm:pl-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-white/50 uppercase">
                {f.label}
              </dt>
              <dd className="display text-base font-bold text-white sm:mt-1.5 sm:text-xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#approach"
        aria-label="Scroll to next section"
        className="absolute right-8 bottom-10 hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white/80 transition hover:border-white/60 hover:text-white xl:flex"
      >
        <ArrowDown className="h-5 w-5" />
      </a>
    </section>
  );
}
