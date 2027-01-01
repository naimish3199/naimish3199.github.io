// All portfolio content lives here. Edit this file to update the site;
// the components only handle layout.

export const profile = {
  name: "Naimish Sharma",
  handle: "naimish-sharma",
  initials: "NS",
  role: "AI Engineer · LLMs & NLP",
  photo: "./naimish.png",
  location: "India",
  timezone: "UTC+5:30",
  openToRoles: true,
  // Put your PDF at public/resume.pdf
  resume: "./resume.pdf",
  email: "naimish.s2017@gmail.com",
  linkedin: "https://www.linkedin.com/in/naimishsharma/",
  github: "https://github.com/naimish3199",
  scholar: "https://scholar.google.com/citations?user=0vi2ptIAAAAJ",
};

export const about = {
  intro: [
    "I'm an AI Engineer at UsefulBI, working in GenAI: building LLM-based applications, RAG and NLP solutions for enterprise clients.",
    "Before that I spent over two and a half years at Miimansa AI, first as a Data Scientist and then as a Senior Data Scientist. There I built an agentic financial copilot, a medical document-extraction pipeline, a clinical de-identification system and an LLM pipeline for drafting technical documents.",
    "I work across Python, LLMs, agentic AI, NLP and machine learning, and I care about the full pipeline: understanding the problem, building a robust solution, evaluating it properly and shipping it.",
  ],
  facts: [
    { label: "Based in", value: "India" },
    { label: "Currently", value: "AI Engineer, UsefulBI" },
    { label: "Focus", value: "LLMs, agentic AI, RAG, NLP" },
    { label: "Education", value: "BS-MS, IISER Bhopal" },
  ],
  outro:
    "Outside work, I keep up with what's new in AI, from new models and agent frameworks to evaluation methods, and try out the ideas that look promising. I'm open to collaborations and new opportunities, so feel free to get in touch.",
};

export interface Project {
  title: string;
  summary: string;
  tags: string[];
  meta: string;
  links?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    title: "Financial AI Copilot",
    summary:
      "LLM copilot with AI agents and a vector database that answers analysts' questions over financial reports. 92% precision across 150+ reports, with answers in under 7 seconds.",
    tags: ["Python", "Gemini", "AI Agents", "Vector DB"],
    meta: "Miimansa AI · Saves 40+ hours of manual review a week",
  },
  {
    title: "Clinical De-identification",
    summary:
      "AI system that removes personal information from patient records. 98% accuracy across 5,000+ records, and compliance costs cut by 95%.",
    tags: ["LLMs", "NER", "Synthetic data", "Fine-tuning"],
    meta: "Miimansa AI · Published at ACL 2024 (BioNLP)",
    links: [{ label: "Paper", href: "https://aclanthology.org/2024.bionlp-1.26/" }],
  },
  {
    title: "Clinical Protocol Authoring",
    summary:
      "AI-assisted writing tool built on a custom RAG pipeline with post-processing. Cut clinical protocol drafting from weeks to hours for pharma trial teams.",
    tags: ["RAG", "LLMs", "Python"],
    meta: "Miimansa AI · Adopted by clinical teams",
  },
  {
    title: "Medical Document Digitisation",
    summary:
      "Pipeline that combines OCR and LLMs to extract structured data from 15+ types of medical documents, at 95% extraction accuracy.",
    tags: ["OCR", "LLMs", "Python"],
    meta: "Miimansa AI · Speeds up clinical research",
  },
  {
    title: "CrowdRE Requirement Classification",
    summary:
      "Unsupervised framework that classifies crowd-based software requirements using sentence embeddings, clustering and topic modelling. F1 up to ~90% without labelled data.",
    tags: ["Clustering", "BERT", "BERTopic", "scikit-learn"],
    meta: "IISER Bhopal · MS thesis, 2022–2023",
    links: [
      { label: "JSS paper", href: "https://www.sciencedirect.com/science/article/abs/pii/S0164121225003930" },
      { label: "QUATIC paper", href: "https://link.springer.com/chapter/10.1007/978-3-031-70245-7_17" },
    ],
  },
];

