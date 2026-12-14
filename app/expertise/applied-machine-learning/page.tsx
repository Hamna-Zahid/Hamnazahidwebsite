import type { Metadata } from "next";
import ExpertisePage from "../../expertise-page";

export const metadata: Metadata = {
  title: "Applied Machine Learning",
  description: "Applied machine learning consulting for reliable model development, evaluation, deployment and production operations."
};

export default function AppliedMachineLearningPage() {
  return (
    <ExpertisePage
      eyebrow="MACHINE LEARNING ENGINEERING"
      title="Applied machine"
      italicTitle="learning systems."
      intro="I turn promising models into measurable products through disciplined experimentation, robust deployment and continuous evaluation."
      overview={[
        "A useful machine learning system is more than an accurate model in a notebook. It requires reliable data, repeatable training, clear model behavior and an operational path to deployment.",
        "I work across the ML lifecycle to help teams move from a first prototype to a monitored, maintainable service that supports real users and measurable business outcomes."
      ]}
      capabilities={[
        "ML use-case discovery and baseline definition",
        "Feature pipelines, data preparation and model training workflows",
        "Scikit-learn, PyTorch and managed cloud ML implementation",
        "Experiment tracking, model registry and reproducible training",
        "Batch and real-time model deployment",
        "Evaluation frameworks, monitoring, drift detection and retraining"
      ]}
      approach={[
        "Frame success with a baseline and evaluation criteria tied to user value.",
        "Validate data quality and failure modes before adding model complexity.",
        "Separate experimentation from production deployment concerns.",
        "Measure behavior in operation and establish safe update workflows."
      ]}
      outcomes={[
        "Faster path from prototype to production",
        "Repeatable training and regression testing",
        "Models that remain observable after deployment",
        "Decision-ready measurement of model and business impact"
      ]}
      technologies={["Python", "Scikit-learn", "PyTorch", "Vertex AI", "AWS SageMaker", "MLflow", "Docker", "Kubernetes", "Terraform", "Prometheus", "Grafana"]}
    />
  );
}
