import { useState } from "react";
import { TrendingUp } from "lucide-react";

function fmt(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

export function RoiCalculator() {
  const [revenue, setRevenue] = useState(50_000_000);
  const [ops, setOps] = useState(15);
  const [contracts, setContracts] = useState(1200);

  // Simple, defensible model
  const opsSavings = revenue * (ops / 100) * 0.22;
  const contractSavings = contracts * 850;
  const aiUpside = revenue * 0.018;
  const total = opsSavings + contractSavings + aiUpside;
  const investment = 380_000;
  const roi = ((total - investment) / investment) * 100;

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3 rounded-2xl glass p-7 md:p-10 space-y-8">
        <Slider label="Annual revenue" value={revenue} min={5_000_000} max={500_000_000} step={1_000_000} format={fmt} onChange={setRevenue} />
        <Slider label="Operations as % of revenue" value={ops} min={5} max={40} step={1} format={(v) => `${v}%`} onChange={setOps} />
        <Slider label="Active contracts per year" value={contracts} min={50} max={20_000} step={50} format={(v) => v.toLocaleString()} onChange={setContracts} />
      </div>

      <div className="lg:col-span-2 rounded-2xl glass-strong p-7 md:p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-cyber opacity-[0.08]" />
        <div className="relative">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
            <TrendingUp size={14} className="text-primary" /> Projected annual impact
          </div>
          <div className="mt-3 font-display text-5xl font-semibold text-gradient-cyber">
            {fmt(total)}
          </div>
          <div className="mt-8 space-y-4 text-sm">
            <Row label="Operations efficiency" value={fmt(opsSavings)} />
            <Row label="CLM automation savings" value={fmt(contractSavings)} />
            <Row label="AI revenue upside" value={fmt(aiUpside)} />
          </div>
          <div className="mt-8 pt-6 border-t border-border">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Estimated ROI in year one</div>
            <div className="mt-1 font-display text-3xl font-semibold">{roi.toFixed(0)}%</div>
            <div className="mt-1 text-xs text-muted-foreground">Based on a typical {fmt(investment)} engagement.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label, value, min, max, step, format, onChange,
}: {
  label: string; value: number; min: number; max: number; step: number;
  format: (v: number) => string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <label className="text-sm text-muted-foreground">{label}</label>
        <div className="font-display text-lg font-semibold text-foreground">{format(value)}</div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none bg-white/10 accent-[oklch(0.72_0.17_220)] cursor-pointer"
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono text-foreground">{value}</span>
    </div>
  );
}
