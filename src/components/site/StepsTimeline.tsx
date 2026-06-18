import { Reveal } from "./Reveal";

type Step = { n: number; title: string; desc: string };

export function StepsTimeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div
        className="hidden lg:block absolute top-8 left-[8%] right-[8%] h-0.5 bg-border"
        aria-hidden
      />
      {steps.map((s, i) => (
        <Reveal key={s.n} delay={i * 80} variant="up">
          <li className="relative bg-surface border border-border rounded-xl p-5 shadow-soft transition-all duration-300 hover:border-primary/30 hover:shadow-card hover:-translate-y-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="relative z-10 grid place-items-center h-8 w-8 rounded-lg bg-primary text-primary-foreground font-bold text-sm ring-4 ring-background">
                {s.n}
              </span>
              <div className="font-semibold text-foreground">{s.title}</div>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed">{s.desc}</div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

