"use client";

import { useStaggerReveal } from "./useScrollReveal";
import styles from "./Research.module.css";

const failureModes = [
  {
    id: "01",
    title: "Confidently wrong answers",
    description:
      "The hardest failures aren't the ones that look broken. They're the ones that read fluent, pass surface checks, and contradict the underlying ground truth without flinching. At HigherSelf, most of my system is built to catch this: multi-pass generation against a deterministic foundation, automated rewrite triggers when the output drifts from the source it's supposed to honour.",
  },
  {
    id: "02",
    title: "Hallucination-to-action risk",
    description:
      "When the user can't fact-check the system, hallucinations don't stop at the screen. They become actions. TerraTide tells people what to do with their bodies in extreme heat. In TerraTide, bad retrieval isn't a UX problem. It's harm. I designed it to force grounded recommendations, schema-validated tool calls, and failures that surface visibly rather than get buried.",
  },
  {
    id: "03",
    title: "Silent procedural failure",
    description:
      "Most LLM benchmarks test whether the model knows the answer. Real agents are supposed to follow procedures, and skipping a step is a failure that doesn't announce itself. claims_env is an evaluation environment built around this. Agents have to follow real procedures (read policies, verify eligibility, detect fraud), and they fail in ways conventional eval doesn't catch.",
  },
];

const acceptedWork = [
  {
    title: "An AI-Driven Solution to Strengthen Heat Adaptation",
    venue: "AI+Environment Summit, Zurich, 2025",
    type: "Accepted Poster",
  },
  {
    title:
      "AI-Enabled Risk Communication for Urban Heat Adaptation: Integrating Personalization and Citizen Participation",
    venue: "INTROMET 2025, IITM Pune",
    type: "Accepted Abstract",
  },
];

export default function Research() {
  const ref = useStaggerReveal<HTMLElement>();

  return (
    <section ref={ref} id="research" className={styles.section}>
      <div className={styles.glow} />
      <div className={styles.container}>
        <p data-reveal className={styles.label}>
          What I Work On
        </p>
        <h2 data-reveal className={styles.heading}>
          I study how AI fails
          <br />
          <span className={styles.headingAccent}>
            so it doesn&rsquo;t when it matters.
          </span>
        </h2>

        <div data-reveal className={styles.philosophy}>
          <div className={styles.philosophyLine} />
          <p>
            I build evaluation harnesses that catch LLM failures before they
            ship. The failures that get through anyway, I write about.
          </p>
        </div>

        <div data-reveal className={styles.thesis}>
          <p>
            Most of what I do sits at one question: <em>how do you know your
            system is wrong before someone trusts it?</em>
          </p>
          <p>
            At HigherSelf, where I lead AI for two consumer apps, that
            question lives inside a generation pipeline that has to honour a
            deterministic foundation it isn&rsquo;t allowed to contradict. At
            TerraTide, a multi-agent RAG system telling users what to do with
            their bodies in extreme heat, the question is retrieval grounding.
            A bad retrieval there is harm, not a UX issue. At claims_env, an
            evaluation benchmark I designed for agentic systems, the question
            is procedural compliance. Skipping a step is a failure that
            doesn&rsquo;t announce itself.
          </p>
          <p>
            Different domains, same question. That question is the whole
            portfolio.
          </p>
        </div>

        <div className={styles.areas}>
          {failureModes.map((area) => (
            <div key={area.id} data-reveal className={styles.areaCard}>
              <span className={styles.areaId}>{area.id}</span>
              <h3 className={styles.areaTitle}>{area.title}</h3>
              <p className={styles.areaDesc}>{area.description}</p>
            </div>
          ))}
        </div>

        <div data-reveal className={styles.pubSection}>
          <h3 className={styles.pubHeading}>Accepted Work</h3>
          <div className={styles.pubList}>
            <div className={styles.pubCard}>
              <span className={styles.pubType}>Accepted Poster</span>
              <h4 className={styles.pubTitle}>
                An AI-Driven Solution to Strengthen Heat Adaptation
              </h4>
              <p className={styles.pubVenue}>
                <a
                  href="https://ai-environment-summit.com/archive-2025/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.pubLink}
                >
                  AI+Environment Summit, Zurich, 2025
                </a>
                {" "}&middot;{" "}
                <a
                  href="https://drive.google.com/file/d/1mknMxv8dJoF31pOq_T49Q93O350JnFcy/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.pubLink}
                >
                  View Poster
                </a>
              </p>
            </div>
            <div className={styles.pubCard}>
              <span className={styles.pubType}>Accepted Abstract</span>
              <h4 className={styles.pubTitle}>
                AI-Enabled Risk Communication for Urban Heat Adaptation:
                Integrating Personalization and Citizen Participation
              </h4>
              <p className={styles.pubVenue}>
                <a
                  href="https://intromet25.tropmet.res.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.pubLink}
                >
                  INTROMET 2025, IITM Pune
                </a>
                {" "}&middot;{" "}
                <a
                  href="https://drive.google.com/file/d/1ZvngBXUypty4HHdvYQqQSzCXgIY4TcbG/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.pubLink}
                >
                  View Abstract
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
