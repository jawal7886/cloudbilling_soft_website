import { CloudCog } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { SITE_SECTIONS } from "@/lib/site-sections";
import { useSectionNavigation } from "@/context/section-navigation";
import { ButtonLink } from "./Button";
import { cn } from "@/lib/utils";

type MobileNavDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function MobileNavDrawer({ open, onOpenChange }: MobileNavDrawerProps) {
  const { activeSection, navigateToSection, isNavigating } = useSectionNavigation();

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="chapter-drawer max-h-[92vh] rounded-t-[2rem] border-t-0">
        <DrawerHeader className="text-left border-b border-border/60 pb-5">
          <DrawerTitle className="flex items-center gap-2 text-2xl">
            <span className="grid place-items-center h-10 w-10 rounded-full bg-foreground text-background">
              <CloudCog className="h-5 w-5" />
            </span>
            Pick a chapter
          </DrawerTitle>
          <DrawerDescription>Jump to any part of the site — smooth scroll, no fullscreen overlay.</DrawerDescription>
        </DrawerHeader>

        <nav className="p-4 grid gap-2 overflow-y-auto" aria-label="Chapters">
          {SITE_SECTIONS.map((s, i) => {
            const Icon = s.icon;
            const isActive = activeSection === s.id;
            return (
              <button
                key={s.id}
                type="button"
                disabled={isNavigating}
                onClick={() => {
                  navigateToSection(s.id);
                  onOpenChange(false);
                }}
                className={cn(
                  "chapter-drawer__row flex items-center gap-4 w-full text-left rounded-2xl px-4 py-4 transition-all",
                  isActive
                    ? "bg-foreground text-background"
                    : "bg-muted/50 hover:bg-muted border border-transparent hover:border-border",
                )}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <span className={cn("text-2xl font-black tabular-nums", isActive ? "text-primary" : "text-primary/70")}>
                  {s.chapter}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="flex items-center gap-2 font-semibold">
                    <Icon className="h-4 w-4 shrink-0" />
                    {s.label}
                  </span>
                  <span className={cn("text-xs mt-0.5 block truncate", isActive ? "text-background/70" : "text-muted-foreground")}>
                    {s.tagline}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border flex gap-2">
          <DrawerClose asChild>
            <ButtonLink href="#contact" className="flex-1 rounded-full" onClick={() => onOpenChange(false)}>
              Request demo
            </ButtonLink>
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
