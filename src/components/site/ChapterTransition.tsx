import { useSectionNavigation } from "@/context/section-navigation";

export function ChapterTransition() {
  const { chapterPhase, chapterTarget, getSectionMeta } = useSectionNavigation();
  const meta = chapterTarget ? getSectionMeta(chapterTarget) : null;

  if (chapterPhase === "idle" || !meta) return null;

  const Icon = meta.icon;

  return (
    <div
      className={`chapter-iris chapter-iris--${chapterPhase}`}
      aria-live="polite"
      aria-hidden={chapterPhase === "iris-out"}
    >
      <div className="chapter-iris__inner">
        <span className="chapter-iris__num">{meta.chapter}</span>
        <Icon className="chapter-iris__icon" strokeWidth={1.25} />
        <h2 className="chapter-iris__title">{meta.label}</h2>
        <p className="chapter-iris__tagline">{meta.tagline}</p>
      </div>
    </div>
  );
}
