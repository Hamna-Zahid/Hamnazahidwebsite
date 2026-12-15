import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

const calendlyUrl = "https://calendly.com/ask-hamnazahid/new-meeting";

const services = {
  "ai-infrastructure-maintenance": {
    title: "AI Infrastructure Maintenance for Startups",
    description: "Ongoing maintenance, monitoring, troubleshooting and optimization for startup AI infrastructure.",
    intro: "Keep your AI systems reliable after the first launch. I monitor, maintain and improve production models, retrieval pipelines, deployments and cloud infrastructure.",
    deliverables: ["Production health monitoring", "Incident response and root-cause analysis", "Dependency and model upgrades", "Cost and latency optimization", "Reliability and documentation improvements"],
    outcomes: ["Fewer production incidents", "Predictable operational ownership", "Lower infrastructure and inference cost", "Safer releases and upgrades"]
  },
  "fractional-ai-infrastructure-engineer": {
    title: "Fractional AI Infrastructure Engineer",
    description: "A senior fractional AI infrastructure engineer for startups that need production AI expertise without a full-time hire.",
    intro: "Add embedded AI platform leadership and hands-on engineering capacity to your team on a flexible monthly basis.",
    deliverables: ["Architecture and technical roadmap", "LLMOps and MLOps implementation", "Cloud and Kubernetes engineering", "Team mentoring and technical reviews", "Production readiness assessments"],
    outcomes: ["Senior expertise on demand", "Faster technical decisions", "A practical production roadmap", "Lower hiring and ramp-up risk"]
  },
  "freelance-ai-infrastructure-engineer": {
    title: "Freelance AI Infrastructure Engineer",
    description: "Freelance AI infrastructure engineering for LLM, RAG, MLOps and cloud AI projects.",
    intro: "Engage an independent engineer for defined AI infrastructure projects, assessments or implementation work.",
    deliverables: ["AI architecture design", "RAG and LLM pipeline engineering", "MLOps and deployment automation", "Cloud infrastructure as code", "Performance and reliability testing"],
    outcomes: ["A clear implementation scope", "Production-ready deliverables", "Remote-first collaboration", "Documentation and handover"]
  },
  "llmops-consultant": {
    title: "LLMOps Consultant / Contractor",
    description: "LLMOps consulting and contracting for reliable, observable and cost-efficient LLM applications.",
    intro: "Build the evaluation, deployment and monitoring discipline needed to operate generative AI systems in production.",
    deliverables: ["LLM evaluation frameworks", "Prompt and model regression testing", "Tracing, logging and alerting", "Serving and inference optimization", "Cost budgets and controls"],
    outcomes: ["Repeatable quality measurement", "Faster model and prompt releases", "Visible latency and cost", "Controlled failure handling"]
  },
  "rag-pipeline-maintenance": {
    title: "RAG Pipeline Maintenance and Support",
    description: "Production RAG pipeline maintenance for retrieval quality, indexing, freshness and reliability.",
    intro: "Diagnose and improve retrieval systems that are drifting, expensive or failing in real-world use.",
    deliverables: ["Retrieval quality evaluation", "Chunking and indexing improvements", "Hybrid search and reranking", "Embedding and vector database operations", "Freshness and reindexing automation"],
    outcomes: ["More accurate grounded answers", "Lower retrieval costs", "Reliable document updates", "Observable search quality"]
  },
  "ai-production-support-retainer": {
    title: "AI Production Support Retainer",
    description: "Month-to-month production AI support, maintenance and optimization from a dedicated AI infrastructure engineer.",
    intro: "A retainer provides ongoing engineering ownership for existing AI infrastructure, with monitoring, maintenance and prioritized improvements.",
    deliverables: ["Monthly support capacity", "Production monitoring and response", "Security and dependency maintenance", "Reliability backlog", "Regular technical review"],
    outcomes: ["Starting at $3,000+ per month", "Month-to-month engagement", "30 days notice", "Remote and async-friendly support"]
  },
  "hire-ai-engineer-for-startup": {
    title: "Hire an AI Engineer for Your Startup",
    description: "Monthly AI engineering retainers for startups that need production AI expertise without full-time hiring.",
    intro: "Work with an AI engineer monthly to design, ship and maintain a practical, measurable production AI system.",
    deliverables: ["Scoped monthly roadmap", "Hands-on implementation", "Architecture and code reviews", "Production operations", "Stakeholder reporting"],
    outcomes: ["Flexible monthly capacity", "Clear deliverables and priorities", "Startup-oriented engineering", "No full-time hiring overhead"]
  }
} as const;

type ServiceSlug = keyof typeof services;

export function generateStaticParams() {
  return (Object.keys(services) as ServiceSlug[]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!(slug in services)) return {};
  const service = services[slug as ServiceSlug];
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${slug}` },
    keywords: [service.title, "AI infrastructure engineer", "startup AI", "LLMOps", "RAG", "remote contractor"]
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(slug in services)) notFound();
  const service = services[slug as ServiceSlug];

  return (
    <main>
      <section className="expertise-hero shell">
        <Link className="expertise-back" href="/#services">← Back to services</Link>
        <div className="section-label"><span>/</span> AI INFRASTRUCTURE SERVICE</div>
        <div className="expertise-hero-grid">
          <h1>{service.title.split(" ").slice(0, -2).join(" ")}<br/><em>{service.title.split(" ").slice(-2).join(" ")}</em></h1>
          <p>{service.intro}</p>
        </div>
      </section>
      <section className="expertise-overview">
        <div className="shell expertise-overview-grid">
          <div className="section-label"><span>01</span> / SCOPE</div>
          <div className="expertise-copy"><p>{service.description}</p></div>
        </div>
      </section>
      <section className="expertise-section section shell">
        <div className="expertise-section-heading">
          <div className="section-label"><span>02</span> / DELIVERABLES</div>
          <h2>What is<br/><em>included.</em></h2>
        </div>
        <div className="expertise-list">
          {service.deliverables.map((item, index) => (
            <div className="expertise-list-row" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p><ArrowUpRight size={17}/>
            </div>
          ))}
        </div>
      </section>
      <section className="expertise-closing">
        <div className="shell expertise-closing-grid">
          <h2>Discuss your<br/><em>AI infrastructure needs.</em></h2>
          <div>
            <p>Available for remote engagements across US, EU and UK working hours. Pakistan time zone: PKT (UTC+5).</p>
            <a className="contact-button contact-button-primary" href={calendlyUrl} target="_blank" rel="noreferrer">Book a call <ArrowUpRight size={14}/></a>
          </div>
        </div>
      </section>
    </main>
  );
}
