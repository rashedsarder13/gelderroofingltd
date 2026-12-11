import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { business } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { FacebookIcon } from "./FacebookIcon";

const steps = [
  { title: "Send your enquiry", body: "Use the form to tell us about your roof and the work you need." },
  { title: "We get back to you", body: "We'll be in touch to talk it through and arrange to take a look if needed." },
  { title: "Receive your quote", body: "You'll get a clear quote for the work so you can decide with confidence." },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-sand-50 py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-copper-700">Contact</p>
          <h2
            id="contact-title"
            className="display mt-5 text-4xl leading-[1.02] font-extrabold text-ink-900 sm:text-5xl"
          >
            Let&apos;s talk about your roof.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-600">
            Whether it&apos;s a repair you&apos;ve been putting off or a bigger project you&apos;re
            planning, get in touch and we&apos;ll be happy to help.
          </p>

          <ul className="mt-10 space-y-px">
            {business.phone && (
              <li>
                <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="group flex items-center gap-4 bg-white p-5 hover:bg-sand-100">
                  <Phone className="h-5 w-5 text-copper-600" aria-hidden="true" />
                  <span>
                    <span className="block text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">Call</span>
                    <span className="font-semibold text-ink-900">{business.phone}</span>
                  </span>
                </a>
              </li>
            )}
            {business.email && (
              <li>
                <a href={`mailto:${business.email}`} className="group flex items-center gap-4 bg-white p-5 hover:bg-sand-100">
                  <Mail className="h-5 w-5 text-copper-600" aria-hidden="true" />
                  <span>
                    <span className="block text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">Email</span>
                    <span className="font-semibold text-ink-900">{business.email}</span>
                  </span>
                </a>
              </li>
            )}
            <li>
              <a
                href={business.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 bg-white p-5 transition-colors hover:bg-sand-100"
              >
                <span className="flex h-11 w-11 items-center justify-center bg-ink-900 text-white">
                  <FacebookIcon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="block text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">Facebook</span>
                  <span className="font-semibold text-ink-900">Message {business.name}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-copper-600" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li className="flex items-center gap-4 bg-white p-5">
              <span className="flex h-11 w-11 items-center justify-center bg-ink-900 text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">Based in</span>
                <span className="font-semibold text-ink-900">
                  {business.locality}, {business.region}
                </span>
              </span>
            </li>
          </ul>

          <div className="mt-12">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-ink-500 uppercase">What happens next</h3>
            <ol className="mt-6 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
                  <span className="display flex h-10 w-10 items-center justify-center border border-copper-600/40 text-sm font-bold text-copper-700">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink-900">{s.title}</span>
                    <span className="mt-1 block text-ink-600">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
