import { X, ArrowRight } from "lucide-react";
import { useSectionNavigation } from "@/context/section-navigation";
import { ButtonLink } from "./Button";

export function SectionContextBar() {
  const { showContextBar, navigatedSection, dismissContextBar, getSectionMeta } = useSectionNavigation();
  const meta = navigatedSection ? getSectionMeta(navigatedSection) : undefined;

  if (!showContextBar || !meta) return null;

  return (
    <div
      role="status"
      className="fixed top-16 left-0 right-0 z-40 px-4 context-bar-enter pointer-events-none"
    >
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div className="flex items-center gap-4 rounded-xl border border-primary/25 bg-surface/95 backdrop-blur-md shadow-card px-4 py-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">{meta.eyebrow}</p>
            <p className="text-sm sm:text-base font-medium text-foreground truncate">{meta.tagline}</p>
          </div>
          <ButtonLink href="#contact" size="md" className="hidden sm:inline-flex shrink-0">
            Book demo
          </ButtonLink>
          <a
            href="#contact"
            className="sm:hidden grid place-items-center h-9 w-9 rounded-lg bg-primary text-primary-foreground shrink-0"
            aria-label="Book demo"
          >
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={dismissContextBar}
            className="grid place-items-center h-8 w-8 rounded-lg text-muted-foreground hover:bg-muted shrink-0"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
