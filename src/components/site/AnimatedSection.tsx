import type { ReactNode } from "react";
import { useSectionNavigation } from "@/context/section-navigation";
import { getSection } from "@/lib/site-sections";
import { cn } from "@/lib/utils";

export function AnimatedSection({
  id,
  children,
  className = "",
  containerClassName = "",
  noPadding = false,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  noPadding?: boolean;
}) {
  const { activeSection } = useSectionNavigation();
  const meta = getSection(id);
  const isActive = activeSection === id;

  return (
    <section
      id={id}
      data-section={id}
      className={cn(
        "scroll-mt-20 relative",
        !noPadding && "py-16 sm:py-24",
        isActive && "section-chapter--live",
        className,
      )}
    >
      {meta && (
        <span className="section-chapter-watermark" aria-hidden>
          {meta.chapter}
        </span>
      )}
      <span className={cn("section-chapter-rail", isActive && "section-chapter-rail--on")} aria-hidden />
      <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8 relative z-[1]", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
