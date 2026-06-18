import { TrendingUp, Receipt, Package, Users } from "lucide-react";

export function HeroMock() {
  return (
    <div className="relative animate-float">
      <div className="absolute -inset-6 bg-primary/10 rounded-3xl blur-2xl animate-pulse-soft" aria-hidden />
      <div className="relative bg-surface rounded-2xl border border-border shadow-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <div className="ml-3 text-xs text-muted-foreground">app.cloudbilling — Dashboard</div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <Tile icon={<Receipt className="h-4 w-4" />} label="Invoices today" value="42" />
          <Tile icon={<TrendingUp className="h-4 w-4" />} label="Revenue (mo)" value="$184k" />
          <Tile icon={<Package className="h-4 w-4" />} label="SKUs in stock" value="1,287" />
          <Tile icon={<Users className="h-4 w-4" />} label="Active users" value="18" />
        </div>

        <div className="rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Sales — last 7 days</div>
            <div className="text-xs text-emerald-600 font-medium">+12.4%</div>
          </div>
          <svg viewBox="0 0 300 90" className="w-full h-24" aria-hidden>
            <defs>
              <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,70 L40,55 L80,60 L120,40 L160,48 L200,28 L240,35 L300,18 L300,90 L0,90 Z"
              fill="url(#chart-fill)"
            />
            <path
              d="M0,70 L40,55 L80,60 L120,40 L160,48 L200,28 L240,35 L300,18"
              fill="none"
              stroke="#0d9488"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-draw-line"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Tile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border p-3 transition-colors hover:border-primary/30">
      <div className="flex items-center gap-2 text-muted-foreground text-xs">
        <span className="grid place-items-center h-6 w-6 rounded-md bg-primary/10 text-primary">{icon}</span>
        {label}
      </div>
      <div className="mt-1.5 text-xl font-bold text-foreground">{value}</div>
    </div>
  );
}

