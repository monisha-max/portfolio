"use client";

import { useStaggerReveal } from "./useScrollReveal";
import styles from "./Experience.module.css";

interface Experience {
  role: string;
  company: string;
  period: string;
  type: string;
  headline?: string;
  points?: string[];
  description?: string;
  highlight?: boolean;
}

const experiences: Experience[] = [
  {
    role: "Lead AI Engineer",
    company: "HigherSelf",
    period: "Nov 2025 - Present",
    type: "Founding Team",
    points: [
      "Building production LLM systems for two consumer AI apps: Aatman (live on App Store) and Anantya (releasing shortly). Multi-pass generation constrained against deterministic ground truth. Every claim has to trace back to a computed fact. No hallucination by architecture, not just by prompting.",
      "Built a multi-layer post-generation guardrail stack: style enforcement, deterministic critic with structural checks, privacy and ethics gates, and global scrubbers. Critic triggers targeted rewrites on quality failures without full regeneration.",
      "End-to-end structured telemetry (latency, token counts, cost, cache hit rates, quality-gate outcomes) used to audit the pipeline, find bottlenecks, and drive a two-stage rendering architecture that took perceived first-content latency from ~70s to under 1s.",
    ],
    highlight: true,
  },
  {
    role: "AMTS",
    company: "Salesforce",
    period: "Jun 2026",
    type: "Incoming",
    points: [
      "Returning full-time. Previously interned Summer 2025.",
    ],
  },
  {
    role: "AMTS Intern",
    company: "Salesforce",
    period: "Jun 2025 - Aug 2025",
    type: "Internship",
    points: [
      "Built a universal analytics embedding platform that runs across React, Angular, and Vue from a single codebase. Runtime framework switching. Config-driven dashboard embeds. Shipped CI-ready, deployed on Heroku.",
      "Designed a JSON-configurable embedding layer (auth, visual filters, bulk asset config, export workflows). Took new-embed integration from ~10 hours to ~10 minutes.",
      "Created automated test-generation agents as an evaluation harness for cross-framework parity. 120-250 Jest/Jasmine/Vitest tests per release cycle. Behavioral deltas surfaced early, regressions caught before they shipped.",
      "Selected for Worldwide AI + Tableau Day (global showcase). Presented the project and outcomes to a broader internal audience.",
    ],
  },
  {
    role: "Data Engineering Intern",
    company: "Hike",
    period: "Aug 2025 - Sep 2025",
    type: "Internship",
    points: [
      "Built the data governance layer for Hike's BigQuery infrastructure.",
      "Automated metadata generation, data discovery pipelines, universal Dataplex cataloging, Google SSO for unified access control.",
      "Reduced query costs and manual overhead while improving data security and visibility across the platform.",
    ],
  },
];

export default function Experience() {
  const ref = useStaggerReveal<HTMLElement>();

  return (
    <section ref={ref} id="experience" className={styles.section}>
      <div className={styles.container}>
        <p data-reveal className={styles.label}>
          Experience
        </p>
        <h2 data-reveal className={styles.heading}>
          Where I&rsquo;ve built things
        </h2>

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <div
              key={i}
              data-reveal
              className={`${styles.card} ${exp.highlight ? styles.cardHighlight : ""}`}
            >
              <div className={styles.cardHeader}>
                <div>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <p className={styles.company}>{exp.company}</p>
                </div>
                <div className={styles.meta}>
                  <span className={styles.period}>{exp.period}</span>
                  <span className={styles.badge}>{exp.type}</span>
                </div>
              </div>
              {exp.headline && (
                <p className={styles.headline}>{exp.headline}</p>
              )}
              {exp.points && (
                <ul className={styles.points}>
                  {exp.points.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
              )}
              {exp.description && (
                <p className={styles.description}>{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
