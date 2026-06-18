const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#features", label: "Features" },
  { href: "#modules", label: "Modules" },
  { href: "#security", label: "Security" },
  { href: "#getting-started", label: "Getting started" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-footer-bg text-footer-fg">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="font-bold text-lg">CloudBilling</div>
            <p className="mt-3 text-sm text-footer-muted max-w-xs">
              One controlled environment for billing, inventory, purchasing, and reports.
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold mb-3">Navigate</div>
            <ul className="space-y-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-footer-muted hover:text-footer-hover transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold mb-3">Legal</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-footer-muted hover:text-footer-hover">Privacy policy</a></li>
              <li><a href="#" className="text-footer-muted hover:text-footer-hover">Terms of service</a></li>
              <li><a href="#contact" className="text-footer-muted hover:text-footer-hover">Support</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-footer-muted">
          <div>© {new Date().getFullYear()} CloudBilling. All rights reserved.</div>
          <div>Built for retail, wholesale, distribution & service teams.</div>
        </div>
      </div>
    </footer>
  );
}