export interface Publication {
  year: number;
  title: string;
  venue: string;
  href: string;
  isNew?: boolean;
  /** Short plain-language summary of the paper's abstract. */
  summary: string;
  /** Official BibTeX (from ACL Anthology / Crossref), used by the "Copy BibTeX" button. */
  bibtex: string;
}

export const publications: Publication[] = [
  {
    year: 2026,
    title:
      "On the Use of Unsupervised Machine Learning for Classification of Crowd-Based Software Requirements",
    venue: "Journal of Systems and Software (JSS), Elsevier",
    href: "https://www.sciencedirect.com/science/article/abs/pii/S0164121225003930",
    summary:
      "Supervised classifiers for crowd-based software requirements need labelled data that is rarely available. This paper proposes an unsupervised alternative: choose the best sentence-embedding model using information-retrieval measures, cluster the requirements, then label each cluster automatically (semantic similarity to class-specific corpora) or manually (guided by topic modelling). On 3,000 smart home requirements it reached F1 scores of up to ~90% for two classes and ~52% for five, sometimes beat logistic regression, and outperformed Llama-3.2-3B-Instruct in over a third of cases. It also surfaces labelling errors in existing datasets.",
    bibtex: "@article{sharma2026unsupervised,\n  title     = {On the Use of Unsupervised Machine Learning for Classification of Crowd-Based Software Requirements},\n  author    = {Sharma, Naimish and Sharma, Arpit},\n  journal   = {Journal of Systems and Software},\n  volume    = {234},\n  pages     = {112724},\n  year      = {2026},\n  month     = apr,\n  publisher = {Elsevier},\n  issn      = {0164-1212},\n  doi       = {10.1016/j.jss.2025.112724},\n  url       = {https://doi.org/10.1016/j.jss.2025.112724}\n}",
  },
  {
    year: 2024,
    title: "Classification of Crowd-Based Software Requirements via Unsupervised Learning",
    venue: "Quality of Information and Communications Technology (QUATIC) 2024",
    href: "https://link.springer.com/chapter/10.1007/978-3-031-70245-7_17",
    summary:
      "Classifying crowd-based software requirements usually means training supervised models on labelled data that is costly to obtain. Instead, this paper generates sentence embeddings, evaluates them with information-retrieval measures and clusters the best ones. Clusters are then labelled manually with help from BERTopic topic modelling, or automatically via semantic similarity. Tested on about 3,000 smart home requirements across two- to five-class tasks, the approach works without labelled data and helps spot labelling issues in ground-truth datasets.",
    bibtex: "@inproceedings{sharma2024classification,\n  title     = {Classification of Crowd-Based Software Requirements via Unsupervised Learning},\n  author    = {Sharma, Naimish and Sharma, Arpit},\n  booktitle = {Quality of Information and Communications Technology},\n  pages     = {237--252},\n  year      = {2024},\n  publisher = {Springer Nature Switzerland},\n  isbn      = {9783031702457},\n  doi       = {10.1007/978-3-031-70245-7_17},\n  url       = {https://doi.org/10.1007/978-3-031-70245-7_17}\n}",
  },
  {
    year: 2024,
    title: "Generation and De-Identification of Indian Clinical Discharge Summaries using LLMs",
    venue: "BioNLP Workshop, ACL 2024",
    href: "https://aclanthology.org/2024.bionlp-1.26/",
    summary:
      "De-identification models trained on non-Indian data generalise poorly to Indian clinical records, which matters as healthcare in India digitises quickly and data breaches are costly. Testing on discharge summaries from an Indian healthcare institution, this paper shows that models trained on public datasets perform only modestly and that off-the-shelf tools carry risks. To work around scarce local data, it generates synthetic clinical reports with LLM in-context learning. Training on them yields high-performing de-identification systems that generalise well.",
    bibtex: "@inproceedings{singh-etal-2024-generation,\n  title     = {Generation and De-Identification of {I}ndian Clinical Discharge Summaries using {LLM}s},\n  author    = {Singh, Sanjeet and Gupta, Shreya and Gupta, Niralee and Sharma, Naimish and Srivastava, Lokesh and Agarwal, Vibhu and Modi, Ashutosh},\n  booktitle = {Proceedings of the 23rd Workshop on Biomedical Natural Language Processing},\n  month     = aug,\n  year      = {2024},\n  address   = {Bangkok, Thailand},\n  publisher = {Association for Computational Linguistics},\n  pages     = {342--362},\n  doi       = {10.18653/v1/2024.bionlp-1.26},\n  url       = {https://aclanthology.org/2024.bionlp-1.26/}\n}",
  },
];

