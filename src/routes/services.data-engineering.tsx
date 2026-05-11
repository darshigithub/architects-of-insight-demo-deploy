import { createFileRoute } from "@tanstack/react-router";
import { GitBranch, Activity, Database, Layers, ShieldCheck, LineChart } from "lucide-react";
import { ServicePage, type ServicePageData } from "@/components/service-page";

export const Route = createFileRoute("/services/data-engineering")({
  head: () => ({
    meta: [
      { title: "Data Engineering — Lakehouse & Streaming | Keva Systems" },
      { name: "description", content: "Pipelines, warehouses, and real-time architectures engineered for cost, speed, and governance." },
      { property: "og:title", content: "Data Engineering — Keva Systems" },
      { property: "og:description", content: "A single source of truth that scales with your ambition." },
    ],
  }),
  component: () => <ServicePage data={data} />,
});

const data: ServicePageData = {
  eyebrow: "Data Engineering",
  title: <>One source of <span className="text-gradient-cyber">trusted truth.</span></>,
  hero: {
    headline: "Data",
    sub: "Lakehouse architectures, streaming pipelines, and warehouses engineered for cost, speed, and governance — so every team and model draws from clean data.",
    cta: "Get Data Audit",
  },
  capabilities: [
    { icon: GitBranch, title: "ETL / ELT pipelines", desc: "dbt-driven transformations with full lineage, testing, and CI." },
    { icon: Activity, title: "Real-time streaming", desc: "Kafka, Flink, and CDC architectures for sub-second freshness." },
    { icon: Database, title: "Warehouse & lakehouse", desc: "Snowflake, Databricks, BigQuery — designed for cost discipline." },
    { icon: Layers, title: "Data modeling", desc: "Dimensional, Data Vault, and One Big Table — chosen for the question, not the trend." },
    { icon: ShieldCheck, title: "Governance & quality", desc: "Catalogs, contracts, PII tagging, and automated quality gates." },
    { icon: LineChart, title: "Analytics enablement", desc: "Self-serve semantic layers that put metrics one click away." },
  ],
  problems: [
    { problem: "Slow reporting systems — dashboards that lag a day behind reality", solution: "Streaming pipelines and pre-aggregated marts that refresh in seconds, not hours." },
    { problem: "Data silos between product, finance, and revenue teams", solution: "A unified lakehouse with a governed semantic layer — one number, one source." },
    { problem: "Soaring warehouse bills with no clear owner", solution: "Cost-aware modeling, query observability, and chargeback dashboards your CFO understands." },
  ],
  impact: [
    { metric: "40%", label: "Faster reporting and dashboard refresh" },
    { metric: "55%", label: "Reduction in warehouse spend after tuning" },
    { metric: "10×", label: "More events ingested without scaling team" },
  ],
  caseStudy: {
    before: "A B2B SaaS company waited 6 hours for nightly batches and paid $48k/month for a Snowflake warehouse no one understood.",
    after: "A redesigned lakehouse with streaming CDC delivers near real-time data at $19k/month — and product, finance, and CS share the same metrics.",
  },
  process: [
    { title: "Discover", desc: "We map your sources, downstream consumers, and the metrics that actually drive decisions." },
    { title: "Design", desc: "We architect the lakehouse, streaming layer, and semantic model for your scale." },
    { title: "Deploy", desc: "We migrate, monitor, and hand off to your team with playbooks and training." },
  ],
  faqs: [
    { q: "Which data platforms do you work with?", a: "Snowflake, Databricks, BigQuery, Redshift, plus open-source stacks (Iceberg, Trino, ClickHouse). We pick based on workload, not vendor relationships." },
    { q: "Can you migrate us off legacy systems?", a: "Yes. We've moved teams off Oracle, Teradata, and homegrown ETL with zero-downtime cutovers." },
    { q: "Do you handle real-time use cases?", a: "Kafka, Flink, Materialize, and CDC — production-grade streaming with sub-second latency." },
    { q: "How do you ensure data quality?", a: "Data contracts, dbt tests, Great Expectations or Soda, and SLA dashboards. Quality is enforced at the pipeline, not after." },
  ],
};
