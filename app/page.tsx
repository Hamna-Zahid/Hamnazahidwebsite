import Image from "next/image";
import {
  ArrowDownRight, ArrowUpRight, Linkedin, Mail, Instagram, Twitter, Youtube
} from "lucide-react";
import portrait from "./portrait.png";
import ExperienceList from "./experience-list";
import FAQList from "./faq-list";
import ScrollEffects from "./scroll-effects";

const calendlyUrl = "https://calendly.com/ask-hamnazahid/new-meeting";

const experience = [
  {
    period: "Dec 2026 — PRESENT",
    role: "AI Infrastructure Engineer",
    company: "Freelance",
    details: [
      "Architect and deploy scalable, cloud-native AI infrastructure across AWS, GCP, and Azure, leveraging Docker, Kubernetes, and Terraform to support production AI workloads, distributed computing, and high-availability services.",
      "Engineer end-to-end LLMOps and RAG pipelines, integrating foundation models, vector databases, semantic retrieval, and agentic workflows to deliver production-ready generative AI applications and intelligent automation systems.",
      "Build automated MLOps pipelines encompassing data preprocessing, model training, experiment tracking, model registry, CI/CD, deployment, and performance monitoring, streamlining the machine learning lifecycle.",
      "Design and optimize distributed data engineering architectures, implementing scalable ETL/ELT pipelines, real-time data processing, and cloud data platforms using Python, SQL, Spark, Kafka, and modern lakehouse technologies.",
      "Optimize production AI systems through inference performance tuning, GPU resource utilization, infrastructure automation, observability, and cloud cost optimization, improving system reliability, scalability, and operational efficiency."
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

const faqItems = [
  {
    question: "What do I do?",
    answer:
      "I work as an independent AI Infrastructure & Applied AI Engineer, helping startups design, build, deploy, and maintain production-ready AI systems. My work covers AI infrastructure, LLMOps, MLOps, data engineering, cloud platforms, AI backends, and intelligent applications."
  },
    {
    question: "What types of companies I work with?",
    answer:
      "I primarily work with US-based startups, AI companies, SaaS businesses, and technology teams. I collaborate with founders, CTOs, and engineering teams that need specialist AI engineering capabilities without hiring a permanent full-time employee."
  },
    {
    question: "Can you hire me as an independent contractor from Pakistan?",
    answer:
      "Yes. I work remotely with US-based startups and technology companies as an independent international contractor from Pakistan. Engagements are established through a contractor agreement covering services, deliverables, payment terms, confidentiality, and intellectual property. Since I perform my services remotely from Pakistan, US employment visa sponsorship is generally not required."
  },
  {
    question: "Do I provide Form W-8BEN?",
    answer:
      "Yes. As a foreign individual contractor, I can provide a completed IRS Form W-8BEN when applicable to establish my foreign status for US tax documentation. I can also complete reasonable contractor onboarding requirements and sign appropriate confidentiality and intellectual property agreements. Form W-8BEN is provided to the requesting US payer, not directly to the IRS."
  },
  {
    question: "What are my payment terms?",
    answer:
      "I follow a 50/50 payment structure for first month engagements. The first 50% is payable in advance before work begins, and the remaining 50% is due midway through the monthly service period. After that, the invoices would work on 100% advance engagements. Invoices are issued in USD, and payment dates and engagement terms are confirmed in the contractor agreement."
  },
  {
    question: "Do I work with our existing engineering team and infrastructure?",
    answer:
      "Yes. I can integrate into your existing GitHub repositories, cloud environments, development workflows, and communication tools. I can collaborate with your developers, participate in technical discussions, and take ownership of defined engineering responsibilities."
  },
  {
    question: "Do I sign NDAs and transfer intellectual property ownership?",
    answer:
      "Yes. I am open to signing appropriate non-disclosure agreements, confidentiality agreements, and intellectual property assignment agreements. Ownership of custom deliverables and any pre-existing components will be defined in the contractor agreement."
  },
  {
    question: "How do I ensure AI systems are reliable in production?",
    answer:
      "I focus on testing, monitoring, observability, error handling, and measurable evaluation. Depending on the application, this can include API monitoring, data validation, model evaluation, retrieval quality checks, logging, tracing, deployment safeguards, and performance monitoring. Reliability requirements are defined according to the actual use case."
  },
  {
    question: "How do you approach security and data privacy?",
    answer:
      "I follow security-conscious engineering practices, including appropriate access controls, secure credential handling, environment separation, and careful treatment of sensitive data. I work within the client's security policies and infrastructure requirements. Specific compliance obligations, such as HIPAA or SOC 2, must be established as part of the project scope rather than assumed."
  }
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://hamnazahid.com/#website",
      url: "https://hamnazahid.com",
      name: "Hamna Zahid",
      inLanguage: "en-US",
      publisher: { "@id": "https://hamnazahid.com/#person" }
    },
    {
      "@type": "Person",
      "@id": "https://hamnazahid.com/#person",
      name: "Hamna Zahid",
      url: "https://hamnazahid.com",
      image: new URL(portrait.src, "https://hamnazahid.com").toString(),
      jobTitle: "AI Infrastructure Engineer and Independent AI Contractor",
      description:
        "Independent AI engineering for production AI agents, retrieval systems, LLMOps, MLOps and cloud infrastructure.",
      email: "mailto:ask.hamnazahid@gmail.com",
      knowsAbout: [
        "AI contracting",
        "AI infrastructure engineering",
        "Production AI agents",
        "LLMOps",
        "MLOps",
        "Retrieval-augmented generation",
        "Cloud machine learning",
        "Data engineering"
      ],
      sameAs: [
        "https://www.linkedin.com/in/hamnazd/",
        "https://www.instagram.com/hamnazd/",
        "https://www.youtube.com/@Hamnazd",
        "https://twitter.com/hamnazahid"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://hamnazahid.com/#faq",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer
        }
      }))
    }
  ]
};

