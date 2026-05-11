import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, BarChart3, Activity, Brain, Bot, Network } from "lucide-react";
import { ServicePage, type ServicePageData } from "@/components/service-page";

export const Route = createFileRoute("/services/ai-ml")({
  head: () => ({
    meta: [
      { title: "AI/ML Solutions — Production Intelligence | Keva Systems" },
      { name: "description", content: "Generative AI, predictive analytics, and neural optimization embedded in workflows that move revenue." },
      { property: "og:title", content: "AI/ML Solutions — Keva Systems" },
      { property: "og:description", content: "From prototype to production-grade intelligence." },
    ],
  }),
  component: () => <ServicePage data={data} />,
});

const data: ServicePageData = {
  eyebrow: "AI / ML Solutions",
  title: <>Turn unstructured data into <span className="text-gradient-cyber">actionable intelligence.</span></>,
  hero: {
    headline: "AI",
    sub: "We embed generative AI, predictive models, and neural networks into the workflows that drive your revenue — with the observability and governance to keep them trustworthy.",
    cta: "Book AI Consultation",
  },
  capabilities: [
    { icon: Sparkles, title: "Generative AI & RAG", desc: "Domain-tuned LLMs, retrieval pipelines, and copilots embedded in your products." },
    { icon: BarChart3, title: "Predictive analytics", desc: "Forecasting, churn, demand, and propensity models with measurable lift." },
    { icon: Activity, title: "Neural optimization", desc: "Model compression, distillation, and inference acceleration." },
    { icon: Brain, title: "Custom model training", desc: "Fine-tuned transformers and computer vision built on your proprietary data." },
    { icon: Bot, title: "AI agents & copilots", desc: "Multi-step agents that automate research, support, and back-office workflows." },
    { icon: Network, title: "MLOps & governance", desc: "CI/CD for models, drift detection, and explainability you can defend." },
  ],
  problems: [
    { problem: "Scattered unstructured data across tools and PDFs", solution: "Unified RAG pipelines that turn every document into an answerable knowledge source." },
    { problem: "Predictive models that look great in notebooks but fail in production", solution: "MLOps pipelines with monitoring, drift alerts, and automated retraining." },
    { problem: "Manual repetitive workflows draining team capacity", solution: "AI agents and copilots that automate triage, summarization, and decisions." },
  ],
  impact: [
    { metric: "35%", label: "Improvement in forecasting accuracy" },
    { metric: "4×", label: "Faster knowledge retrieval for support teams" },
    { metric: "60%", label: "Reduction in manual review workload" },
  ],
  caseStudy: {
    before: "A specialty insurer reviewed 8,000 claims per month manually — average triage time was 47 minutes per claim.",
    after: "An AI triage copilot reads claims, scores risk, and routes them in under 90 seconds — recovering 5,400 analyst hours every month.",
  },
  process: [
    { title: "Discover", desc: "We audit your data, workflows, and the highest-leverage AI use cases." },
    { title: "Design", desc: "We architect the model, retrieval, and evaluation strategy tailored to your domain." },
    { title: "Deploy", desc: "We ship to production with monitoring, governance, and a roadmap to scale." },
  ],
  faqs: [
    { q: "How long does an AI engagement take?", a: "Most production pilots ship in 8–12 weeks. We start with a 2-week discovery to derisk scope, then iterate weekly." },
    { q: "Can this integrate with our existing systems?", a: "Yes. We integrate with Salesforce, SAP, Snowflake, ServiceNow, custom APIs, and any system with a stable interface." },
    { q: "Is our data secure?", a: "We deploy in your VPC or private tenancy. SOC 2 Type II controls, encryption in transit and at rest, no model training on your data without explicit opt-in." },
    { q: "Which model providers do you work with?", a: "OpenAI, Anthropic, Google, AWS Bedrock, plus open-weights (Llama, Mistral) and self-hosted options when sovereignty matters." },
  ],
};
