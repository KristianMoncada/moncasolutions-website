import { projects } from "@/lib/site";
import { SectionHeading } from "./ui";

export default function Portfolio() {
  return (
    <section id="work" className="border-t border-white/10 bg-navy-dark/40 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Our work"
          title="Projects & clients"
          intro="A look at the businesses we're helping grow. Full case studies are on the way."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.client}
              className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-navy-light/50"
            >
              {/* Placeholder "screenshot" area. Swap for a real image later. */}
              <div className="bg-grid relative flex aspect-[16/10] items-center justify-center border-b border-white/10 bg-navy">
                <span className="font-display text-sm tracking-widest text-volt/70">
                  {p.service.toUpperCase()}
                </span>
                {p.placeholder && (
                  <span className="absolute right-4 top-4 rounded-full bg-volt px-3 py-1 text-[11px] font-semibold text-navy">
                    Coming soon
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs uppercase tracking-widest text-slate-brand">{p.industry}</p>
                <h3 className="mt-2 font-display text-base">{p.client}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/80">{p.description}</p>
                <p className="mt-5 text-sm font-semibold text-volt">{p.result}</p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-sm text-white/80 underline-offset-4 hover:text-volt hover:underline"
                  >
                    View project →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
