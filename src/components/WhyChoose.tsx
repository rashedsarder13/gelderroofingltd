import Image from "next/image";
import { Building2, House, MapPin, MessagesSquare } from "lucide-react";

import { photos } from "@/lib/photos";
import { business } from "@/lib/site";

const reasons = [
  {
    icon: MapPin,
    title: `Local to ${business.locality}`,
    body: `A ${business.locality}-based roofing company, so you deal directly with a local business rather than a national call centre.`,
  },
  {
    icon: Building2,
    title: "An established, registered company",
    body: `${business.name} is a limited company on the public Companies House register, first incorporated in ${business.incorporatedYear}.`,
  },
  {
    icon: MessagesSquare,
    title: "Straightforward advice",
    body: "A clear explanation of what your roof needs and what the work involves, in plain English, before anything is agreed.",
  },
  {
    icon: House,
    title: "Respect for your home",
    body: "Careful, tidy working while the job is under way, and the site left clean and clear when it's finished.",
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="bg-white py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative min-h-[22rem] overflow-hidden lg:col-span-5 lg:min-h-0">
          <Image
            src={photos.terracedStreet.src}
            alt={photos.terracedStreet.alt}
            fill
            quality={70}
            placeholder="blur"
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
            <MapPin className="h-6 w-6 text-copper-400" aria-hidden="true" />
            <p className="display mt-3 text-3xl leading-tight font-extrabold">
              Based in {business.locality},<br />
              {business.region}
            </p>
            <p className="mt-2 text-xs text-white/55">Illustrative photography</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow text-copper-700">Why choose us</p>
          <h2
            id="why-title"
            className="display reveal mt-5 max-w-xl text-4xl leading-[1.02] font-extrabold text-ink-900 sm:text-5xl"
          >
            The kind of roofer you&apos;d recommend to a neighbour.
          </h2>

          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, body }) => (
              <li key={title} className="reveal border-t-2 border-ink-900 pt-6">
                <Icon className="h-7 w-7 text-copper-600" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="display mt-5 text-xl font-bold text-ink-900">{title}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-600">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
