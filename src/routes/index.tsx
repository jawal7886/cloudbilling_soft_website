import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
  FileText,
  Warehouse,
  Truck,
  BarChart3,
  ScanLine,
  Database,
  Users,
  ShoppingCart,
  Boxes,
  RotateCcw,
  Briefcase,
  UserCog,
  Wallet,
  ArrowLeftRight,
  PieChart,
  FileSpreadsheet,
  Settings,
  Puzzle,
  LayoutDashboard,
  CircleDollarSign,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Section, SectionHeader, Card } from "@/components/site/Section";
import { ButtonLink } from "@/components/site/Button";
import { HeroMock } from "@/components/site/HeroMock";
import { ContactForm } from "@/components/site/ContactForm";
import { Reveal } from "@/components/site/Reveal";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Marquee } from "@/components/site/Marquee";
import { AnimatedCounter } from "@/components/site/AnimatedCounter";
import { ModulesExplorer } from "@/components/site/ModulesExplorer";
import { StepsTimeline } from "@/components/site/StepsTimeline";
import { FaqSection } from "@/components/site/FaqSection";
import { SectionNavigationProvider } from "@/context/section-navigation";
import { AnimatedSection } from "@/components/site/AnimatedSection";
import { AmbientMesh } from "@/components/site/AmbientMesh";
import { JourneySpine } from "@/components/site/JourneySpine";
import { OrbitDock } from "@/components/site/OrbitDock";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CloudBilling — Billing, inventory & reports in one platform" },
      {
        name: "description",
        content:
          "CloudBilling unifies billing, inventory, purchasing, customers, money movements and reports — with role-based access and optional POS for retail, wholesale, distribution and service businesses.",
      },
      { property: "og:title", content: "CloudBilling — One system for your business" },
      {
        property: "og:description",
        content:
          "Stop juggling spreadsheets. Run billing, stock, purchases and reports in one controlled environment.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  component: Index,
});

const trust = [
  { icon: ShieldCheck, label: "Role-based access" },
  { icon: FileText, label: "Professional invoices" },
  { icon: Warehouse, label: "Multi-location stock" },
  { icon: Users, label: "Built for teams" },
];

const stats = [
  { value: 16, suffix: "+", label: "Core modules" },
  { value: 4, suffix: "", label: "Business types supported" },
  { value: 6, suffix: "", label: "Steps to go live" },
  { value: 1, suffix: "", label: "Source of truth" },
];

const features = [
  {
    icon: Database,
    title: "Unified data",
    desc: "Customers, products, stock and documents share one source of truth — no duplicate sheets, no version drift.",
  },
  {
    icon: FileText,
    title: "Invoicing & documents",
    desc: "Issue invoices, quotations and credit notes with consistent branding and clean printing.",
  },
  {
    icon: Boxes,
    title: "Inventory & warehouses",
    desc: "Track items across multiple locations with stock movements, returns and accurate availability.",
  },
  {
    icon: Truck,
    title: "Purchasing & suppliers",
    desc: "Manage suppliers, purchase orders and receipts so what you buy lines up with what you sell.",
  },
  {
    icon: BarChart3,
    title: "Reports & visibility",
    desc: "Sales, stock, receivables and cash — clear reports that turn day-to-day work into decisions.",
  },
  {
    icon: ScanLine,
    title: "POS, import & backups",
    desc: "Optional point-of-sale, plus import / export and backups where configured for safe, portable data.",
  },
];

