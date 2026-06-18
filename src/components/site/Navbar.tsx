import { useEffect, useRef, useState } from "react";
import { Menu, CloudCog } from "lucide-react";
import { ButtonLink } from "./Button";
import { NavLink } from "./NavLink";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { SITE_SECTIONS } from "@/lib/site-sections";
import { useSectionNavigation } from "@/context/section-navigation";
import { cn } from "@/lib/utils";

/** Primary sections shown in the top bar (keeps navbar readable). */
const NAV_SECTIONS = SITE_SECTIONS.filter((s) =>
  ["home", "about", "features", "modules", "security", "contact"].includes(s.id),
);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { activeSection, navigateToSection } = useSectionNavigation();
  const navRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const list = navRef.current;
    if (!list) return;
    const activeEl = list.querySelector<HTMLElement>(`[data-section-id="${activeSection}"]`);
    if (!activeEl) return;
    setIndicator({ left: activeEl.offsetLeft, width: activeEl.offsetWidth });
  }, [activeSection]);

  return (
    <>
      <header className={cn("site-header", scrolled && "site-header--scrolled")}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 h-16" aria-label="Main">
          <button
            type="button"
            onClick={() => navigateToSection("home")}
            className="flex items-center gap-2 font-bold text-foreground shrink-0 group"
          >
            <span className="grid place-items-center h-8 w-8 rounded-lg bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-105">
              <CloudCog className="h-5 w-5" />
            </span>
            <span className="hidden sm:inline">CloudBilling</span>
          </button>

          <ul ref={navRef} className="hidden lg:flex relative items-center gap-0.5 flex-1 justify-center max-w-xl mx-auto">
            <span
              className="absolute bottom-1 h-0.5 rounded-full bg-primary transition-all duration-400 ease-out pointer-events-none"
              style={{ left: indicator.left, width: indicator.width, opacity: indicator.width ? 1 : 0 }}
              aria-hidden
            />
            {NAV_SECTIONS.map((s) => (
              <li key={s.id} data-section-id={s.id} className="relative">
                <NavLink sectionId={s.id} label={s.label} className="px-2.5 py-2 text-[13px]" showIndicator={false} />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a href="#" className="hidden sm:inline text-sm font-semibold text-cta-secondary hover:underline">
              Sign in
            </a>
            <ButtonLink href="#contact" size="md">
              Request demo
            </ButtonLink>
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden h-10 w-10 grid place-items-center rounded-lg border border-border bg-surface"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <MobileNavDrawer open={open} onOpenChange={setOpen} />
    </>
  );
}
