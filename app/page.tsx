import Image from "next/image";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Instagram, Twitter, Youtube,
  Menu, X, MoveUpRight
} from "lucide-react";
import portrait from "./portrait.png";
import ExperienceList from "./experience-list";

const stack = [
  ["01", "Data foundations", "Python · SQL · Data modeling"],
  ["02", "Pipelines & processing", "Spark · Airflow · Kafka · dbt"],
  ["03", "Storage & platforms", "BigQuery · Snowflake · Databricks"],
  ["04", "Cloud infrastructure", "AWS · GCP · Azure"],
  ["05", "Machine learning", "PyTorch · Scikit-learn · Vertex AI"],
  ["06", "LLM applications", "RAG · Vector search · Agentic workflows"],
  ["07", "MLOps & LLMOps", "Deployment · Evaluation · Monitoring"],
  ["08", "Reliability & observability", "Metrics · Logging · Cost control"]
];

const work = [
  {
    number: "01",
    type: "DATA & CLOUD ENGINEERING",
    name: "Production data platforms",
    description:
      "Designing dependable data workflows: ingestion, transformation, orchestration and analytics across cloud environments.",
    tags: ["Python", "SQL", "Spark", "Airflow", "BigQuery"],
    note: "Experience across client and internal delivery"
  },
  {
    number: "02",
    type: "MACHINE LEARNING",
    name: "Applied machine learning systems",
    description:
      "Taking models beyond notebooks through practical experimentation, deployment workflows and measurable evaluation.",
    tags: ["Python", "Scikit-learn", "Vertex AI", "AWS"],
    note: "Model development · Deployment · Evaluation"
  },
  {
    number: "03",
    type: "AI INFRASTRUCTURE",
    name: "LLMOps & retrieval systems",
    description:
      "Exploring the engineering behind useful AI applications: retrieval, vector databases, model serving, evaluation and operational reliability.",
    tags: ["RAG", "pgvector", "Pinecone", "MLOps"],
    note: "Active engineering focus"
  }
];

