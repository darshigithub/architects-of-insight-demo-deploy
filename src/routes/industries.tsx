import { createFileRoute } from "@tanstack/react-router";
import { Building2, Landmark, HeartPulse, ShoppingBag, Truck, Scale } from "lucide-react";
import { Section } from "@/components/section";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | Keva Systems" },
      { name: "description", content: "Enterprise AI, data, and contract intelligence deployments across financial services, healthcare, logistics, retail, legal, and the public sector." },
      { property: "og:title", content: "Industries — Keva Systems" },
      { property: "og:description", content: "Where our AI and data engineering work moves the P&L." },
    ],
  }),
  component: IndustriesPage,
});

const industries = [
  { icon: Landmark, name: "Financial Services", desc: "Risk modeling, KYC automation, and contract intelligence for banks, insurers, and asset managers.", outcomes: ["Faster underwriting", "Real-time fraud signals", "Reg-ready audit trails"] },
  { icon: HeartPulse, name: "Healthcare & Life Sciences", desc: "HIPAA-aligned data platforms, clinical NLP, and trial document intelligence.", outcomes: ["Faster trial timelines", "Clinical document NLP", "PHI-safe pipelines"] },
  { icon: Truck, name: "Logistics & Supply Chain", desc: "Real-time demand forecasting, route optimization, and supplier contract analysis.", outcomes: ["Margin lift", "Sub-second telemetry", "Supplier risk visibility"] },
  { icon: ShoppingBag, name: "Retail & E-commerce", desc: "Personalization engines, inventory intelligence, and merchandising copilots.", outcomes: ["Conversion uplift", "Smarter inventory", "Generative merchandising"] },
  { icon: Scale, name: "Legal & Professional Services", desc: "Contract intelligence, matter analytics, and AI-assisted drafting.", outcomes: ["Review cycle ↓ 75%", "Risk scoring at scale", "Obligation tracking"] },
  { icon: Building2, name: "Public Sector & Enterprise", desc: "Modernized data platforms with sovereign deployment options and strict governance.", outcomes: ["Sovereign deployments", "Citizen-grade UX", "Auditable AI"] },
];

function IndustriesPage() {
  return (
    <Section
      eyebrow="Industries"
      title={<>Where intelligence <span className="text-gradient-cyber">moves the P&L.</span></>}
      description="Verticalized playbooks built from real deployments — not slideware."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {industries.map((i) => (
          <div key={i.name} className="group rounded-2xl glass p-7 hover:bg-white/[0.06] transition-all hover:-translate-y-1 duration-500">
            <div className="h-11 w-11 rounded-lg bg-gradient-cyber flex items-center justify-center text-primary-foreground shadow-glow">
              <i.icon size={20} />
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold">{i.name}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{i.desc}</p>
            <div className="mt-5 pt-5 border-t border-border space-y-2">
              {i.outcomes.map((o) => (
                <div key={o} className="text-xs text-foreground/85 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-primary" /> {o}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
