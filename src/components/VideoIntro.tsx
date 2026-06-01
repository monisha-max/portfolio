"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import CinematicLayer from "./CinematicLayer";
import styles from "./VideoIntro.module.css";

const basePath = process.env.NODE_ENV === "production" ? "/portfolio" : "";

export default function VideoIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const fgVideoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const firstNameRef = useRef<HTMLHeadingElement>(null);
  const lastNameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const soundBadgeRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundBadge, setShowSoundBadge] = useState(true);
  const [loaded, setLoaded] = useState(false);

  // Auto-hide sound badge
  useEffect(() => {
    const timer = setTimeout(() => setShowSoundBadge(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  // Sync background video with foreground
  const syncVideos = useCallback(() => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (fg && bg) {
      bg.currentTime = fg.currentTime;
      if (!fg.paused) bg.play().catch(() => {});
      else bg.pause();
    }
  }, []);

  // GSAP entrance animations
  useEffect(() => {
    if (!loaded) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.2 }
    )
      .fromTo(
        taglineRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.4"
      )
      .fromTo(
        firstNameRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=0.5"
      )
      .fromTo(
        lastNameRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=0.7"
      )
      .fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.5"
      )
      .fromTo(
        controlsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        "-=0.4"
      )
      .fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        "-=0.3"
      );

    return () => {
      tl.kill();
    };
  }, [loaded]);

  // Handle video load + freeze before black frame
  useEffect(() => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg) return;

    const onCanPlay = () => setLoaded(true);
    fg.addEventListener("canplaythrough", onCanPlay);

    // Pause just before the last black frame
    const onTimeCheck = () => {
      if (fg.currentTime >= fg.duration - 0.5) {
        fg.pause();
        bg?.pause();
        setIsPlaying(false);
      }
    };
    fg.addEventListener("timeupdate", onTimeCheck);

    // Fallback: if video doesn't load in 2s, show content anyway
    const fallback = setTimeout(() => setLoaded(true), 2000);

    return () => {
      fg.removeEventListener("canplaythrough", onCanPlay);
      fg.removeEventListener("timeupdate", onTimeCheck);
      clearTimeout(fallback);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg) return;

    if (fg.paused) {
      fg.play().catch(() => {});
      bg?.play().catch(() => {});
      setIsPlaying(true);
    } else {
      fg.pause();
      bg?.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const fg = fgVideoRef.current;
    if (!fg) return;
    fg.muted = !fg.muted;
    setIsMuted(fg.muted);
    setShowSoundBadge(false);
  }, []);

  const handleScrollDown = useCallback(() => {
    const nextSection = sectionRef.current?.nextElementSibling;
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className={styles.hero} style={{ opacity: 0 }}>
      {/* Background blurred ambient video */}
      <div className={styles.bgVideoWrapper}>
        <video
          ref={bgVideoRef}
          className={styles.bgVideo}
          src={`${basePath}/hero-video.mp4`}
          autoPlay
          muted
          playsInline
          aria-hidden="true"
        />
      </div>

      {/* Gradient overlays */}
      <div className={styles.gradientTop} />
      <div className={styles.gradientBottom} />
      <div className={styles.gradientCenter} />

      {/* Foreground video */}
      <div className={styles.fgVideoWrapper}>
        <video
          ref={fgVideoRef}
          className={styles.fgVideo}
          src={`${basePath}/hero-video.mp4`}
          autoPlay
          muted
          playsInline
          onTimeUpdate={syncVideos}
        />
      </div>

      {/* Three.js cinematic particles */}
      <CinematicLayer />

      {/* Landing content */}
      <div ref={contentRef} className={styles.content}>
        <p ref={taglineRef} className={styles.tagline}>
          Building production AI &bull; Researching how it fails
        </p>
        <h1 ref={firstNameRef} className={styles.firstName}>
          MONISHA
        </h1>
        <h1 ref={lastNameRef} className={styles.lastName}>
          KOLLIPARA
        </h1>
        <p ref={subtitleRef} className={styles.subtitle}>
          Mahindra University &rsquo;26 &bull; HigherSelf &bull; Salesforce &rsquo;26
        </p>
      </div>

      {/* Video controls */}
      <div ref={controlsRef} className={styles.controls}>
        <button
          onClick={togglePlay}
          className={styles.controlBtn}
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <button
          onClick={toggleMute}
          className={styles.controlBtn}
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          )}
        </button>
      </div>

      {/* Sound badge */}
      <div
        ref={soundBadgeRef}
        className={`${styles.soundBadge} ${showSoundBadge ? styles.soundBadgeVisible : ""}`}
        onClick={toggleMute}
      >
        <span className={styles.soundBadgeIcon}>🔊</span>
        Tap for sound
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className={styles.scrollIndicator}
        onClick={handleScrollDown}
      >
        <span className={styles.scrollText}>KEEP READING</span>
        <div className={styles.scrollLine}>
          <div className={styles.scrollPulse} />
        </div>
      </div>
    </section>
  );
}
