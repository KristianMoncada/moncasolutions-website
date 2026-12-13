import { site } from "@/lib/site";
import { Button } from "./ui";

const stats = [
  { value: "24/7", label: "AI that answers customers" },
  { value: "Weeks", label: "not months, to launch" },
  { value: "1:1", label: "work directly with the founder" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-volt/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 text-center sm:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-volt/5 px-4 py-1.5 text-xs font-medium text-volt">
          <span className="h-1.5 w-1.5 rounded-full bg-volt" />
          AI solutions for local businesses &amp; startups
        </p>

        <h1 className="mx-auto mt-8 max-w-4xl font-display text-3xl leading-[1.25] sm:text-5xl sm:leading-[1.2]">
          Grow faster with <span className="text-volt">AI</span> that works for
          your business.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-brand sm:text-lg">
          More customers, better reviews and less busywork. We build AI-powered
          marketing, chatbots, automations, websites and apps so you can focus on
          running your business.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={site.calendlyUrl} external>
            Book a free consultation
          </Button>
          <Button href="#services" variant="ghost">
            Explore services
          </Button>
        </div>

        <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.value}
              className="rounded-2xl border border-white/10 bg-navy-light/60 px-6 py-5"
            >
              <dt className="font-display text-xl text-volt">{s.value}</dt>
              <dd className="mt-1 text-sm text-slate-brand">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