const moduleGroups = [
  {
    id: "operations",
    label: "Operations",
    modules: [
      { icon: LayoutDashboard, name: "Dashboard", desc: "At-a-glance KPIs and recent activity." },
      { icon: Boxes, name: "Inventory / Stock", desc: "Items, variants and live stock levels." },
      { icon: RotateCcw, name: "Stock return", desc: "Handle returns to suppliers or from customers." },
      { icon: ShoppingCart, name: "Purchase", desc: "Orders, receipts and supplier bills." },
      { icon: Truck, name: "Suppliers", desc: "Vendor records with terms and ledgers." },
    ],
  },
  {
    id: "sales",
    label: "Sales & CRM",
    modules: [
      { icon: FileText, name: "Sales", desc: "Invoices, quotations, credit notes & printing." },
      { icon: Users, name: "Customers", desc: "Profiles, balances and history in one place." },
      { icon: CircleDollarSign, name: "POS", desc: "Optional counter-side selling." },
      { icon: Briefcase, name: "Projects", desc: "Track work and costs (where enabled)." },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    modules: [
      { icon: Wallet, name: "Accounts", desc: "Cash, banks and chart of accounts." },
      { icon: ArrowLeftRight, name: "Transactions", desc: "Receipts, payments and transfers." },
      { icon: PieChart, name: "Reports", desc: "Sales, stock, receivables and more." },
      { icon: FileSpreadsheet, name: "Export / Import", desc: "Move data in and out cleanly." },
    ],
  },
  {
    id: "system",
    label: "System",
    modules: [
      { icon: UserCog, name: "HR", desc: "Staff records and roles (where enabled)." },
      { icon: Puzzle, name: "Templates & plugins", desc: "Extend documents and capabilities." },
      { icon: Settings, name: "Settings & misc.", desc: "Company, taxes and preferences." },
    ],
  },
];

const steps = [
  { n: 1, title: "Set up company & logo", desc: "Add your business details, branding and tax basics." },
  { n: 2, title: "Create users & roles", desc: "Invite teammates and assign permissions per module." },
  { n: 3, title: "Add products & warehouses", desc: "Import your catalog and define storage locations." },
  { n: 4, title: "Load customers & suppliers", desc: "Bring in your contacts and opening balances." },
  { n: 5, title: "Run a pilot", desc: "Issue real invoices and record purchases for a week." },
  { n: 6, title: "Validate reports", desc: "Reconcile cash, stock and receivables — then go live." },
];

const faqs = [
  {
    q: "Who is CloudBilling built for?",
    a: "Retail, wholesale, distribution and service businesses that need billing, inventory, purchasing and reports in one place — without juggling spreadsheets.",
  },
  {
    q: "Can we turn modules on or off?",
    a: "Yes. Enable only what your team needs. Optional modules like POS, HR and projects activate when configured.",
  },
  {
    q: "How does role-based access work?",
    a: "Each user gets their own login. You assign permissions per module — sales, warehouse, accounts or full admin — so people see only what they should.",
  },
  {
    q: "How long does a typical rollout take?",
    a: "Most teams run a one-week pilot after setup. Our six-step path is designed to get you productive quickly, with reports validated before go-live.",
  },
];

function Index() {
  return (
    <SectionNavigationProvider>
      <div className="relative z-[1] min-h-screen flex flex-col">
        <AmbientMesh />
        <ScrollProgress />
        <JourneySpine />
        <Navbar />
        <OrbitDock />

      <main className="flex-1">
          <AnimatedSection
            id="home"
            noPadding
            className="bg-hero-gradient"
            containerClassName="pt-14 pb-20 sm:pt-20 sm:pb-28"
          >
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <Reveal variant="left">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 text-primary px-3 py-1 text-xs font-semibold">
                  <Sparkles className="h-3.5 w-3.5" />
                  One platform · all your operations
                </span>
                <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-foreground">
                  Billing, stock, purchases and reports —{" "}
                  <span className="text-primary">in one calm system.</span>
                </h1>
                <p className="mt-5 text-lg text-muted-foreground max-w-xl">
                  CloudBilling replaces scattered spreadsheets and disconnected tools with a single,
                  controlled environment for retail, wholesale, distribution and service teams.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="#contact" size="lg">
                    Request demo
                  </ButtonLink>
                  <ButtonLink href="#features" size="lg" variant="outline">
                    See features
                  </ButtonLink>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Role-based access · Multi-location · Reports out of the box
                </div>
              </Reveal>

              <Reveal variant="right" delay={120}>
                <HeroMock />
              </Reveal>
            </div>
          </AnimatedSection>

          <Marquee items={trust} />

        {/* STATS */}
        <Section className="!py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 70} variant="scale">
                <div className="text-center p-6 rounded-2xl bg-surface border border-border shadow-soft">
                  <div className="text-3xl sm:text-4xl font-bold text-primary">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ABOUT */}
          <AnimatedSection id="about">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal variant="left">
              <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                About CloudBilling
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold">Less juggling. More running the business.</h2>
              <p className="mt-5 text-muted-foreground text-lg">
                Most teams stitch together spreadsheets, ad-hoc tools and message threads to keep
                operations moving. CloudBilling brings billing, inventory, purchasing and reporting
                into one controlled environment — with clear workflows and data that stays up to date.
              </p>
              <p className="mt-3 text-muted-foreground">
                The result: fewer mistakes, faster month-ends, and a shared picture everyone can trust.
              </p>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { k: "One source", v: "Customers, products and stock in one place." },
                { k: "Clear roles", v: "Permissions match how your team actually works." },
                { k: "Live data", v: "Numbers update as you invoice, receive and pay." },
                { k: "Real reports", v: "From sales to receivables — built in, not bolted on." },
              ].map((b, i) => (
                <Reveal key={b.k} delay={i * 60} variant="scale">
                  <Card className="h-full transition-all duration-300 hover:border-primary/30 hover:shadow-card hover:-translate-y-0.5">
                    <div className="text-primary font-semibold">{b.k}</div>
                    <div className="mt-2 text-sm text-muted-foreground">{b.v}</div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* FEATURES */}
          <AnimatedSection id="features" className="bg-surface/60">
          <Reveal>
            <SectionHeader
              eyebrow="Features"
              title="Everything operations needs, in one place"
              subtitle="Six core capabilities cover the day-to-day from quote to cash to stock."
            />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 60} variant="up">
                <Card className="h-full transition-all duration-300 hover:border-primary/30 hover:shadow-card hover:-translate-y-1">
                  <span className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary mb-4">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold text-lg text-foreground">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </AnimatedSection>

        {/* MODULES — tabbed + scroll pagination */}
          <AnimatedSection id="modules">
          <Reveal>
            <SectionHeader
              eyebrow="Modules"
              title="A module for every part of the business"
              subtitle="Browse by area. Swipe through pages when a group has more than six modules."
            />
          </Reveal>
          <ModulesExplorer groups={moduleGroups} />
        </AnimatedSection>

        {/* SECURITY */}
          <AnimatedSection id="security" className="bg-surface/60">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal variant="left">
              <SectionHeader
                eyebrow="Security"
                title="Access designed for real teams"
                subtitle="Per-user logins, granular permissions, and admin-only access for the settings that matter most."
                align="left"
              />
              <ul className="space-y-3">
                {[
                  { t: "Per-user login", d: "Every action is tied to a real user — no shared accounts." },
                  { t: "Permissions", d: "Decide who can sell, buy, view reports or change prices." },
                  { t: "Admin-only settings", d: "Sensitive configuration stays with the people you trust." },
                ].map((i, idx) => (
                  <Reveal key={i.t} delay={idx * 80} variant="left">
                    <li className="flex gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <div className="font-semibold text-foreground">{i.t}</div>
                        <div className="text-sm text-muted-foreground">{i.d}</div>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </Reveal>
            <Reveal variant="right" delay={100}>
              <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="grid place-items-center h-10 w-10 rounded-lg bg-primary text-primary-foreground">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div className="font-semibold">Role example</div>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    ["Owner / Admin", "Full access · settings · users"],
                    ["Sales", "Invoices · quotations · customers"],
                    ["Warehouse", "Stock · transfers · returns"],
                    ["Accounts", "Payments · receipts · reports"],
                  ].map(([role, scope]) => (
                    <div
                      key={role}
                      className="flex items-center justify-between border-b border-border last:border-0 py-2"
                    >
                      <span className="font-medium text-foreground">{role}</span>
                      <span className="text-muted-foreground">{scope}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          </div>
        </AnimatedSection>

        {/* GETTING STARTED */}
          <AnimatedSection id="getting-started">
          <Reveal>
            <SectionHeader
              eyebrow="Getting started"
              title="From sign-up to live in six steps"
              subtitle="A practical path that gets your team productive without a long rollout."
            />
          </Reveal>
          <StepsTimeline steps={steps} />
        </AnimatedSection>

        {/* FAQ */}
          <AnimatedSection id="faq" className="bg-surface/60">
          <FaqSection items={faqs} />
        </AnimatedSection>

        {/* CONTACT */}
          <AnimatedSection id="contact">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <Reveal variant="left">
              <SectionHeader
                eyebrow="Contact"
                title="See CloudBilling on your own data"
                subtitle="Tell us a bit about your business and we'll set up a tailored walkthrough."
                align="left"
              />
              <ul className="space-y-3 text-sm">
                {[
                  "30-minute live demo with your team",
                  "Module recommendations for your workflows",
                  "Pilot plan with clear success criteria",
                ].map((text) => (
                  <li key={text} className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal variant="right" delay={80}>
              <Card>
                <ContactForm />
              </Card>
            </Reveal>
          </div>
        </AnimatedSection>
        </main>

        <Footer />
      </div>
    </SectionNavigationProvider>
  );
}