export interface Position {
  title: string;
  period: string;
}

export interface Point {
  /** Bold lead-in, e.g. "Financial AI Copilot". */
  label?: string;
  text: string;
  /** Optional link appended after the text. */
  link?: { label: string; href: string };
}

export interface Role {
  org: string;
  location: string;
  /** Titles held here, most recent first (more than one = promotion). */
  positions: Position[];
  points: Point[];
  tags: string[];
}

// Matches the Work Experience section of the resume.
export const experience: Role[] = [
  {
    "org": "UsefulBI",
    "location": "Lucknow, India",
    "positions": [
      {
        "title": "Software Engineer II (AI/ML)",
        "period": "Sep 2026 – Present"
      }
    ],
    "points": [
      {
        "label": "Clinical Study Start-up Platform",
        "text": "Working on a multi-agent LLM pipeline that turns 300-page clinical protocols into schema-validated JSON, focusing on structured-data extraction from PDFs and checks that verify each fact against its cited source before it passes between agents."
      }
    ],
    "tags": [
      "Agentic AI",
      "Document AI",
      "Information Extraction",
      "Structured Outputs (JSON Schema, Pydantic)",
      "LLM Evaluation",
      "REST APIs"
    ]
  },
  {
    "org": "Miimansa AI",
    "location": "Remote",
    "positions": [
      {
        "title": "Senior Data Scientist",
        "period": "May 2026 – Sep 2026"
      },
      {
        "title": "Data Scientist",
        "period": "Feb 2024 – Apr 2026"
      }
    ],
    "points": [
      {
        "label": "Financial AI Copilot",
        "text": "Built and deployed an agentic LangGraph workflow with Gemini 2.5 on a Dockerized FastAPI backend, using context engineering (query refinement, dynamic chunking, re-ranking) over Milvus hybrid retrieval; 92% answer precision and <7s latency across 150+ financial reports (10,000+ pages), saving 40+ hrs/week."
      },
      {
        "label": "Medical Document Extraction Pipeline",
        "text": "Developed an information extraction pipeline using OCR and Llama 4 to process 15+ medical document types, achieving 95% extraction accuracy and reducing manual data entry time by 90%."
      },
      {
        "label": "Clinical De-identification System",
        "text": "Fine-tuned a PI-RoBERTa model on 1,000+ synthetic clinical records, achieving 98% F1-score (across 5,000+ patient records), outperforming AWS/GCP solutions by >50% and reducing compliance costs by 95%; results published at",
        "link": {
          "label": "BioNLP Workshop, ACL 2024",
          "href": "https://aclanthology.org/2024.bionlp-1.26/"
        }
      },
      {
        "label": "AI-Assisted Technical Document Authoring",
        "text": "Architected an LLM & RAG document pipeline for a clinical research client, with dynamic context injection and semantic de-duplication, reducing drafting time by 60% and improving consistency by 25%; designed an automated LLM-as-a-Judge framework for continuous quality monitoring."
      }
    ],
    "tags": [
      "Agentic AI",
      "LangGraph",
      "Gemini",
      "Llama",
      "Context Engineering",
      "Hybrid Search",
      "Fine-tuning",
      "PII Redaction / De-identification",
      "LLM-as-Judge"
    ]
  },
  {
    "org": "SHL India",
    "location": "Gurugram, India",
    "positions": [
      {
        "title": "AI Research Intern",
        "period": "Jun 2023 – Sep 2023"
      }
    ],
    "points": [
      {
        "label": "Earnings Transcript Data Pipeline",
        "text": "Built a data extraction pipeline (Python, Selenium, BeautifulSoup) to collect 10,000+ Fortune 500 earnings transcripts for the team's executive sentiment analysis."
      },
      {
        "label": "AI Speech Assessment Models",
        "text": "Trained XGBoost regressors to score pronunciation and fluency in free speech, reaching 0.92 correlation with human evaluators."
      }
    ],
    "tags": [
      "Python",
      "Selenium",
      "BeautifulSoup",
      "XGBoost",
      "Regression",
      "Pandas"
    ]
  }
];

