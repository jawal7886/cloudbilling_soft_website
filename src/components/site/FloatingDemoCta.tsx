import { useEffect, useState } from "react";
import { Calendar } from "lucide-react";
import { ButtonLink } from "./Button";

export function FloatingDemoCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 sm:left-auto sm:right-6 sm:translate-x-0 ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-surface/95 backdrop-blur-md shadow-card pl-4 pr-2 py-2">
        <Calendar className="h-5 w-5 text-primary shrink-0 hidden sm:block" />
        <p className="text-sm font-medium text-foreground hidden sm:block">Ready for a walkthrough?</p>
        <ButtonLink href="#contact" size="md" className="shrink-0">
          Book demo
        </ButtonLink>
      </div>
    </div>
  );
}
