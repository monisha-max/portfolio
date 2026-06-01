"use client";

import { useStaggerReveal } from "./useScrollReveal";
import styles from "./Projects.module.css";

const projects = [
  {
    title: "TerraTide",
    tagline: "How do you ground health guidance when the retrieval source is noisy?",
    description:
      "A multi-agent RAG system (retrieval agent, grounding critic, alert composer) that converts real-time weather signals and public-health data into personalized heat-risk guidance. Designed for safety under low-attention conditions: automated monitoring triggers alerts via email/SMS/voice, reducing hallucination-to-action risk by forcing grounded recommendations.",
    tech: ["LangGraph", "RAG", "Flask", "MongoDB", "Tool-Use"],
    research: [
      "Accepted Poster, AI+Environment Summit, Zurich 2025",
      "Accepted Abstract, INTROMET 2025, IITM Pune",
    ],
    live: "https://terratide.vercel.app/",
    featured: true,
  },
  {
    title: "Anantya & Aatman",
    tagline: "What does reliable multi-pass LLM generation look like in production?",
    description:
      "Two consumer AI apps where the generative layer isn't allowed to contradict a deterministic foundation. Most of the engineering effort is evaluation and quality assurance, not generation. The system catches its own mistakes before users see them. Aatman is live on the App Store; Anantya is releasing shortly.",
    tech: ["Python", "Swift/SwiftUI", "FastAPI", "Go Gateway", "Supabase", "Cloud Run", "Guardrail Architecture"],
  },
  {
    title: "NarrativeAI",
    tagline: "Can a multi-agent pipeline turn raw news into evolving intelligence?",
    description:
      "The hard problem was persistence: how do seven agents (Ingestion, Entity, Synthesis, Archetype, Contrarian, Ripple) maintain a shared, evolving understanding of a story across time? The system builds living dossiers that remember context, track entity relationships via D3.js graphs, and surface contradictions across 8 languages.",
    tech: ["Python", "Claude API", "FastAPI", "Next.js 15", "D3.js", "PostgreSQL", "Redis", "Elasticsearch", "spaCy NER", "WebSocket"],
    github: "https://github.com/monisha-max/NarrativeAI",
  },
  {
    title: "claims_env",
    tagline: "How do you benchmark an agent that has to follow procedures, not just answer questions?",
    description:
      "Claude Sonnet 4 scores 0.789 on this benchmark. That number is the point: most LLM evals test knowledge recall, but real-world agents need to follow multi-step procedures (read a policy, verify eligibility, detect fraud), and the failures don't announce themselves. 9 tasks, procedural generation, difficulty-adjusted scoring, 83 unit tests.",
    tech: ["Python", "FastAPI", "WebSocket", "Claude Sonnet 4", "Pydantic", "Procedural Generation", "Pytest (83 tests)", "Docker"],
    github: "https://github.com/monisha-max/claims_env",
  },
  {
    title: "TheSecondMind",
    tagline: "Can agents do iterative research with memory and self-critique?",
    description:
      "The core question was whether agents could improve their own research output through structured self-review. Each cycle generates hypotheses, pulls from external sources (arXiv, NASA, Google), then a separate agent critiques and scores the output. Only results that pass a quality threshold survive to the next iteration. The interesting finding: meta-review feedback consistently improved output quality, but only when the critic agent had access to the original query context.",
    tech: ["Python", "Claude API", "FAISS", "Streamlit", "Google Search API", "NASA API", "arXiv API", "9-Agent Pipeline", "Meta-Review Loop"],
    github: "https://github.com/monisha-max/TheSecondMind",
  },
];

export default function Projects() {
  const ref = useStaggerReveal<HTMLElement>();

  return (
    <section ref={ref} id="projects" className={styles.section}>
      <div className={styles.container}>
        <p data-reveal className={styles.label}>
          Projects
        </p>
        <h2 data-reveal className={styles.heading}>
          Things I&rsquo;ve shipped
        </h2>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <div
              key={i}
              data-reveal
              className={`${styles.card} ${project.featured ? styles.cardFeatured : ""}`}
            >
              <div className={styles.cardInner}>
                <div className={styles.cardTop}>
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.tagline}>{project.tagline}</p>
                </div>

                <p className={styles.description}>{project.description}</p>

                {project.research && (
                  <div className={styles.research}>
                    {project.research.map((r, j) => (
                      <p key={j} className={styles.researchItem}>
                        {r}
                      </p>
                    ))}
                  </div>
                )}

                <div className={styles.cardFooter}>
                  <div className={styles.techRow}>
                    {project.tech.map((t, j) => (
                      <span key={j} className={styles.techTag}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className={styles.cardLinks}>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.liveLink}
                      >
                        Live Demo ↗
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.githubLink}
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
