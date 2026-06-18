# CloudBilling — Marketing Site

Single-page marketing site for CloudBilling, a unified business platform
(billing, inventory, purchasing, customers & suppliers, money movements,
reports, optional POS, role-based access).

## Stack

- React 19 + TanStack Start (Vite 7)
- Tailwind CSS v4 (design tokens in `src/styles.css`)
- Plus Jakarta Sans (Google Fonts)
- `lucide-react` icons

## Run locally

```bash
bun install
bun dev
```

Then open the URL printed in your terminal.

## Project structure

```
src/
  routes/index.tsx          # The single-page site (sections wired here)
  components/site/
    Navbar.tsx              # Sticky nav + mobile hamburger
    Footer.tsx              # Dark footer band
    Section.tsx             # Section + SectionHeader + Card primitives
    Button.tsx              # Button + ButtonLink (primary/outline/secondary)
    HeroMock.tsx            # Pure-SVG dashboard illustration
    ContactForm.tsx         # mailto: form (wire to backend later)
    Reveal.tsx              # Light scroll-reveal (IntersectionObserver)
  styles.css                # Design tokens + theme
```

## Design tokens

All colors live as CSS variables in `src/styles.css` (primary `#0d9488`,
accent `#14b8a6`, page bg `#f0f4f3`, etc.) and are exposed to Tailwind via
`@theme inline`. Use semantic utilities (`bg-primary`, `text-muted-foreground`,
`border-border`, `bg-hero-gradient`, `shadow-soft`) — avoid raw hex colors
in components.

## Contact form

The form currently opens the user's email client via `mailto:`. Replace the
handler in `src/components/site/ContactForm.tsx` with a `fetch` call to your
backend or a server function when you're ready.
