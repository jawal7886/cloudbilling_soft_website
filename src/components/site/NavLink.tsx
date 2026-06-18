import { useSectionNavigation } from "@/context/section-navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  sectionId: string;
  label: string;
  className?: string;
  onNavigate?: () => void;
  showIndicator?: boolean;
};

export function NavLink({ sectionId, label, className, onNavigate, showIndicator = true }: NavLinkProps) {
  const { activeSection, navigateToSection, isNavigating } = useSectionNavigation();
  const isActive = activeSection === sectionId;

  return (
    <button
      type="button"
      onClick={() => {
        navigateToSection(sectionId);
        onNavigate?.();
      }}
      disabled={isNavigating && isActive}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative text-sm font-medium rounded-lg transition-all duration-300",
        isActive
          ? "text-primary bg-primary/10"
          : "text-foreground/80 hover:text-primary hover:bg-primary/5",
        className,
      )}
    >
      {label}
      {showIndicator && isActive && (
        <span
          className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-5 rounded-full bg-primary nav-indicator-enter"
          aria-hidden
        />
      )}
    </button>
  );
}
