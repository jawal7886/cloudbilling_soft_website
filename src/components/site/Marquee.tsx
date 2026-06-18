import type { LucideIcon } from "lucide-react";

type MarqueeItem = { icon: LucideIcon; label: string };

export function Marquee({ items }: { items: MarqueeItem[] }) {
  const track = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/80 py-4">
      <div className="flex w-max animate-marquee gap-8 px-4" aria-hidden>
        {track.map(({ icon: Icon, label }, i) => (
          <div key={`${label}-${i}`} className="flex items-center gap-3 shrink-0 text-sm font-medium text-foreground/80">
            <span className="grid place-items-center h-9 w-9 rounded-lg bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