const experience = [
  {
    period: "Dec 2026 — PRESENT",
    role: "AI Infrastructure Engineer",
    company: "Freelance",
    details: [
      "Architected and deployed scalable, cloud-native AI infrastructure across AWS, GCP, and Azure, leveraging Docker, Kubernetes, and Terraform to support production AI workloads, distributed computing, and high-availability services.",
      "Engineered end-to-end LLMOps and RAG pipelines, integrating foundation models, vector databases, semantic retrieval, and agentic workflows to deliver production-ready generative AI applications and intelligent automation systems.",
      "Built automated MLOps pipelines encompassing data preprocessing, model training, experiment tracking, model registry, CI/CD, deployment, and performance monitoring, streamlining the machine learning lifecycle.",
      "Designed and optimized distributed data engineering architectures, implementing scalable ETL/ELT pipelines, real-time data processing, and cloud data platforms using Python, SQL, Spark, Kafka, and modern lakehouse technologies.",
      "Optimized production AI systems through inference performance tuning, GPU resource utilization, infrastructure automation, observability, and cloud cost optimization, improving system reliability, scalability, and operational efficiency."
    ]
  },
  {
    period: "AUG 2025 — Dec 2026",
    role: "Applied AI Engineer",
    company: "Datricx",
    details: [
      "Owned the roadmap and delivery of production AI agents and agentic workflow pipelines (n8n, LangGraph), translating business problems into sequenced releases with multi-step LLM tool-use, structured outputs, error handling, retries, and observability, cutting manual ops overhead by over 70%.",
      "Defined model-specific requirements for real-time voice AI and GPU-backed serving pipelines (vLLM, Triton Inference Server, Whisper, Groq), setting target latency, throughput and cost-per-request thresholds and driving continuous batching, quantization, and VAD optimization to bring average response latency under 800ms.",
      "Specified and shipped RAG pipelines with pgvector semantic search, hybrid retrieval, and reranking, defining retrieval quality criteria that improved document Q&A accuracy by ~40% over baseline keyword retrieval.",
      "Owned the evaluation framework for generative AI features, building offline metrics, golden test sets and prompt regression testing that caught failure modes pre-deployment and reduced prompt-related production incidents.",
      "Partnered with platform and infrastructure teams to run core ML platform infrastructure on Kubernetes (EKS) and Terraform, holding high availability, autoscaling, and standardized CI/CD deployment workflows across production models.",
      "Built internal developer tooling, SDKs, and automated evaluation/benchmarking CLI harnesses that accelerated ML engineer experimentation, model onboarding, and pre-deployment regression testing.",
      "Participated in 24/7 production on-call rotations with Prometheus, Grafana, and OpenTelemetry observability, monitoring model drift, latency and availability against strict SLAs and managing incidents to resolution."
    ]
  },
  {
    period: "JUN 2023 — AUG 2025",
    role: "Data Engineer",
    company: "SilverTech Limited",
    details: [
      "Led cross-functional delivery of ETL/ELT pipelines (Airflow, dbt, SQL) on AWS and GCP through agile sprints, improving data availability to 99.8% and reducing pipeline failure rate by 35% through quality monitoring and alerting.",
      "Architected distributed model serving and streaming data frameworks on GCP (BigQuery, Dataflow, GKE) and AWS (S3, Kinesis, ECS) using gRPC and Ray, cutting processing and inference time by ~50% through partitioning and parallelization.",
      "Introduced schema management and data quality systems that reduced cross-team debugging time and improved SLA compliance across 10+ production pipelines.",
      "Modernized the centralized feature store (Feast, Redis, Delta Lake) for low-latency online/offline feature serving, reducing feature engineering and deployment lead times from days to hours.",
      "Led platform standardization and containerization efforts across 10+ production services, establishing unified Helm charts, schema registries, and automated incident runbooks."
    ]
  },
  {
    company: "Brownfox Technologies",
    positions: [
      {
        period: "JUN 2021 — JAN 2022",
        role: "Software Engineer",
        details: [
         "Developed and maintained software features for client projects.",
          "Contributed to analytics and cloud services work.",
          "Helped improve infrastructure efficiency and reliability."
        ]
      },
      {
        period: "JAN 2022 — JAN 2023",
        role: "Software Engineer Intern",
        details: [
          "Supported software development and testing across project tasks.",
          "Collaborated with the team to maintain and improve application functionality."
        ]
      }
    ]
  },
  {
    period: "FEB 2023 — JUN 2023",
    role: "Data Administrator",
    company: "Zong Franchise",
    details: [
      "Automated SIM activation and follow-ups via auto-dialer/CRM integration, cutting manual workload by 70%.",
      "Maintained database integrity across daily system syncs, ensuring accurate real-time data for operational reporting."
    ]
  }
];