// Based on the resume's Technical Skills, with the LLM group split into LLMs, Agentic AI and Evaluation & Safety,
// plus a few extra skills not on the resume.
export const skills: { area: string; items: string[] }[] = [
  {
    area: "Languages, Databases & Fundamentals",
    items: ["Python", "SQL", "MongoDB (NoSQL)", "Data Structures & Algorithms"],
  },
  {
    area: "LLMs & Generative AI",
    items: [
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Engineering",
      "Context Engineering",
      "Fine-tuning (PEFT, LoRA)",
      "Structured Outputs (JSON Schema, Pydantic)",
      "OpenAI API",
      "Gemini",
      "Claude",
      "Llama",
      "Hugging Face Transformers",
    ],
  },
  {
    area: "Agentic AI",
    items: [
      "Multi-Agent Orchestration (ReAct, Planning)",
      "MCP (Model Context Protocol)",
      "Tool / Function Calling",
      "LangChain",
      "LangGraph",
    ],
  },
  {
    area: "LLM Evaluation & Safety",
    items: [
      "LLM Evaluation",
      "LLM-as-Judge",
      "RAG Evaluation (RAGAS)",
      "Regression Test Suites",
      "Human-Review Loops",
      "LangSmith",
      "Guardrails",
      "PII Redaction / De-identification",
    ],
  },
  {
    area: "Backend, Cloud & MLOps",
    items: ["FastAPI", "REST APIs", "Docker", "AWS (EC2, S3, Lambda, Bedrock)", "CI/CD", "MLflow", "Model Serving", "Git", "Linux", "Streamlit"],
  },
  {
    area: "NLP & Retrieval",
    items: [
      "spaCy",
      "BERT",
      "Topic Modeling (LDA)",
      "OCR",
      "Document AI",
      "Information Extraction",
      "Milvus",
      "ChromaDB",
      "FAISS",
      "Embeddings",
      "Semantic Search",
      "Hybrid Search",
    ],
  },
  {
    area: "Machine Learning & Deep Learning",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "Regression", "Classification", "Clustering", "Model Evaluation", "Random Forest", "SVM", "CNNs", "RNNs/LSTMs"],
  },
  {
    area: "Data & Statistics",
    items: ["Pandas", "NumPy", "Hypothesis Testing", "A/B Testing", "Experimental Design", "Matplotlib", "Seaborn"],
  },
];

export const education = [
  {
    period: "2018 – 2023",
    degree: "Bachelor of Science (BS) and Master of Science (MS) (Dual Degree)",
    school: "Indian Institute of Science Education and Research (IISER), Bhopal",
    major: "Electrical Engineering and Computer Science (EECS)",
    minor: "Data Science and Engineering (DSE)",
    cpi: "8.4/10",
    finalSemester: "10/10 SPI",
    thesis: {
      title: "Unsupervised Machine Learning for Software Requirements",
      summary:
        "Classified crowd-based requirements without labelled data using sentence embeddings with K-means and hierarchical clustering (up to 90.3% F1 on 3,000 requirements).",
      // Rendered as: "Published at <QUATIC 2024>, and extended with an LLM baseline in <JSS 2026>."
      published: { label: "QUATIC 2024", href: "https://link.springer.com/chapter/10.1007/978-3-031-70245-7_17" },
      extended: { label: "JSS 2026", href: "https://www.sciencedirect.com/science/article/abs/pii/S0164121225003930" },
    },
    // Picked from the transcript for Data Science / AI-ML roles.
    coursework: [
      {
        area: "Machine Learning & AI",
        items: [
          "Data Science and Machine Learning",
          "Deep Learning",
          "Natural Language Processing",
          "Digital Image Processing",
          "Advanced Programming in Python",
        ],
      },
      {
        area: "Mathematics & Statistics",
        items: ["Probability and Statistics", "Linear Algebra", "Multivariable Calculus"],
      },
      {
        area: "CS foundations",
        items: [
          "Introduction to Programming (C)",
          "Data Structures and Algorithms",
          "Algorithms",
          "Fundamentals of Database Systems",
          "Operating Systems",
          "Computer Networks",
        ],
      },
    ],
  },
];
