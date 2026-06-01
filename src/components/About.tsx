"use client";

import { useStaggerReveal } from "./useScrollReveal";
import styles from "./About.module.css";

export default function About() {
  const ref = useStaggerReveal<HTMLElement>();

  return (
    <section ref={ref} id="about" className={styles.section}>
      <div className={styles.container}>
        <p data-reveal className={styles.label}>
          About
        </p>

        <div data-reveal className={styles.currently}>
          Currently: Lead AI Engineer at HigherSelf, shipping Aatman &amp;
          Anantya. Incoming at Salesforce, June 2026.
        </div>

        <div data-reveal className={styles.bio}>
          <p>
            My work sits at the intersection of{" "}
            <em>LLM evaluation</em> and{" "}
            <em>reliable agentic systems</em>. I build evaluation pipelines for
            tool-using LLMs, translate observed failures into measurable tests,
            and design multi-agent architectures that don&rsquo;t quietly fail
            when it matters.
          </p>
          <p>
            I&rsquo;m Monisha Kollipara, a final-year AI undergrad at
            Mahindra University. Before HigherSelf, I built cross-framework
            analytics platforms at Salesforce and interned at Hike on
            data engineering.
          </p>
          <p>
            Won ten hackathons across national and international
            stages. The biggest was the{" "}
            <a
              href="https://www.linkedin.com/posts/yvnicolas_hope-internationalstudentchallenge-heatwaves-activity-7303686941646938114-L5Ax/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              Sopra Steria International Student Challenge
            </a>{" "}
            in Madrid, where our TerraTide project was called &ldquo;a concrete
            solution to face the huge challenge of heatwaves&rdquo; by jury
            member{" "}
            <a
              href="https://fr.linkedin.com/in/yvnicolas"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
               Yves Nicolas
            </a>, CTO at Sopra Steria.
          </p>
          <p>
            I also hold an Advanced Diploma in Fine Arts with distinction.
            Because not everything has to compile.
          </p>
          <p>
            Fine arts taught me to see what&rsquo;s actually there, not what
            I expect to find. The best evaluation work I&rsquo;ve done started
            with the same instinct.
          </p>
        </div>
      </div>
    </section>
  );
}
