import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { Section } from "@/components/section";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "AI Insights & Field Notes | Keva Systems" },
      { name: "description", content: "Field notes from the frontier of enterprise AI, data engineering, and contract intelligence." },
      { property: "og:title", content: "AI Insights — Keva Systems" },
      { property: "og:description", content: "Practical takes on building AI that moves the business." },
    ],
  }),
  component: InsightsPage,
});

const featured = {
  category: "Generative AI",
  title: "Why most enterprise GenAI pilots stall — and the architecture that ships them.",
  excerpt: "A field guide to the four design decisions that separate a slick demo from a production system your auditors will sign off on.",
  read: "9 min read",
  date: "Apr 18, 2026",
};

const posts = [
  { category: "Data Engineering", title: "Lakehouse vs. warehouse in 2026: a cost-per-query breakdown.", read: "7 min", date: "Apr 12, 2026" },
  { category: "CLM", title: "Clause-level risk scoring: building a playbook your legal team trusts.", read: "6 min", date: "Apr 04, 2026" },
  { category: "Predictive AI", title: "Forecasting that survives contact with reality: drift, retraining, and ground truth.", read: "8 min", date: "Mar 28, 2026" },
  { category: "Streaming", title: "When Kafka is the wrong answer (and what to use instead).", read: "5 min", date: "Mar 19, 2026" },
  { category: "Governance", title: "AI observability: the four signals every production model needs.", read: "7 min", date: "Mar 10, 2026" },
  { category: "Generative AI", title: "RAG isn't a product. Here's how to make it one.", read: "6 min", date: "Feb 28, 2026" },
];

function InsightsPage() {
  return (
    <>
      <Section
        eyebrow="Field Notes"
        title={<>AI insights from the <span className="text-gradient-cyber">frontier of production.</span></>}
        description="No think-pieces. Just lessons from systems running in regulated, mission-critical environments."
      >
        <article className="rounded-3xl glass-strong overflow-hidden grid lg:grid-cols-2">
          <div className="relative bg-gradient-cyber p-12 min-h-[280px] flex items-end">
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="relative text-primary-foreground">
              <div className="text-xs uppercase tracking-[0.2em] opacity-80">Featured · {featured.category}</div>
              <div className="mt-3 font-display text-2xl font-semibold leading-snug">The architecture for shipping enterprise GenAI.</div>
            </div>
          </div>
          <div className="p-10 md:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>{featured.date}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1"><Clock size={12} /> {featured.read}</span>
            </div>
            <h2 className="mt-4 font-display text-2xl md:text-3xl font-semibold tracking-tight leading-tight">{featured.title}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{featured.excerpt}</p>
            <Link to="/insights" className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all">
              Read the full piece <ArrowRight size={14} />
            </Link>
          </div>
        </article>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title} className="group rounded-2xl glass p-7 hover:bg-white/[0.06] transition-all hover:-translate-y-1 duration-500 cursor-pointer">
              <div className="text-xs uppercase tracking-wider text-primary">{p.category}</div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug group-hover:text-gradient-cyber transition-all">{p.title}</h3>
              <div className="mt-6 pt-5 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span>{p.date}</span>
                <span className="inline-flex items-center gap-1"><Clock size={11} /> {p.read}</span>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl glass-strong p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-cyber opacity-[0.08]" />
          <div className="relative max-w-xl mx-auto">
            <h2 className="font-display text-3xl font-semibold">The Keva Brief</h2>
            <p className="mt-3 text-muted-foreground">One signal-rich email per month. Frameworks, teardowns, and field notes. Zero filler.</p>
            <form className="mt-6 flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="you@company.com" className="flex-1 rounded-md glass px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              <button type="submit" className="rounded-md bg-gradient-cyber px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all">Subscribe</button>
            </form>
          </div>
        </div>
      </Section>
    </>
  );
}
