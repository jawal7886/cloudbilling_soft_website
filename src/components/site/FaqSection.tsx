import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./Section";

type FaqItem = { q: string; a: string };

export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <div>
      <Reveal>
        <SectionHeader
          eyebrow="FAQ"
          title="Questions teams ask before going live"
          subtitle="Straight answers — no jargon wall."
        />
      </Reveal>
      <Reveal delay={100}>
        <Accordion type="single" collapsible className="max-w-3xl mx-auto bg-surface rounded-2xl border border-border shadow-soft px-6">
          {items.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border last:border-0">
              <AccordionTrigger className="text-base font-semibold text-foreground hover:no-underline py-5">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  );
}

