import { SITE_SECTIONS } from "@/lib/site-sections";
import { useSectionNavigation } from "@/context/section-navigation";
import { cn } from "@/lib/utils";

export function JourneySpine() {
  const { activeSection, navigateToSection, isNavigating } = useSectionNavigation();
  const activeIndex = SITE_SECTIONS.findIndex((s) => s.id === activeSection);
  const progress = SITE_SECTIONS.length > 1 ? activeIndex / (SITE_SECTIONS.length - 1) : 0;

  return (
    <nav className="journey-spine hidden lg:block" aria-label="Story spine">
      <svg className="journey-spine__svg" viewBox="0 0 48 400" preserveAspectRatio="none">
        <path
          d="M24 8 Q 8 100 24 200 T 24 392"
          className="journey-spine__track"
          fill="none"
        />
        <path
          d="M24 8 Q 8 100 24 200 T 24 392"
          className="journey-spine__fill"
          fill="none"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - progress}
        />
      </svg>
      <ul className="journey-spine__nodes">
        {SITE_SECTIONS.map((s, i) => {
          const isActive = activeSection === s.id;
          return (
            <li key={s.id} style={{ top: `${(i / (SITE_SECTIONS.length - 1)) * 100}%` }}>
              <button
                type="button"
                disabled={isNavigating}
                onClick={() => navigateToSection(s.id)}
                className={cn("journey-spine__node", isActive && "journey-spine__node--active")}
                aria-current={isActive ? "true" : undefined}
                aria-label={`${s.chapter} ${s.label}`}
              >
                <span className="journey-spine__chapter">{s.chapter}</span>
                <span className="journey-spine__label">{s.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
