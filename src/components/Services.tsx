"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowRight, Check, Info, X } from "lucide-react";

import { services, type Service } from "@/lib/content";
import { selectServiceInForm } from "@/lib/events";

export function Services() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Service | null>(null);

  const open = (s: Service) => {
    setActive(s);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  const enquire = (s: Service) => {
    close();
    selectServiceInForm(s.id);
  };

  return (
    <section id="services" aria-labelledby="services-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-copper-700">Roofing services</p>
            <h2
              id="services-title"
              className="display reveal mt-5 text-4xl leading-[1.02] font-extrabold text-ink-900 sm:text-5xl"
            >
              From a single slipped tile to a complete new roof.
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-ink-600">
            Not sure what your roof needs? Describe the problem and we&apos;ll advise on the right
            approach.
          </p>
        </div>

        <p className="mt-10 flex items-start gap-3 rounded-[3px] border border-dashed border-copper-600/40 bg-copper-300/10 px-4 py-3 text-sm text-ink-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper-700" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-ink-800">Preview note:</strong> this service list is
            a starting point and will be confirmed with Gelder Roofing Ltd before the site goes live.
          </span>
        </p>

        <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.id} className="reveal">
              <article className="group flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => open(s)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-sand-100 text-left"
                  aria-label={`Learn more about ${s.title}`}
                >
                  <Image
                    src={s.photo.src}
                    alt={s.photo.alt}
                    fill
                    quality={70}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.05]"
                  />
                  <span className="absolute inset-0 bg-ink-950/0 transition-colors duration-500 group-hover:bg-ink-950/15" />
                  <span className="display absolute top-0 left-0 bg-ink-950 px-3.5 py-2 text-sm font-bold text-copper-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </button>
                <div className="flex flex-1 flex-col border-b border-ink-900/10 pt-6 pb-7">
                  <h3 className="display text-2xl font-bold text-ink-900">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-600">{s.summary}</p>
                  <button
                    type="button"
                    onClick={() => open(s)}
                    className="link-arrow mt-3 min-h-11 self-start text-ink-900 hover:text-copper-700"
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="service-dialog-title"
        onClick={(e) => e.target === dialogRef.current && close()}
        onClose={() => setActive(null)}
        className="m-auto max-h-[92dvh] w-[min(56rem,calc(100%-1.5rem))] overflow-hidden bg-white p-0 text-ink-800 shadow-2xl"
      >
        {active && (
          <div className="grid max-h-[92dvh] overflow-y-auto md:grid-cols-[1fr_1.15fr]">
            <div className="relative aspect-[16/10] md:aspect-auto">
              <Image
                src={active.photo.src}
                alt={active.photo.alt}
                fill
                quality={70}
                sizes="(min-width: 768px) 420px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-7 sm:p-10">
              <div className="flex items-start justify-between gap-6">
                <h3 id="service-dialog-title" className="display text-3xl font-extrabold text-ink-900">
                  {active.title}
                </h3>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="-mt-2 -mr-3 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-500 hover:bg-sand-100 hover:text-ink-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-4 leading-relaxed text-ink-600">{active.detail}</p>
              <h4 className="mt-7 text-xs font-semibold tracking-[0.2em] text-ink-500 uppercase">
                Typical work includes
              </h4>
              <ul className="mt-4 space-y-2.5">
                {active.typicalWork.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-ink-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-copper-600" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => enquire(active)} className="btn-primary mt-9 w-full sm:w-auto">
                Ask about {active.title.toLowerCase()} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
