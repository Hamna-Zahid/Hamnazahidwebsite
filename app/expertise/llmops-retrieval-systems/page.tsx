import type { Metadata } from "next";
import ExpertisePage from "../../expertise-page";

export const metadata: Metadata = {
  title: "LLMOps & Retrieval Systems",
  description: "LLMOps, RAG and AI infrastructure consulting for reliable, observable and scalable production AI applications."
};

export default function LLMOpsRetrievalPage() {
  return (
    <ExpertisePage
      eyebrow="AI INFRASTRUCTURE"
      title="LLMOps &"
      italicTitle="retrieval systems."
      intro="I build the infrastructure and operational discipline behind useful AI applications—from retrieval and vector search to serving, evaluation and monitoring."
      overview={[
        "Production LLM systems need more than a model integration. Retrieval quality, latency, cost, prompt behavior and failure handling must be designed together.",
        "I help teams establish an end-to-end AI architecture that is measurable and maintainable, including data ingestion, retrieval pipelines, model serving, agent workflows and operational evaluation."
      ]}
      capabilities={[
        "RAG architecture, document processing and semantic retrieval",
        "Vector database design and hybrid search with reranking",
        "LLM application APIs, tool use and agentic workflows",
        "Model serving, GPU orchestration and inference optimization",
        "Prompt and retrieval evaluation with golden datasets",
        "LLMOps monitoring, tracing, cost controls and incident readiness"
      ]}
      approach={[
        "Define the task, expected evidence and unacceptable failure modes.",
        "Measure retrieval and response quality before tuning generation.",
        "Build observable boundaries around models, tools and external systems.",
        "Improve latency and cost without weakening correctness or reliability."
      ]}
      outcomes={[
        "More accurate and grounded AI responses",
        "Lower inference latency and operating cost",
        "Repeatable evaluation and regression detection",
        "A production-ready LLM platform with clear ownership"
      ]}
      technologies={["RAG", "LangGraph", "n8n", "pgvector", "Pinecone", "OpenAI", "vLLM", "Triton", "Kubernetes", "Docker", "Terraform", "OpenTelemetry", "Prometheus", "Grafana"]}
    />
  );
}
