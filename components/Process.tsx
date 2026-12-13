import { steps } from "@/lib/site";
import { SectionHeading } from "./ui";

export default function Process() {
  return (
    <section id="process" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="How it works"
          title="Simple from day one"
          intro="No jargon and no surprises. Here's what working together looks like."
        />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-3xl border border-white/10 p-7">
              <span className="font-display text-3xl text-volt/90">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-brand">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
