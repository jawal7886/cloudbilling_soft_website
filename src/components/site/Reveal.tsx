import { useInView } from "@/hooks/use-in-view";
import type { ReactNode } from "react";

export type RevealVariant = "up" | "left" | "right" | "scale" | "fade";

export type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: RevealVariant;
};

const variantClass: Record<RevealVariant, string> = {
  up: "reveal-up",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
  fade: "reveal-fade",
};

export function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "up",
}: RevealProps) {
  const { ref, inView } = useInView({ threshold: 0.12 });

  return (
    <div
      ref={ref}
      className={`reveal ${variantClass[variant]} ${inView ? "in-view" : ""} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Stagger({
  children,
  className = "",
  stagger = 80,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <div className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <Reveal key={i} delay={i * stagger}>
              {child}
            </Reveal>
          ))
        : children}
    </div>
  );
}
