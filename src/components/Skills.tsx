"use client";

import { useStaggerReveal } from "./useScrollReveal";
import styles from "./Skills.module.css";

const skillCategories = [
  {
    label: "Languages",
    color: "blue",
    skills: ["Python", "Java", "C++", "SQL", "TypeScript"],
  },
  {
    label: "ML / LLM",
    color: "orange",
    skills: [
      "PyTorch",
      "HuggingFace Transformers",
      "LangChain",
      "LangGraph",
      "FAISS",
      "Vector Search",
      "Prompting",
      "Eval Harnesses",
    ],
  },
  {
    label: "Frameworks & Tools",
    color: "purple",
    skills: [
      "React.js",
      "Next.js",
      "Flask",
      "Express.js",
      "Spring Boot",
      "Docker",
      "Git",
    ],
  },
  {
    label: "Data & Infrastructure",
    color: "green",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "NumPy",
      "Pandas",
      "scikit-learn",
      "TensorBoard",
    ],
  },
];

export default function Skills() {
  const ref = useStaggerReveal<HTMLElement>();

  return (
    <section ref={ref} id="skills" className={styles.section}>
      <div className={styles.container}>
        <p data-reveal className={styles.label}>
          Skills
        </p>
        <h2 data-reveal className={styles.heading}>
          Tools of the trade
        </h2>

        <div className={styles.categories}>
          {skillCategories.map((cat, i) => (
            <div
              key={i}
              data-reveal
              className={`${styles.category} ${styles[cat.color]}`}
            >
              <div className={styles.categoryHeader}>
                <span className={styles.dot} />
                <span className={styles.categoryLabel}>{cat.label}</span>
              </div>
              <div className={styles.tags}>
                {cat.skills.map((skill, j) => (
                  <span key={j} className={styles.tag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
