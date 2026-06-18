import { useScrollProgress } from "@/hooks/use-scroll-progress";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="scroll-aurora" aria-hidden>
      <div className="scroll-aurora__track" />
      <div className="scroll-aurora__beam" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
