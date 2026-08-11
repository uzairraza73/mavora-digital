'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play, X } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const [reelOpen, setReelOpen] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const closeReel = useCallback(() => setReelOpen(false), []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeReel();
    };
    if (reelOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [reelOpen, closeReel]);

  // Background moves slightly WITH the mouse
  const bgX = useTransform(smoothX, [-1, 1], [-15, 15]);
  const bgY = useTransform(smoothY, [-1, 1], [-15, 15]);

  // Foreground moves noticeably AGAINST the mouse
  const fgX = useTransform(smoothX, [-1, 1], [35, -35]);
  const fgY = useTransform(smoothY, [-1, 1], [35, -35]);

  return (
    <section className={styles.hero}>
      {/* ── Background portrait ── */}
      <motion.div
        className={styles.heroBg}
        style={{ x: bgX, y: bgY, scale: 1.05 }}
      >
        <Image
          src="/background.png"
          alt="Mavora Digital hero bg"
          fill
          priority
          className={styles.heroBgImg}
        />

        {/* Dark overlay */}
        <div className={styles.heroBgOverlay} />
        {/* Left side extra darkening */}
        <div className={styles.heroBgLeft} />
      </motion.div>

      {/* ── Foreground Image (between text and social arc) ── */}
      <motion.div
        className={styles.heroFgLayer}
        style={{ x: fgX, y: fgY, scale: 1.05 }}
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: 1.05 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src="/background-image.png"
          alt="Mavora Digital hero foreground"
          fill
          priority
          className={styles.heroFgImg}
        />
      </motion.div>

      {/* ── Main content ── */}
      <div className={styles.heroInner}>

        {/* ── Left / Center content ── */}
        <div className={styles.heroContent}>

          {/* Agency name large */}
          <motion.div
            className={styles.heroAgencyName}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Mavora
          </motion.div>

          {/* Award badge */}
          <motion.div
            className={styles.heroBadge}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            &#123; Best Award Winner 2025 &#125;
          </motion.div>

          {/* Hero headline */}
          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            Digital Age
          </motion.h1>

          {/* Bottom row: video + description + CTA */}
          <motion.div
            className={styles.heroBottom}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            {/* Video play button */}
            <div className={styles.heroVideoBtn}>
              <button
                className={styles.heroVideoRing}
                onClick={() => setReelOpen(true)}
                aria-label="Play showreel"
              >
                <video
                  src="/hero session video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={styles.heroVideoThumb}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className={styles.heroVideoOverlay} />
                <div className={styles.heroPlayIcon}>
                  <Play size={20} fill="white" color="white" />
                </div>
              </button>
            </div>

            {/* Description text */}
            <p className={styles.heroDesc}>
              We design digital solutions that elevate your brand
              and boost conversions. Don&apos;t settle for a site. Build
              a powerful platform.
            </p>

            {/* CTA button */}
            <Link href="#about" className={styles.heroCtaBtn}>
              <span className={styles.heroCtaBtnIcon}>
                <ArrowRight size={18} />
              </span>
              About Our Agency
            </Link>
          </motion.div>
        </div>

        {/* ── Right social icons arc ── */}
        <motion.div
          className={styles.heroSocialArc}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {/* Big lime green thick semi-circle track */}
          <div className={styles.heroSocialLimeTrack} />

          {/* Thin gray circular line with glowing dot */}
          <div className={styles.heroSocialThinTrack}>
            <div className={styles.heroSocialDot} />
          </div>

          {/* Asterisk decoration */}
          <div className={styles.heroSocialAsterisk}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#d6f345" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
              <line x1="12" y1="2" x2="12" y2="22" />
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="4.93" y1="19.07" x2="19.07" y2="4.93" />
            </svg>
          </div>

          {/* WhatsApp icon floating outside */}
          <a href="https://wa.me/923266572559" target="_blank" rel="noopener noreferrer" className={`${styles.heroSocialItem} ${styles.heroSocialWa}`} aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>

          {/* Social links inside lime track */}
          <a href="https://www.pinterest.com/mavoradigital/" target="_blank" rel="noopener noreferrer" className={`${styles.heroSocialItem} ${styles.heroSocialPt}`} aria-label="Pinterest">
            <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
              <path d="M12 0a12 12 0 0 0-4.37 23.17c-.07-.65-.13-1.66.03-2.38l1.37-5.83s-.34-.69-.34-1.71c0-1.6.93-2.8 2.08-2.8 1 0 1.48.74 1.48 1.63 0 1 .64 2.5.97 3.9.28 1.15 1.17 1.5 1.76 1.5 2.11 0 3.73-2.22 3.73-5.43 0-2.85-2.05-4.84-4.97-4.84-3.38 0-5.37 2.53-5.37 5.16 0 .97.37 2.01.83 2.57.09.11.1.2.07.31-.08.35-.28 1.13-.31 1.28-.05.19-.15.22-.35.13-1.3-.61-2.12-2.52-2.12-4.06 0-3.31 2.41-6.35 6.94-6.35 3.65 0 6.48 2.6 6.48 6.06 0 3.63-2.29 6.55-5.46 6.55-1.07 0-2.07-.56-2.41-1.21l-.66 2.52c-.24.91-.88 2.05-1.31 2.75A11.97 11.97 0 0 0 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/mavora-digital-44814528b/" target="_blank" rel="noopener noreferrer" className={`${styles.heroSocialItem} ${styles.heroSocialLi}`} aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a href="https://www.instagram.com/mavoradigital?igsh=dGd5aG41aXVtb3Bv" target="_blank" rel="noopener noreferrer" className={`${styles.heroSocialItem} ${styles.heroSocialIg}`} aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="26" height="26">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a href="https://www.facebook.com/mavoradigital/" target="_blank" rel="noopener noreferrer" className={`${styles.heroSocialItem} ${styles.heroSocialFb}`} aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* ── Reel Video Modal ── */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            className={styles.reelModalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeReel}
          >
            <motion.div
              className={styles.reelModalContent}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className={styles.reelModalClose}
                onClick={closeReel}
                aria-label="Close reel"
              >
                <X size={22} />
              </button>
              <video
                className={styles.reelVideo}
                src="/hero session video.mp4"
                autoPlay
                controls
                playsInline
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