const writing = [
  {
    category: "RESEARCH · IN PROGRESS",
    title: "Physics-constrained deep learning for astronomical image analysis",
    summary: "Exploring how physical constraints can improve the reliability of deep learning methods for scientific imaging."
  },
  {
    category: "ENGINEERING NOTES",
    title: "Building data systems that are observable, maintainable and cost-aware",
    summary: "A growing collection of practical notes on pipelines, cloud platforms and the operational side of machine learning."
  },
  {
    category: "LEARNING IN PUBLIC",
    title: "From model prototypes to production AI systems",
    summary: "Notes on MLOps, LLMOps, retrieval, evaluation and the infrastructure surrounding modern AI."
  }
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#home">HZ<span>.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#writing">Research & Writing</a>
        </nav>
        <a className="nav-contact" href="#contact">Get in touch <ArrowUpRight size={14}/></a>
      </header>

      <section className="hero shell" id="home">
        <div className="eyebrow"><span className="status-dot"/> DATA · AI · INFRASTRUCTURE</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-lead">Hi there, I am</p>
            <h1>Hamna<br/><em>Zahid.</em></h1>
            <div className="hero-actions">
              <a className="text-link" href="#work">Explore my work <ArrowDownRight size={16}/></a>
              <a className="text-link subdued-link" href="#about">A little about me <ArrowDownRight size={16}/></a>
            </div>
          </div>
          <div className="hero-portrait">
            <span className="hero-ring" aria-hidden="true" />
            <Image
              src={portrait}
              alt="Portrait of Hamna Zahid"
              priority
              sizes="(max-width: 760px) 92vw, 480px"
            />
          </div>
        </div>
        <div className="hero-bottom">
          <span>BASED IN PAKISTAN · WORKING GLOBALLY</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="philosophy section shell" id="about">
        <div className="section-label"> /ABOUT ME</div>
        <div className="philosophy-content">
          <h2>Understand the system.<br/><em>Inside & Out.</em></h2>
          <div className="prose">
            <p>I’m an AI Infrastructure Engineer specialized in platform engineering, production infrastructure & deployment, ML/LLMOps, inference and reliability engineering.  </p>
            <p>With background in Data Science, I have spent last 4 years working with AI product development, agentic workflows, harness engineering, and fulfilling the gap between ML experimentation and production.</p>
            <p>Right now, I’m going deeper into AI infrastructure, MLOps and LLMOps: building a stronger engineering foundation for reliable AI systems.</p>
            <a className="text-link" href="#experience">More about my experience <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </section>

      <section className="experience-section section" id="experience">
        <div className="shell">
          <div className="section-label">/EXPERIENCE</div>
          <div className="section-heading-row">
            <h2>Where I’ve<br/><em>contributed.</em></h2>
            <p className="muted heading-aside">A practical path through Data Science and engineering to AI Infrastructure.</p>
          </div>
          <ExperienceList experiences={experience} />
        </div>
      </section>

      <section className="section shell" id="work">
        <div className="section-label"><span>03</span> / SELECTED WORK</div>
        <div className="section-heading-row">
          <h2>Built around<br/><em>real problems.</em></h2>
          <p className="muted heading-aside">A selection of engineering areas and project work. Public case studies and repositories will be linked here as they are prepared.</p>
        </div>
        <div className="work-grid">
          {work.map((item) => (
            <article className="work-card" key={item.number}>
              <div className="card-top"><span>{item.number} / {item.type}</span><ArrowUpRight size={18}/></div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <div className="tag-list">{item.tags.map(t => <span key={t}>{t}</span>)}</div>
              <div className="card-note">{item.note}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell" id="writing">
        <div className="section-label"><span>05</span> / RESEARCH & WRITING</div>
        <div className="section-heading-row">
          <h2>Thinking in<br/><em>systems.</em></h2>
          <p className="muted heading-aside">Research interests, technical notes and ideas I’m working through. This section is designed to grow into a proper writing archive.</p>
        </div>
        <div className="writing-list">
          {writing.map((item, i) => (
            <article className="writing-row" key={item.title}>
              <span className="writing-index">0{i + 1}</span>
              <div className="writing-body">
                <span className="writing-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
              <ArrowUpRight size={18}/>
            </article>
          ))}
        </div>
      </section>

      <section className="closing shell" id="contact">
        <div className="section-label"><span>06</span> / CONTACT</div>
        <div className="closing-content">
          <h2>Have a good<br/><em>problem to solve?</em></h2>
          <div>
            <p className="muted">I’m interested in thoughtful conversations, engineering opportunities and collaborations around data, cloud and AI infrastructure.</p>
            <a className="contact-link" href="mailto:ask.hamnazahid@gmail.com">Start a conversation <ArrowUpRight size={17}/></a>
          </div>
        </div>
        <footer>
          <a className="wordmark" href="#home">HZ<span>.</span></a>
          <span>© {new Date().getFullYear()} HAMNA ZAHID</span>
          <div className="socials">
            <a href="https://www.linkedin.com/in/hamnazd/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
            <a href="https://www.instagram.com/hamnazd/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a>
            <a href="https://www.youtube.com/@Hamnazd" target="_blank" rel="noreferrer" aria-label="Youtube"><Youtube size={17}/></a>
            <a href="https://twitter.com/hamnazahid" target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter size={17}/></a>
            <a href="mailto:ask.hamnazahid@gmail.com" aria-label="Email"><Mail size={17}/></a>
          </div>
        </footer>
      </section>
    </main>
  );
}
