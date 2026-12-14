import type { Metadata } from "next";
import ExpertisePage from "../../expertise-page";

export const metadata: Metadata = {
  title: "Production Data Platforms",
  description: "Data engineering and cloud platform consulting for reliable ingestion, transformation, orchestration and analytics."
};

export default function ProductionDataPlatformsPage() {
  return (
    <ExpertisePage
      eyebrow="DATA & CLOUD ENGINEERING"
      title="Production"
      italicTitle="data platforms."
      intro="I design dependable data foundations that make information timely, accurate and useful across cloud, analytics and operational systems."
      overview={[
        "Data platforms should create confidence, not recurring manual fixes. I help teams replace fragile pipelines and unclear ownership with traceable systems that can scale with changing data and business needs.",
        "Engagements combine architecture, implementation and operational maturity—from source discovery and data modeling through ingestion, transformation, orchestration and cost-aware cloud deployment."
      ]}
      capabilities={[
        "End-to-end data architecture and source-to-consumer system design",
        "Batch and streaming ingestion from operational, SaaS and third-party systems",
        "SQL, Python and dbt transformation layers with clear modeling standards",
        "Airflow, Spark and event-driven pipeline implementation",
        "Warehouse, lakehouse and analytics platform design on AWS, GCP or Azure",
        "Data quality, lineage, observability, alerting and pipeline recovery"
      ]}
      approach={[
        "Start with the decisions and products the data must support.",
        "Define ownership, quality thresholds and expected data behavior.",
        "Build incrementally with reusable models and observable components.",
        "Automate deployment, monitoring and recovery before scaling volume."
      ]}
      outcomes={[
        "More reliable and available data workflows",
        "Lower pipeline failure and debugging costs",
        "Clearer ownership across engineering and analytics",
        "A scalable foundation for reporting and AI workloads"
      ]}
      technologies={["Python", "SQL", "Spark", "Airflow", "Kafka", "dbt", "BigQuery", "Snowflake", "AWS", "GCP", "Azure", "Docker", "Terraform"]}
    />
  );
}
