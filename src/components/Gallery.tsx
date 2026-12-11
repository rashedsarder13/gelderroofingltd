"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Info, X } from "lucide-react";

import { galleryItems } from "@/lib/content";
import { business } from "@/lib/site";
import { FacebookIcon } from "./FacebookIcon";

export function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const count = galleryItems.length;

  const openAt = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  // Basic swipe support in the lightbox.
  const touchX = useRef<number | null>(null);

  const current = index === null ? null : galleryItems[index];

  return (
    <section id="work" aria-labelledby="work-title" className="bg-ink-950 py-24 text-white sm:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-copper-400">Our work</p>
            <h2
              id="work-title"
              className="display reveal mt-5 text-4xl leading-[1.02] font-extrabold sm:text-5xl"
            >
              Roofing done properly, from the battens to the ridge.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="flex items-start gap-3 border-l-2 border-copper-500 pl-4 text-sm leading-relaxed text-white/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-white">Project gallery coming soon.</strong>{" "}
                The photographs shown here are illustrative roofing images, not {business.name}{" "}
                projects. They will be replaced with photos of the team&apos;s own work.
              </span>
            </p>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-flow-dense sm:auto-rows-[15rem] sm:grid-cols-2 lg:auto-rows-[17rem] lg:grid-cols-3">
          {galleryItems.map((item, i) => (
            <li key={item.photo.alt} className={`reveal ${item.tall ? "sm:row-span-2" : ""}`}>
              <button
                type="button"
                onClick={() => openAt(i)}
                className="group relative block h-full w-full overflow-hidden bg-ink-800 text-left"
                aria-label={`View larger: ${item.caption}`}
              >
                <div className={`relative h-full ${item.tall ? "aspect-[4/5]" : "aspect-[4/3]"} sm:aspect-auto`}>
                  <Image
                    src={item.photo.src}
                    alt={item.photo.alt}
                    fill
                    quality={70}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.06]"
                  />
                </div>
                <span className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/0 to-ink-950/0 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <span className="text-[0.95rem] font-medium text-white">{item.caption}</span>
                  <span className="flex h-10 w-10 shrink-0 translate-y-2 items-center justify-center rounded-full bg-white text-ink-900 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-start gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-white/70">Follow {business.name} on Facebook for news and updates.</p>
          <a
            href={business.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-light"
          >
            <FacebookIcon className="h-4 w-4" /> Visit us on Facebook
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        onClick={(e) => e.target === dialogRef.current && close()}
        onClose={() => setIndex(null)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0"
      >
        {current && index !== null && (
          <div
            className="flex h-full flex-col"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
              <span className="text-sm tabular-nums text-white/70" aria-live="polite">
                {index + 1} / {count}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close image viewer"
                autoFocus
                className="inline-flex h-12 w-12 items-center justify-center rounded-full hover:bg-white/10"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div
              className="relative flex-1"
              onClick={(e) => e.target === e.currentTarget && close()}
            >
              <Image
                key={current.photo.alt}
                src={current.photo.src}
                alt={current.photo.alt}
                fill
                quality={80}
                sizes="100vw"
                className="object-contain px-2 sm:px-20"
              />
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="absolute top-1/2 left-2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/60 text-white hover:bg-ink-950 sm:left-4"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className="absolute top-1/2 right-2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/60 text-white hover:bg-ink-950 sm:right-4"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <div className="px-4 py-4 text-center sm:px-6">
              <p className="font-medium text-white">{current.caption}</p>
              <p className="mt-1 text-xs text-white/50">
                Illustrative image · Photo: {current.photo.credit}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
