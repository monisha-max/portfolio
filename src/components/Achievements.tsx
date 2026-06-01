"use client";

import { type ReactNode } from "react";
import { useStaggerReveal } from "./useScrollReveal";
import styles from "./Achievements.module.css";

interface Recognition {
  title: string;
  detail: ReactNode;
  year: string;
}

const recognitions: Recognition[] = [
  {
    title: "Winner, StudentTribe Codeathon",
    detail: "First prize. Received on-the-spot SWE Intern offer at Raviga LLC.",
    year: "2025",
  },
  {
    title: "Runner-up, Sopra Steria International Challenge",
    detail:
      'Second place globally in an international hackathon on "AI for a Sustainable Future."',
    year: "2025",
  },
  {
    title: 'Runner-up, "Building Agents that Learn Like Humans"',
    detail:
      "The Second MIND hackathon by Bosch and IIT Hyderabad. Received an AI Research Internship offer.",
    year: "2025",
  },
  {
    title: "Runner-up, WATCH Hackathon",
    detail:
      "US Consulates, CUNY Bronx, City University of New York. Heatwaves and sustainable cities.",
    year: "2024",
  },
  {
    title: "DESIS Ascend Fellow, D.E. Shaw India",
    detail:
      "Selected as 1 of 80 from 17,700+ applicants. Six-month mentorship program.",
    year: "2023",
  },
  {
    title: "ICPC AlgoQueen, Rank 48 Asia",
    detail: "The Girls Programming Cup. Pan-Asia competitive programming.",
    year: "2023",
  },
  {
    title: "Merit Scholarship, Mahindra University",
    detail: "$4,438 awarded for outstanding academic performance.",
    year: "2024",
  },
];

export default function Achievements() {
  const ref = useStaggerReveal<HTMLElement>();

  return (
    <section ref={ref} id="achievements" className={styles.section}>
      <div className={styles.container}>
        <p data-reveal className={styles.label}>
          Recognitions
        </p>
        <h2 data-reveal className={styles.heading}>
          Selected wins and fellowships
        </h2>

        <div className={styles.wall}>
          {recognitions.map((a, i) => (
            <div key={i} data-reveal className={styles.card}>
              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.title}>{a.title}</h3>
                  <span className={styles.year}>{a.year}</span>
                </div>
                <p className={styles.detail}>{a.detail}</p>
              </div>
            </div>
          ))}

          {/* Hult Prize — needs inline link */}
          <div data-reveal className={styles.card}>
            <div className={styles.cardContent}>
              <div className={styles.cardHeader}>
                <h3 className={styles.title}>
                  Second Position, Hult Prize
                </h3>
                <span className={styles.year}>2023</span>
              </div>
              <p className={styles.detail}>
                CEO of{" "}
                <a
                  href="https://www.instagram.com/twice_styled2023/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  TwiceStyled
                </a>
                , a startup pioneering sustainable fashion by transforming
                used denim into unique accessories.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
