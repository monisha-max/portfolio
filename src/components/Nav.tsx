"use client";

import { useEffect, useState } from "react";
import styles from "./Nav.module.css";

const links = [
  { label: "About", href: "#about" },
  { label: "Focus", href: "#research" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.7);

      // Determine active section
      const sections = links
        .map((l) => ({
          id: l.href.slice(1),
          el: document.getElementById(l.href.slice(1)),
        }))
        .filter((s) => s.el);

      let current = "";
      for (const section of sections) {
        if (!section.el) continue;
        const rect = section.el.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2) {
          current = section.id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${visible ? styles.visible : ""}`}>
      <div className={styles.inner}>
        <a href="#" className={styles.logo}>
          MK
        </a>
        <div className={styles.links}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${styles.link} ${active === link.href.slice(1) ? styles.linkActive : ""}`}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="https://drive.google.com/file/d/1_PWlQQgxF-82kS-y77jOkcOPXAJBeiRb/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.resumeLink}
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
