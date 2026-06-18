import { useCallback, useEffect, useState, type ElementType } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Reveal, type RevealVariant } from "./Reveal";

export type ModuleItem = {
  icon: ElementType;
  name: string;
  desc: string;
};

type ModuleGroup = {
  id: string;
  label: string;
  modules: ModuleItem[];
};

export function ModulesExplorer({ groups }: { groups: ModuleGroup[] }) {
  return (
    <Tabs defaultValue={groups[0]?.id} className="w-full">
      <TabsList className="mb-8 flex flex-wrap h-auto gap-1 bg-muted/80 p-1.5 w-full sm:w-auto">
        {groups.map((g) => (
          <TabsTrigger key={g.id} value={g.id} className="flex-1 sm:flex-none data-[state=active]:bg-surface">
            {g.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {groups.map((group) => (
        <TabsContent key={group.id} value={group.id} className="mt-0 focus-visible:outline-none">
          <ModuleCarousel modules={group.modules} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

function ModuleCarousel({ modules }: { modules: ModuleItem[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(0);
  const pages = chunk(modules, 6);
  const revealVariant: RevealVariant = "scale";

  const onSelect = useCallback((carouselApi: CarouselApi) => {
    if (!carouselApi) return;
    setPage(carouselApi.selectedScrollSnap());
    setPageCount(carouselApi.scrollSnapList().length);
  }, []);

  useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, onSelect]);

  return (
    <Carousel setApi={setApi} opts={{ align: "start", loop: false }} className="w-full">
      <CarouselContent className="-ml-4">
        {pages.map((pageModules, pageIndex) => (
          <CarouselItem key={pageIndex} className="pl-4 basis-full">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pageModules.map(({ icon: Icon, name, desc }, i) => (
                <Reveal key={name} delay={i * 50} variant={revealVariant}>
                  <div className="group flex items-start gap-3 bg-surface border border-border rounded-xl p-4 shadow-soft h-full transition-all duration-300 hover:border-primary/40 hover:shadow-card hover:-translate-y-0.5">
                    <span className="grid place-items-center h-9 w-9 rounded-lg bg-primary/10 text-primary shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-semibold text-foreground">{name}</div>
                      <div className="text-sm text-muted-foreground">{desc}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {pages.length > 1 && (
        <div className="flex items-center justify-between mt-6">
          <div className="flex gap-1.5">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => api?.scrollTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  page === i ? "w-6 bg-primary" : "w-2 bg-border hover:bg-primary/40"
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </div>
      )}
    </Carousel>
  );
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out.length ? out : [[]];
}
