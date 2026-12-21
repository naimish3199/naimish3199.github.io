import type { ReactNode } from "react";

/*
 * Small icons shown before skill tags in the Skills and Work experience sections.
 * - Tools with a logo use an SVG file in public/icons/ (from Devicon and Simple Icons).
 * - Concepts use a simple line icon drawn here, coloured with the text colour so it suits both themes.
 * Keys must match the skill names in src/data/profile.ts exactly.
 */

const line = (d: string): ReactNode => (
  <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

// Concept icons, reused across related skills.
const I = {
  search: line("M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4"),
  chat: line("M21 12a8 8 0 0 1-11.6 7.1L4 20l1.2-4.4A8 8 0 1 1 21 12z"),
  layers: line("M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5"),
  sliders: line("M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4"),
  braces: line("M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"),
  network: line("M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 7v5M12 12l-6 5M12 12l6 5"),
  plug: line("M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v5"),
  wrench: line("M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"),
  check: line("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6"),
  scale: line("M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"),
  repeat: line("M4 11a8 8 0 0 1 14-4.5L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.5L4 15M4 20v-5h5"),
  person: line("M9 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM3 20a6 6 0 0 1 11-3.3M15 18l2 2 4-4"),
  shield: line("M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"),
  eyeOff: line("M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 9 6 9 6a16 16 0 0 1-2.6 3.2M6.6 7.6A16 16 0 0 0 3 12s4 6 9 6a9 9 0 0 0 4.4-1.2M10 10a3 3 0 0 0 4 4"),
  server: line("M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01"),
  scan: line("M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 12h8"),
  doc: line("M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6"),
  extract: line("M14 3H6v18h7M14 3v4h4v5M9 9h4M9 13h3M15 17h6M18 14l3 3-3 3"),
  text: line("M4 7V5h16v2M9 19h6M12 5v14"),
  vector: line("M5 19 19 5M19 5h-6M19 5v6M5 12v7h7"),
  database: line("M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"),
  tree: line("M12 2 6 10h3l-4 6h14l-4-6h3zM12 16v6"),
  trend: line("M3 3v18h18M7 15l4-4 3 3 5-6"),
  tag: line("M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zM7.5 7.5h.01"),
  dots: line("M6 7h.01M9 10h.01M5 11h.01M16 14h.01M19 12h.01M15 18h.01M18 17h.01"),
  split: line("M4 20 20 4M7 8h.01M5 13h.01M10 5h.01M17 16h.01M14 19h.01M19 11h.01"),
  grid: line("M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18"),
  loop: line("M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"),
  flask: line("M9 3h6M10 3v6L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-10V3"),
  bars: line("M4 20V10h6v10zM14 20V4h6v16z"),
  clipboard: line("M9 3h6v3H9zM7 4.5H5V21h14V4.5h-2M8 12h8M8 16h5"),
  chart: line("M3 21h18M6 17v-4M10 17V8M14 17v-6M18 17V5"),
  code: line("M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"),
};

const logo = (file: string) => file;

export const TAG_ICONS: Record<string, ReactNode | string> = {
  // Languages, Databases & Fundamentals
  Python: logo("python.svg"),
  SQL: logo("sql.svg"),
  "MongoDB (NoSQL)": logo("mongodb.svg"),
  "Data Structures & Algorithms": logo("dsa.svg"),
  // LLMs & Generative AI
  "Retrieval-Augmented Generation (RAG)": I.search,
  "Prompt Engineering": I.chat,
  "Context Engineering": I.layers,
  "Fine-tuning (PEFT, LoRA)": I.sliders,
  "Structured Outputs (JSON Schema, Pydantic)": logo("pydantic.svg"),
  "OpenAI API": logo("openai.svg"),
  Gemini: logo("googlegemini.svg"),
  Claude: logo("claude.svg"),
  Llama: logo("meta.svg"),
  "Hugging Face Transformers": logo("huggingface.svg"),
  // Agentic AI
  "Multi-Agent Orchestration (ReAct, Planning)": I.network,
  "MCP (Model Context Protocol)": I.plug,
  "Tool / Function Calling": I.wrench,
  LangChain: logo("langchain.svg"),
  LangGraph: logo("langchain.svg"),
  // LLM Evaluation & Safety
  "LLM Evaluation": I.check,
  "LLM-as-Judge": I.scale,
  "RAG Evaluation (RAGAS)": I.check,
  "Regression Test Suites": I.repeat,
  "Human-Review Loops": I.person,
  LangSmith: logo("langchain.svg"),
  Guardrails: I.shield,
  "PII Redaction / De-identification": I.eyeOff,
  // Backend, Cloud & MLOps
  FastAPI: logo("fastapi.svg"),
  "REST APIs": I.braces,
  Docker: logo("docker.svg"),
  "AWS (EC2, S3, Lambda, Bedrock)": logo("amazonwebservices.svg"),
  "CI/CD": logo("github-actions.svg"),
  MLflow: logo("mlflow.svg"),
  "Model Serving": I.server,
  Git: logo("git.svg"),
  Linux: logo("linux.svg"),
  Streamlit: logo("streamlit.svg"),
  // NLP & Retrieval
  spaCy: logo("spacy.svg"),
  BERT: I.text,
  "Topic Modeling (LDA)": I.layers,
  OCR: I.scan,
  "Document AI": I.doc,
  "Information Extraction": I.extract,
  Milvus: logo("milvus.svg"),
  ChromaDB: I.database,
  FAISS: logo("meta.svg"),
  Embeddings: I.vector,
  "Semantic Search": I.search,
  "Hybrid Search": I.search,
  // Machine Learning & Deep Learning
  PyTorch: logo("pytorch.svg"),
  TensorFlow: logo("tensorflow.svg"),
  "scikit-learn": logo("scikit-learn.svg"),
  XGBoost: I.tree,
  Regression: I.trend,
  Classification: I.tag,
  Clustering: I.dots,
  "Model Evaluation": I.check,
  "Random Forest": I.tree,
  SVM: I.split,
  CNNs: I.grid,
  "RNNs/LSTMs": I.loop,
  // Data & Statistics
  Pandas: logo("pandas.svg"),
  NumPy: logo("numpy.svg"),
  "Hypothesis Testing": I.flask,
  "A/B Testing": I.bars,
  "Experimental Design": I.clipboard,
  Matplotlib: logo("matplotlib.svg"),
  Seaborn: I.chart,
  // Extra tags used only in Work experience
  "Agentic AI": I.network,
  "Fine-tuning": I.sliders,
  Selenium: logo("selenium.svg"),
  BeautifulSoup: I.code,
};
