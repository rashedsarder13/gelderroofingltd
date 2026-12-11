"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

import { business } from "@/lib/site";
import { FacebookIcon } from "./FacebookIcon";

/** Sticky contact bar on small screens, shown once the visitor scrolls past the hero. */
export function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    let pastHero = false;
    let atContact = false;
    const sync = () => setVisible(pastHero && !atContact);

    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.6;
      sync();
    };
    const io = new IntersectionObserver(([entry]) => {
      atContact = entry.isIntersecting;
      sync();
    });
    if (contact) io.observe(contact);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 ease-out-quart md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex gap-3">
        <a href="#contact" className="btn-primary h-12 flex-1">
          Request a Free Quote <ArrowRight className="h-4 w-4" />
        </a>
        <a
          href={business.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message us on Facebook (opens in a new tab)"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] border border-white/25 text-white"
        >
          <FacebookIcon className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
