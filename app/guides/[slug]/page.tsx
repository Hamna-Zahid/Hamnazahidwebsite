import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

const calendlyUrl = "https://calendly.com/ask-hamnazahid/new-meeting";

const articles = {
  "how-ai-infrastructure-is-designed": {
    title: "How AI infrastructure is designed",
    intro: "A production AI system is a pipeline of independently measurable layers: ingestion, retrieval, orchestration, serving and monitoring.",
    sections: [
      ["1. Establish workload requirements", "Record expected requests per minute, acceptable p95 latency, answer quality, cost ceiling and recovery objectives. A 20 ms internal search and a 4-second generated answer have different architecture budgets."],
      ["2. Separate ingestion and serving", "Keep document ingestion, chunking, embedding, metadata extraction and reindexing outside request-time serving. Independent jobs make backfills and schema changes safer."],
      ["3. Measure retrieval and generation", "Test retrieval hit rate and answer correctness separately. Teams that only measure a final answer often cannot tell whether the model or context caused a failure."],
      ["4. Observe each boundary", "Log request IDs, model and prompt versions, retrieval IDs, latency, token counts, tool calls and outcome status. Avoid logging raw secrets or unnecessary personal data."]
    ]
  },
  "10-ai-infrastructure-pitfalls": {
    title: "10 AI infrastructure pitfalls that break startups",
    intro: "Most incidents are not model failures. They come from missing boundaries, weak measurement and infrastructure assumptions that worked only in a demo.",
    sections: [
      ["No quality baseline", "Before tuning, define a golden set and baseline score. Otherwise, a system change may feel better while becoming objectively worse."],
      ["Unlimited tool or retry loops", "Set maximum steps, timeouts and spend limits. An agent retry storm can create a cost incident without adding useful output."],
      ["No retrieval freshness strategy", "Track source timestamps and reindex after failures. Stale results are especially costly when the source is frequently updated."],
      ["Oversized context windows", "Measure whether retrieved context improves quality. Large prompts increase latency and can bury relevant evidence."],
      ["Ignoring p95 latency", "Average latency hides slow requests. Monitor p95 and p99 across retrieval, generation and downstream tools."],
      ["Missing model fallbacks", "Use a degradation path for provider outages, but test whether it remains acceptable for the customer workflow."],
      ["Secrets embedded in prompts", "Keep credentials and private identifiers out of prompts. Use scoped tool credentials and server-side authorization."],
      ["No cost attribution", "Tag requests by customer, feature and model. Without attribution, a noisy tenant or experiment can consume the entire budget."],
      ["Deploying prompts without versioning", "Store prompt, retrieval and model versions together so regressions can be reconstructed and rolled back."],
      ["Optimizing before profiling", "Measure where time and cost are spent. Premature GPU or vector database changes often add complexity without improving the bottleneck."]
    ]
  },
  "cut-llm-costs": {
    title: "How to cut LLM costs by 30–70%",
    intro: "The fastest savings usually come from routing and retrieval discipline—not simply moving to a weaker model.",
    sections: [
      ["Measure cost per successful task", "Track cost per accepted answer, completed workflow or resolved support ticket. A cheap model with more retries can be more expensive overall."],
      ["Cache at the right boundary", "Cache deterministic prompt fragments, repeated retrievals and final responses where the answer is safe to reuse. Define strict cache keys and expiry."],
      ["Route by task difficulty", "Send simple classification and extraction to smaller models; reserve stronger models for difficult or low-confidence cases."],
      ["Trim inputs", "Remove boilerplate instructions, duplicate context and irrelevant retrieval chunks. Measure quality after each reduction."],
      ["Batch and use continuous batching", "For background workloads, batch compatible jobs. For serving, continuous batching can improve GPU utilization while preserving latency thresholds."],
      ["Set budgets and fallbacks", "Apply feature, tenant and workflow budgets. Degrade gracefully with caching or smaller models instead of failing open."]
    ]
  },
  "optimize-quality-without-raising-cost": {
    title: "Optimize quality without raising cost",
    intro: "Quality improves most reliably when evaluation identifies whether retrieval, context assembly or generation is failing.",
    sections: [
      ["Create representative test sets", "Use real questions, edge cases and known difficult examples. Sample by task rather than by evenly distributing random prompts."],
      ["Evaluate retrieval separately", "Measure recall and precision at relevant context counts. A final-answer score may hide the fact that the correct evidence was never retrieved."],
      ["Tune retrieval before generation", "Improve chunk boundaries, metadata filters, hybrid search and reranking before paying for a larger model."],
      ["Add narrow guardrails", "Validate output schemas and critical claims. Guardrails should prevent known failure modes rather than rewrite every response."],
      ["Run prompt regression tests", "Compare model and prompt changes against the same golden set. Reject changes that improve demos but regress frequent or high-risk cases."]
    ]
  },
  "monitor-an-llm-app": {
    title: "How to monitor an LLM app",
    intro: "Good monitoring connects technical signals to evidence of task quality and business impact.",
    sections: [
      ["Log the request lifecycle", "Capture request ID, service, model, prompt version, retrieval document IDs, tool calls, latency, tokens and terminal status."],
      ["Alert on user-visible symptoms", "Track error rate, p95 latency, timeout rate, empty answers and repeated retries. Avoid alerting solely on infrastructure CPU."],
      ["Measure quality continuously", "Use sampled human review, user feedback and bounded automated checks. Alert on material drops against a stable baseline."],
      ["Detect drift and cost spikes", "Monitor retrieval recall, output length, refusal rate and cost per resolved task. Segment results by model and feature."],
      ["Preserve privacy", "Redact secrets and personal data, define retention, and limit log access. Observability should not create a new data-exposure path."]
    ]
  },
  "rag-in-production": {
    title: "RAG in production: demos versus scale",
    intro: "RAG works in demos because retrieval is curated. Production requires fresh documents, ambiguous questions, access control and observable failures.",
    sections: [
      ["Define retrieval permissions", "Every indexed chunk needs the same access boundaries as its source. Filtering after retrieval is late and can leak sensitive material."],
      ["Measure chunking", "Chunk size affects both recall and answer grounding. Test overlap and metadata in relation to real query types."],
      ["Separate search and generation", "Instrument retrieval recall, reranking and final answer quality independently. It prevents teams from blaming the model for missing evidence."],
      ["Manage freshness", "Track source changes and incremental indexing. A successful index build is not enough if updates are stale."],
      ["Test distributed failures", "Verify behavior when the vector store, reranker or source system times out. A fallback should be explicit and explainable."]
    ]
  },
  "fractional-vs-full-time-ai-infrastructure-engineer": {
    title: "Fractional vs. full-time AI infrastructure engineer",
    intro: "The choice depends on the workload required each month, the urgency of decisions and whether the work can sustain a senior hire.",
    sections: [
      ["Choose fractional for bounded complexity", "A fractional engineer fits architecture reviews, migration planning, incident stabilization, implementation sprints and team enablement."],
      ["Choose full-time for continuous ownership", "Hire full-time when an internal roadmap needs every-day ownership, large team coordination or deep long-term product context."],
      ["Measure the real capacity gap", "Four product-critical days per month is not the same as a permanent operations role. Define the work, response window and internal owners."],
      ["Plan handover", "Document architecture, decisions, runbooks and backlog. Fractional capacity should improve the team rather than create an unavailable expert dependency."]
    ]
  },
  "ai-infrastructure-maintenance-checklist": {
    title: "AI infrastructure maintenance checklist",
    intro: "Use this checklist weekly for live systems and after major releases. Prioritize items that could affect correctness or availability.",
    sections: [
      ["Availability and latency", "Check p95/p99 latency, provider availability, queue depth, timeouts and degraded fallback usage."],
      ["Quality and safety", "Review the golden set, sampled responses, refusals, schema failures and known high-risk cases."],
      ["Cost and capacity", "Review cost per task, token growth, GPU utilization, tenant spikes and budget headroom."],
      ["Data and retrieval", "Verify source sync, index freshness, access control, failed jobs and document coverage."],
      ["Security and dependencies", "Review credential rotation, dependency advisories, model/provider changes and access logs."],
      ["Recovery readiness", "Test restore, rollback and incident communication paths. Confirm owners and escalation routes."]
    ]
  },
  "ai-infrastructure-retainer": {
    title: "What an AI infrastructure retainer includes",
    intro: "A useful retainer assigns capacity to production ownership—not vague “AI consulting” hours.",
    sections: [
      ["Define the scope", "List supported systems, response targets, included investigations and the backlog the engagement owns."],
      ["Separate maintenance from projects", "Reserve capacity for monitoring and incidents, and time-box improvement projects against measurable outcomes."],
      ["Publish monthly priorities", "Review the reliability, quality and cost backlog with named owners and acceptance criteria."],
      ["Set handoff expectations", "Use runbooks, architecture notes and issue history so work remains understandable after the engagement."],
      ["Typical starting point", "A small startup retainer often starts at $3,000 per month and scales with supported environments, incident coverage and implementation scope."]
    ]
  },
  "ai-infrastructure-incident-postmortem": {
    title: "AI infrastructure incident postmortem",
    intro: "This anonymized example shows how a cost spike can reveal weak attribution and unbounded request behavior.",
    sections: [
      ["Impact", "Over 6 hours, inference cost rose roughly 4.8× while successful task completions rose only 12%. The spike was concentrated in one workflow."],
      ["Root cause", "The agent retried tool calls without a maximum step count. A downstream timeout caused repeated context growth and a more expensive model fallback."],
      ["Fix 1: Bound execution", "Added maximum steps, wall-clock timeout and total cost limit per request."],
      ["Fix 2: Improve attribution", "Added tenant, feature and model tags to every trace so the source of cost could be identified immediately."],
      ["Fix 3: Add rollout safeguards", "Added error-rate and cost-rate alerts, plus a feature kill switch for the failing workflow."],
      ["Result", "Cost per successful task returned close to the previous 30-day median, and repeated tool failures stopped triggering unlimited retry work."]
    ]
  }
} as const;

