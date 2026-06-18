import { useState } from "react";
import { Compass, X } from "lucide-react";
import { SITE_SECTIONS } from "@/lib/site-sections";
import { useSectionNavigation } from "@/context/section-navigation";
import { cn } from "@/lib/utils";

export function OrbitDock() {
  const [expanded, setExpanded] = useState(false);
  const { activeSection, navigateToSection, isNavigating } = useSectionNavigation();
  const activeMeta = SITE_SECTIONS.find((s) => s.id === activeSection);

  const handlePick = (id: string) => {
    navigateToSection(id);
    setExpanded(false);
  };

  return (
    <div className="orbit-dock-wrap">
      <div className={cn("orbit-dock", expanded && "orbit-dock--open")}>
        {expanded && (
          <ul className="orbit-dock__fan" aria-label="Sections">
            {SITE_SECTIONS.map((s, i) => {
              const Icon = s.icon;
              const isActive = activeSection === s.id;
              const angle = -72 + (i / (SITE_SECTIONS.length - 1)) * 144;
              return (
                <li
                  key={s.id}
                  className="orbit-dock__chip-wrap"
                  style={{
                    ["--orbit-angle" as string]: `${angle}deg`,
                    ["--orbit-delay" as string]: `${i * 35}ms`,
                  }}
                >
                  <button
                    type="button"
                    disabled={isNavigating}
                    onClick={() => handlePick(s.id)}
                    className={cn("orbit-dock__chip", isActive && "orbit-dock__chip--active")}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{s.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <button
          type="button"
          className="orbit-dock__hub"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          aria-label={expanded ? "Close navigation" : "Open chapter navigation"}
        >
          {expanded ? <X className="h-5 w-5" /> : <Compass className="h-5 w-5" />}
          {!expanded && activeMeta && (
            <span className="orbit-dock__hub-meta">
              <span className="orbit-dock__hub-ch">{activeMeta.chapter}</span>
              <span className="orbit-dock__hub-lbl">{activeMeta.label}</span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
