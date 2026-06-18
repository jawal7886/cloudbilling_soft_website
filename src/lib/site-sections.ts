import type { LucideIcon } from "lucide-react";
import {
  Home,
  Info,
  Layers,
  LayoutGrid,
  Shield,
  Rocket,
  MessageCircleQuestion,
  Mail,
} from "lucide-react";

export type SiteSection = {
  id: string;
  chapter: string;
  label: string;
  tagline: string;
  icon: LucideIcon;
};

export const SITE_SECTIONS: SiteSection[] = [
  {
    id: "home",
    chapter: "00",
    label: "Home",
    tagline: "Where billing, stock & reports become one story.",
    icon: Home,
  },
  {
    id: "about",
    chapter: "01",
    label: "About",
    tagline: "Leave the spreadsheet chaos behind.",
    icon: Info,
  },
  {
    id: "features",
    chapter: "02",
    label: "Features",
    tagline: "Six powers from quote to cash to stock.",
    icon: Layers,
  },
  {
    id: "modules",
    chapter: "03",
    label: "Modules",
    tagline: "Pick the chapters your business needs.",
    icon: LayoutGrid,
  },
  {
    id: "security",
    chapter: "04",
    label: "Security",
    tagline: "Roles that mirror how teams really work.",
    icon: Shield,
  },
  {
    id: "getting-started",
    chapter: "05",
    label: "Start",
    tagline: "Six beats from setup to live.",
    icon: Rocket,
  },
  {
    id: "faq",
    chapter: "06",
    label: "FAQ",
    tagline: "Questions teams ask before they commit.",
    icon: MessageCircleQuestion,
  },
  {
    id: "contact",
    chapter: "07",
    label: "Contact",
    tagline: "See your data on CloudBilling — 30 minutes.",
    icon: Mail,
  },
];

export const SECTION_IDS = SITE_SECTIONS.map((s) => s.id);

export function getSection(id: string) {
  return SITE_SECTIONS.find((s) => s.id === id);
}
