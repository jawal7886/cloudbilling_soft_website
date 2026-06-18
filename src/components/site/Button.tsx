import {
  forwardRef,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
  type MouseEvent,
} from "react";
import { useSectionNavigationOptional } from "@/context/section-navigation";
import { scrollToSection } from "@/lib/scroll-to-section";

type Variant = "primary" | "outline" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover shadow-soft",
  outline:
    "border border-border bg-surface text-foreground hover:bg-muted",
  secondary:
    "bg-cta-secondary text-primary-foreground hover:opacity-90",
  ghost:
    "text-foreground hover:bg-muted",
};

type CommonProps = { variant?: Variant; size?: Size; className?: string };

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & CommonProps>(
  ({ variant = "primary", size = "md", className = "", ...props }, ref) => (
    <button ref={ref} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props} />
  )
);
Button.displayName = "Button";

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  href,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & CommonProps) {
  const sectionNav = useSectionNavigationOptional();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (href?.startsWith("#") && href.length > 1) {
      e.preventDefault();
      const id = href.slice(1);
      if (sectionNav) sectionNav.navigateToSection(id);
      else scrollToSection(id);
      window.history.replaceState(null, "", href);
    }
    onClick?.(e);
  };

  return (
    <a
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      href={href}
      onClick={handleClick}
      {...props}
    />
  );
}

