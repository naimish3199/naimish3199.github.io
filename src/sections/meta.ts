export type SectionId =
  | "about"
  | "projects"
  | "publications"
  | "experience"
  | "skills"
  | "education"
  | "contact";

export interface SectionMeta {
  id: SectionId;
  title: string;
  /** The question shown in the blue bubble. */
  question: string;
  /** Short answer used when a typed question matches this section. */
  gist: string;
  /** Words in a typed question that point to this section. */
  match: RegExp;
}

// Order matters: it is the order of the "Sections" list and of keyword matching.
export const SECTIONS: SectionMeta[] = [
  {
    id: "projects",
    title: "Projects I've built",
    question: "Show me what you've built.",
    gist: "Five highlights: a Financial AI Copilot, clinical de-identification, a RAG tool for clinical protocols, a medical document pipeline, and unsupervised requirement classification from my thesis.",
    match: /project|built|build|copilot|\brag\b|pipeline|github|made|portfolio|demo/,
  },
  {
    id: "publications",
    title: "Publications",
    question: "What have you published?",
    gist: "Three papers: in the Journal of Systems and Software (2026), at QUATIC 2024, and at the BioNLP workshop at ACL 2024.",
    match: /paper|publi|research|journal|conference|\bacl\b|quatic|\bjss\b|bionlp|cit(e|ation)/,
  },
  {
    id: "experience",
    title: "Work experience",
    question: "Walk me through your experience.",
    gist: "Software Engineer II (AI/ML) at UsefulBI since Sep 2026. Before that, Senior Data Scientist and Data Scientist at Miimansa AI (Feb 2024 – Sep 2026), and AI Research Intern at SHL India (2023).",
    match: /experience|job|career|company|role|work(ed)?\b|intern|usefulbi|miimansa|\bshl\b|history/,
  },
  {
    id: "skills",
    title: "Skills and tools",
    question: "What's your stack?",
    gist: "Python first. LLMs and Generative AI (RAG, fine-tuning with PEFT/LoRA, structured outputs), agentic AI (multi-agent orchestration, MCP, tool calling, LangGraph), LLM evaluation and guardrails, NLP and retrieval (spaCy, BERT, FAISS, Milvus), PyTorch for deep learning, and FastAPI, Docker, AWS and MLflow to ship.",
    match: /skill|stack|language|tech|tool|framework|python|pytorch|langchain|langgraph|\bmcp\b|agent|guardrail|\beval|\bllm|\bnlp\b|know/,
  },
  {
    id: "education",
    title: "Education",
    question: "Where did you study?",
    gist: "BS-MS dual degree at IISER Bhopal (2018–2023), majoring in EECS with a minor in Data Science and Engineering.",
    match: /stud(y|ied)|degree|educat|universit|college|iiser|school|master|bachelor|thesis/,
  },
  {
    id: "contact",
    title: "Get in touch",
    question: "How can I reach you?",
    gist: "Email (naimish.s2017@gmail.com) and LinkedIn are the best ways to reach me. I'm also on GitHub.",
    match: /contact|email|mail|hire|reach|call|linkedin|availab|talk|resume|\bcv\b/,
  },
  {
    id: "about",
    title: "About Naimish",
    question: "Who is Naimish, in a few lines?",
    gist: "I'm an AI Engineer at UsefulBI in India. Before that I was a Data Scientist and then Senior Data Scientist at Miimansa AI, building LLM, RAG and AI-agent products for finance and healthcare.",
    match: /who|about|yourself|\bbio\b|intro|naimish/,
  },
];

export const SECTION_IDS = SECTIONS.map((s) => s.id);
export const byId = Object.fromEntries(SECTIONS.map((s) => [s.id, s])) as Record<SectionId, SectionMeta>;

/** Sidebar order: About first, like a conversation history. */
export const RECENTS: SectionId[] = ["about", "projects", "publications", "experience", "skills", "education", "contact"];

export const findSection = (text: string) => {
  const low = text.toLowerCase();
  return SECTIONS.find((s) => s.match.test(low));
};
