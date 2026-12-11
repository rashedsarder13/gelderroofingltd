import { business } from "@/lib/site";

const principles = [
  {
    title: "A professional approach",
    body: "Turning up when agreed, keeping the site safe and tidy, and treating your home with respect while the work is done.",
  },
  {
    title: "Quality workmanship",
    body: "A roof is only as good as the way it's put together. Proper preparation and sound methods matter more than speed.",
  },
  {
    title: "Attention to detail",
    body: "The flashings, the ridge, the verges and the gutters. The small details are what keep the weather out for years.",
  },
  {
    title: "Reliable communication",
    body: "Clear answers to your questions, an honest view of what your roof actually needs, and updates as the job goes on.",
  },
  {
    title: "Local service",
    body: `Based in ${business.locality}, and familiar with the stone, slate and tiled roofs found on homes across ${business.region}.`,
  },
];

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="bg-sand-50 py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-copper-700">How we work</p>
            <h2
              id="approach-title"
              className="display reveal mt-5 text-4xl leading-[1.02] font-extrabold text-ink-900 sm:text-5xl"
            >
              Your roof protects everything beneath it.
            </h2>
            <p className="reveal mt-6 max-w-md text-lg leading-relaxed text-ink-600">
              That&apos;s why choosing a roofer matters. These are the standards {business.name}{" "}
              works to on every job, large or small.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {principles.map((item, i) => (
            <li
              key={item.title}
              className="reveal group grid grid-cols-[auto_1fr] gap-x-6 border-t border-ink-900/10 py-8 last:border-b sm:gap-x-10 sm:py-10"
            >
              <span className="display pt-1 text-sm font-bold text-copper-600 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="display text-2xl font-bold text-ink-900 sm:text-[1.7rem]">{item.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-ink-600">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
