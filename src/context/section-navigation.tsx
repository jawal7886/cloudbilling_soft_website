import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useActiveSection } from "@/hooks/use-active-section";
import { SECTION_IDS, getSection } from "@/lib/site-sections";
import { scrollToSection } from "@/lib/scroll-to-section";

type SectionNavigationContextValue = {
  activeSection: string;
  isNavigating: boolean;
  navigateToSection: (id: string) => void;
  getSectionMeta: (id: string) => ReturnType<typeof getSection>;
};

const SectionNavigationContext = createContext<SectionNavigationContextValue | null>(null);

function pulseSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("section-soft-pulse");
  window.setTimeout(() => el.classList.remove("section-soft-pulse"), 700);
}

export function SectionNavigationProvider({ children }: { children: ReactNode }) {
  const activeSection = useActiveSection(SECTION_IDS);
  const [isNavigating, setIsNavigating] = useState(false);

  const navigateToSection = useCallback(
    (id: string) => {
      if (!SECTION_IDS.includes(id)) return;

      setIsNavigating(true);
      scrollToSection(id);
      window.history.replaceState(null, "", `#${id}`);
      pulseSection(id);

      window.setTimeout(() => setIsNavigating(false), 400);
    },
    [],
  );

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash || !SECTION_IDS.includes(hash)) return;
    const timer = window.setTimeout(() => {
      scrollToSection(hash);
      pulseSection(hash);
    }, 150);
    return () => window.clearTimeout(timer);
  }, []);

  const value = useMemo(
    () => ({
      activeSection,
      isNavigating,
      navigateToSection,
      getSectionMeta: getSection,
    }),
    [activeSection, isNavigating, navigateToSection],
  );

  return (
    <SectionNavigationContext.Provider value={value}>{children}</SectionNavigationContext.Provider>
  );
}

export function useSectionNavigation() {
  const ctx = useContext(SectionNavigationContext);
  if (!ctx) {
    throw new Error("useSectionNavigation must be used within SectionNavigationProvider");
  }
  return ctx;
}

export function useSectionNavigationOptional() {
  return useContext(SectionNavigationContext);
}
