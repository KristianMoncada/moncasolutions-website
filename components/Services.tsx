import { services } from "@/lib/site";
import { Check, ServiceIcon } from "./Icons";
import { SectionHeading } from "./ui";

export default function Services() {
  return (
    <section id="services" className="border-t border-white/10 bg-navy-dark/40 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="What we do"
          title="Three ways we help you grow"
          intro="Pick one service or combine them. Everything is built around your business, your customers and your budget."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="group flex flex-col rounded-3xl border border-white/10 bg-navy-light/50 p-8 transition hover:-translate-y-1 hover:border-volt/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-volt/10 text-volt ring-1 ring-volt/30 transition group-hover:bg-volt group-hover:text-navy">
                <ServiceIcon name={s.icon} />
              </div>
              <h3 className="mt-6 font-display text-lg">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-brand">{s.summary}</p>
              <ul className="mt-6 space-y-3 text-sm text-white/85">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
