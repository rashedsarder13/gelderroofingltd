import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { photos } from "@/lib/photos";
import { business } from "@/lib/site";

export function About() {
  const facts = [
    { term: "Company", value: business.name },
    { term: "Registered in", value: "England & Wales" },
    {
      term: "Company number",
      value: (
        <a
          href={business.companiesHouseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="-my-3 inline-flex items-center gap-1 py-3 underline decoration-ink-300 underline-offset-4 hover:text-copper-700 hover:decoration-copper-600"
        >
          {business.companyNumber}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">(view on Companies House, opens in a new tab)</span>
        </a>
      ),
    },
    { term: "Incorporated", value: `June ${business.incorporatedYear}` },
    { term: "Based in", value: `${business.locality}, ${business.region}` },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="overflow-hidden bg-sand-100 py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Image composition */}
        <div className="relative pb-16 sm:pr-16 lg:pb-20">
          <div className="reveal relative aspect-[4/5] overflow-hidden sm:aspect-[5/6]">
            <Image
              src={photos.stoneCottageSlate.src}
              alt={photos.stoneCottageSlate.alt}
              fill
              quality={70}
              placeholder="blur"
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover object-[50%_center]"
            />
          </div>
          <div className="reveal absolute right-0 bottom-0 w-[52%] border-[6px] border-sand-100 sm:w-[46%]">
            <div className="relative aspect-square">
              <Image
                src={photos.darkRoofTiles.src}
                alt={photos.darkRoofTiles.alt}
                fill
                quality={70}
                placeholder="blur"
                sizes="(min-width: 1024px) 260px, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div aria-hidden="true" className="absolute top-8 -left-5 h-28 w-1.5 bg-copper-500 sm:-left-8" />
          <p className="absolute bottom-0 left-0 max-w-[44%] text-xs leading-snug text-ink-500">
            Illustrative photography
          </p>
        </div>

        {/* Copy */}
        <div>
          <p className="eyebrow text-copper-700">About {business.name}</p>
          <h2
            id="about-title"
            className="display reveal mt-5 text-4xl leading-[1.02] font-extrabold text-ink-900 sm:text-5xl"
          >
            A {business.locality} roofing company that takes the work seriously.
          </h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink-600">
            <p>
              {business.name} is a roofing company based in {business.locality}, {business.region},
              and a limited company registered in England and Wales.
            </p>
            <p>
              A good roof is easy to forget about, and that&apos;s exactly how it should be. Done right,
              it keeps the weather out and protects the structure of your home for years. Done
              poorly, the problems are costly and often hidden until it&apos;s too late.
            </p>
            <p>
              That&apos;s why the focus is on doing the job properly: understanding what your roof
              actually needs, explaining it clearly, and finishing the work to a standard you&apos;re
              happy with.
            </p>
          </div>

          <dl className="mt-10 border-t border-ink-900/10 text-[0.95rem]">
            {facts.map((f) => (
              <div
                key={f.term}
                className="grid grid-cols-[9.5rem_1fr] gap-4 border-b border-ink-900/10 py-3.5 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="text-ink-500">{f.term}</dt>
                <dd className="font-semibold text-ink-900">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