export default function Home() {
  return (
    <main>
      <ScrollEffects />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c")
        }}
      />
      <header className="topbar">
        <a className="wordmark" href="#home">HZ<span>.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#experience">Experience</a>
          <a href="/guides/ai-infrastructure-for-startups">AI Infra Guide</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-contact" href={calendlyUrl} target="_blank" rel="noreferrer">Get in touch <ArrowUpRight size={14}/></a>
      </header>

      <section className="hero shell" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-lead">Hi there, I am</p>
            <h1>Hamna<br/><em>Zahid.</em></h1>
            <p className="hero-positioning">
              Applied AI & Infrastructure Engineering Specialist
            </p>
            <div className="hero-actions">
              <a className="text-link" href="#services">Explore services <ArrowDownRight size={16}/></a>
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
          <span>BASED IN PAKISTAN · PKT (UTC+5) · REMOTE-FIRST · US/EU/UK HOURS</span>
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
<section className="services-section section" id="services">
        <div className="shell">
          <div className="section-label">/ WHAT I MAINTAIN</div>
          <div className="services-offer-grid">
            <div className="offer-copy">
              <h2>When consider<br/><em>hiring me?</em></h2>
              <ul className="offer-list" data-reveal>
                <li>You don’t know how to improve your LLM products systematically.</li>
                <li>Your LLMs need to be cheaper or faster.</li>
                <li>You are overwhelmed by tools &amp; frameworks.</li>
                <li>You feel lost on what to prioritize and what experiments to run.</li>
                <li>You need outside expertise to evaluate your needs and vet potential talent.</li>
              </ul>
            </div>
            <aside className="retainer-panel">
              <span>ONGOING ENGAGEMENT</span>
              <p className="retainer-price"> Starting $3,000+</p>
              <p className="retainer-period">per month</p>
              <p className="retainer-note">Month-to-month · 30 days' notice</p>
              <p className="retainer-boundary">Ongoing ownership of your existing production AI infrastructure. I monitor, maintain, troubleshoot, and improve reliability, cost, quality, deployments, upgrades, and documentation.</p>
              <div className="retainer-actions">
                <a className="retainer-button retainer-button-primary" href={calendlyUrl} target="_blank" rel="noreferrer">Book a meeting <ArrowUpRight size={14}/></a>
                <a className="retainer-button retainer-button-secondary" href="mailto:ask.hamnazahid@gmail.com">Contact me: ask.hamnazahid@gmail.com <Mail size={14}/></a>
              </div>
            </aside>
          </div>

        </div>    
      </section>
      <section className="guide-promo section">
        <div className="shell">
          <div className="section-label">/ THE AI INFRA GUIDE</div>
          <div className="guide-promo-grid">
            <div>
              <h2>The production AI<br/><em>field guide.</em></h2>
              <p>Architecture, LLM cost control, RAG, monitoring and hiring decisions for startup engineering teams.</p>
            </div>
            <a className="text-link" href="/guides/ai-infrastructure-for-startups">Explore the AI Infra Guide <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </section>
      <section className="faq-section section" id="faq">
        <div className="shell">
          <div className="section-label">/ CONTRACTING FAQ</div>
          <div className="section-heading-row">
            <h2>Questions about<br/><em>working together.</em></h2>
            <p className="muted heading-aside">Clear answers about international contractor engagements, onboarding and payments.</p>
          </div>
          <FAQList items={faqItems} />
        </div>
      </section>

      <section className="closing" id="contact">
        <div className="closing-inner shell">
          <div className="section-label"><span>06</span> / CONTACT</div>
          <div className="closing-content">
            <div className="contact-copy">
              <h2>Having a hard<br/><em>problem to solve?</em></h2>
              <p className="muted">I’m interested in thoughtful conversations, engineering opportunities and collaborations around data, cloud and AI infrastructure.</p>
              <div className="contact-actions">
                <a className="contact-button contact-button-primary" href={calendlyUrl} target="_blank" rel="noreferrer">Book a call<ArrowUpRight size={14}/></a>
                <a className="contact-button contact-button-secondary" href="https://www.linkedin.com/in/hamnazd/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={14}/></a>
              </div>
            </div>
            <aside className="engagement-panel" aria-label="Engagement details">
              <h3>ENGAGEMENT DETAILS</h3>
              <dl className="engagement-list">
                <div>
                  <dt>WORK TYPE</dt>
                  <dd>Independent contracting · Consulting · Project-based</dd>
                </div>
                <div>
                  <dt>COLLABORATION</dt>
                  <dd>Remote · Global teams · Async-friendly</dd>
                </div>
                <div>
                  <dt>EMAIL</dt>
                  <dd><a href="mailto:ask.hamnazahid@gmail.com">ask.hamnazahid@gmail.com <ArrowUpRight size={13}/></a></dd>
                </div>
              </dl>
            </aside>
          </div>
          <footer>
            <a className="wordmark" href="#home">HZ<span>.</span></a>
            <span>© {new Date().getFullYear()} HAMNA ZAHID</span>
            <div className="socials">
              <a href="https://www.linkedin.com/in/hamnazd/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
              <a href="https://www.instagram.com/hamnazd/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a>
              <a href="https://www.youtube.com/@Hamnazd" target="_blank" rel="noreferrer" aria-label="Youtube"><Youtube size={17}/></a>
              <a href="https://x.com/Hamnazd" target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter size={17}/></a>
              <a href="mailto:ask.hamnazahid@gmail.com" aria-label="Email"><Mail size={17}/></a>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}