type ArticleSlug = keyof typeof articles;

export function generateStaticParams() {
  return (Object.keys(articles) as ArticleSlug[]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!(slug in articles)) return {};
  const article = articles[slug as ArticleSlug];
  return {
    title: article.title,
    description: article.intro,
    alternates: { canonical: `/guides/${slug}` }
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(slug in articles)) notFound();
  const article = articles[slug as ArticleSlug];

  return (
    <main>
      <article>
        <header className="article-hero shell">
          <Link className="expertise-back" href="/guides/ai-infrastructure-for-startups">← AI Infrastructure Guide</Link>
          <div className="section-label"><span>/</span> GUIDE ARTICLE</div>
          <h1>{article.title}</h1>
          <p className="article-intro">{article.intro}</p>
        </header>
        <div className="article-layout shell">
          <aside>
            <span>RELATED SERVICES</span>
            <Link href="/services/ai-infrastructure-maintenance">AI infrastructure maintenance <ArrowUpRight size={13}/></Link>
            <Link href="/services/llmops-consultant">LLMOps consultant <ArrowUpRight size={13}/></Link>
            <Link href="/services/rag-pipeline-maintenance">RAG pipeline support <ArrowUpRight size={13}/></Link>
          </aside>
          <div className="article-body">
            {article.sections.map(([heading, copy]) => (
              <section key={heading}>
                <h2>{heading}</h2>
                <p>{copy}</p>
              </section>
            ))}
          </div>
        </div>
      </article>
      <section className="expertise-closing">
        <div className="shell expertise-closing-grid">
          <h2>Put this plan<br/><em>into production.</em></h2>
          <div>
            <p>Discuss scope, constraints and measurable outcomes with a remote AI infrastructure engineer.</p>
            <a className="contact-button contact-button-primary" href={calendlyUrl} target="_blank" rel="noreferrer">Book a call <ArrowUpRight size={14}/></a>
          </div>
        </div>
      </section>
    </main>
  );
}
