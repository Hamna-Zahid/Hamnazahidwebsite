import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Infrastructure for Startups: Design, Pitfalls, and Optimization",
  description: "A practical guide to AI infrastructure for startups: architecture, production pitfalls, LLM costs, RAG, monitoring and team decisions.",
  alternates: { canonical: "/guides/ai-infrastructure-for-startups" }
};

const articles = [
  ["how-ai-infrastructure-is-designed", "How AI infrastructure is designed", "Architecture layers from ingestion and vector search to serving and monitoring."],
  ["10-ai-infrastructure-pitfalls", "10 AI infrastructure pitfalls", "The failure patterns that repeatedly break startup AI systems in production."],
  ["cut-llm-costs", "How to cut LLM costs by 30–70%", "Caching, routing, model selection, prompt trimming and batching."],
  ["optimize-quality-without-raising-cost", "Optimize quality without raising cost", "Evaluation, retrieval tuning and guardrails that improve outcomes."],
  ["monitor-an-llm-app", "How to monitor an LLM app", "What to log, when to alert and how to detect quality drift."],
  ["rag-in-production", "RAG in production", "Why retrieval demos pass and production RAG systems fail at scale."],
  ["fractional-vs-full-time-ai-infrastructure-engineer", "Fractional vs. full-time AI engineer", "When a fractional AI infrastructure engineer is the better hiring decision."],
  ["ai-infrastructure-maintenance-checklist", "AI infrastructure maintenance checklist", "A practical operational checklist for keeping AI systems healthy."],
  ["ai-infrastructure-retainer", "What an AI infrastructure retainer includes", "Scope, responsibilities, capacity and typical monthly pricing."],
  ["ai-infrastructure-incident-postmortem", "AI infrastructure incident postmortem", "An anonymized cost spike with measurements, causes and fixes."]
] as const;

export default function GuideHubPage() {
  return (
    <main>
      <header className="topbar">
        <Link className="wordmark" href="/">HZ<span>.</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/#about">About</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/guides/ai-infrastructure-for-startups">AI Infra Guide</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <Link className="nav-contact" href="/#contact">Get in touch <ArrowUpRight size={14}/></Link>
      </header>
      <section className="expertise-hero shell">
        <Link className="expertise-back" href="/">← Home</Link>
        <div className="section-label"><span>/</span> THE AI INFRA GUIDE</div>
        <div className="expertise-hero-grid">
          <h1>AI Infrastructure<br/><em>for startups.</em></h1>
          <p>A practical field guide for founders and engineering teams shipping reliable, measurable AI systems—not another collection of tool lists.</p>
        </div>
      </section>
      <section className="expertise-overview">
        <div className="shell expertise-overview-grid">
          <div className="section-label"><span>01</span> / THE SYSTEM</div>
          <div className="expertise-copy">
            <p>Production AI infrastructure is the set of architecture, delivery and operating decisions that keep an application correct, fast, observable and affordable after launch.</p>
            <p>Start by measuring real workloads. Then separate your system into ingestion, retrieval, orchestration, model serving and monitoring. Optimize the bottleneck that is actually limiting the product.</p>
          </div>
        </div>
      </section>
      <section className="guide-start section shell">
        <div className="expertise-section-heading">
          <div className="section-label"><span>01</span> / START HERE</div>
          <h2>Five layers of a<br/><em>production AI system.</em></h2>
        </div>
        <div className="infra-layers" aria-label="AI infrastructure architecture layers">
          <div><span>01</span><strong>Ingestion</strong><p>Sources, validation, chunking and metadata.</p></div>
          <div><span>02</span><strong>Retrieval</strong><p>Indexing, vectors, hybrid search and reranking.</p></div>
          <div><span>03</span><strong>Orchestration</strong><p>Prompts, tools, workflows, retries and policies.</p></div>
          <div><span>04</span><strong>Serving</strong><p>APIs, model routing, inference and GPU capacity.</p></div>
          <div><span>05</span><strong>Operations</strong><p>Evals, traces, logs, alerts and cost controls.</p></div>
        </div>
        <div className="guide-actions">
          <Link className="contact-button contact-button-primary" href="/guides/how-ai-infrastructure-is-designed">Read: How AI infrastructure is designed <ArrowUpRight size={14}/></Link>
          <Link className="text-link" href="/guides/ai-infrastructure-maintenance-checklist">Open the maintenance checklist <ArrowUpRight size={14}/></Link>
        </div>
      </section>
      <section className="expertise-section section shell">
        <div className="expertise-section-heading">
          <div className="section-label"><span>02</span> / GUIDE INDEX</div>
          <h2>Build and operate<br/><em>with confidence.</em></h2>
        </div>
        <div className="expertise-list">
          {articles.map(([slug, title, summary], index) => (
            <Link className="expertise-list-row guide-index-row" href={`/guides/${slug}`} key={slug}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><p>{title}</p><small>{summary}</small></div>
              <ArrowUpRight size={17}/>
            </Link>
          ))}
        </div>
      </section>
      <section className="expertise-closing">
        <div className="shell expertise-closing-grid">
          <h2>Need an expert to<br/><em>apply this guide?</em></h2>
          <div>
            <p>Get help with architecture, cost, RAG, LLMOps or an ongoing production support engagement.</p>
            <Link className="contact-button contact-button-primary" href="/#contact">Discuss your system <ArrowUpRight size={14}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
