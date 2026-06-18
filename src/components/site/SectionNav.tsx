import { SITE_SECTIONS } from "@/lib/site-sections";
import { useSectionNavigation } from "@/context/section-navigation";

export function SectionNav() {
  const { activeSection, navigateToSection } = useSectionNavigation();

  return (
    <nav
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-2"
      aria-label="Page sections"
    >
      {SITE_SECTIONS.map(({ id, label }) => {
        const isActive = activeSection === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => navigateToSection(id)}
            className="group flex items-center gap-2 justify-end"
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={`text-xs font-medium transition-all duration-300 ${
                isActive
                  ? "opacity-100 translate-x-0 text-primary"
                  : "opacity-0 translate-x-2 text-muted-foreground group-hover:opacity-100 group-hover:translate-x-0"
              }`}
            >
              {label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive ? "h-2.5 w-2.5 bg-primary ring-4 ring-primary/20 scale-110" : "h-2 w-2 bg-border group-hover:bg-primary/50"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
