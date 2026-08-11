'use client';

import { useState } from 'react';
import { ProjectItem } from '@/data/projectsData';
import Image from 'next/image';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight, Globe } from 'lucide-react';
import styles from './projectDetail.module.css';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectDetailClientProps {
  project: ProjectItem;
}

function ImageSlider({ images, category }: { images: string[], category?: string }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const prev = () => {
    setDirection('left');
    setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  };
  const next = () => {
    setDirection('right');
    setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));
  };

  const variants = {
    enter: (dir: 'left' | 'right') => ({ x: dir === 'right' ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: 'left' | 'right') => ({ x: dir === 'right' ? '-100%' : '100%', opacity: 0 }),
  };

  return (
    <div className={styles.sliderWrapper}>
      <AnimatePresence custom={direction} mode="popLayout">
        <motion.div
          key={current}
          className={styles.slide}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={images[current]}
            alt={`Project image ${current + 1}`}
            fill
            sizes="60vw"
            className={`${styles.mediaElement} ${category === 'website-development' ? styles.mediaElementWebDev : ''}`}
            priority
          />
        </motion.div>
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button onClick={prev} className={`${styles.sliderBtn} ${styles.sliderBtnLeft}`} aria-label="Previous">
            <ChevronLeft size={22} />
          </button>
          <button onClick={next} className={`${styles.sliderBtn} ${styles.sliderBtnRight}`} aria-label="Next">
            <ChevronRight size={22} />
          </button>
          <div className={styles.dotsRow}>
            {images.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                onClick={() => { setDirection(i > current ? 'right' : 'left'); setCurrent(i); }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const allImages = project.images ?? [project.image];
  return (
    <main className={styles.main}>
      <div className={styles.modalContainer}>
        {/* LEFT: Media */}
        <div className={styles.leftCol} style={{ flex: project.category === 'video-editing' ? 1 : 1.3 }}>
          {project.isVideo && project.videoUrl ? (
            <video src={project.videoUrl} controls autoPlay className={styles.videoEl} />
          ) : (
            <ImageSlider images={allImages} category={project.category} />
          )}

          {project.category === 'video-editing' && (
            <Link href="/#projects" className={styles.floatingCloseBtn} aria-label="Close">
              <X size={24} />
            </Link>
          )}
        </div>

        {/* RIGHT: Details */}
        {project.category !== 'video-editing' && (
          <div className={styles.rightCol}>
            <div className={styles.headerRow}>
              <div className={styles.tagsRow}>
                {project.tags.map((tag, idx) => (
                  <span key={tag} className={`${styles.tag} ${idx === 0 ? styles.tagPrimary : ''}`}>
                    {tag}
                  </span>
                ))}
              </div>
              <Link href="/#projects" className={styles.closeIconBtn} aria-label="Close">
                <X size={18} />
              </Link>
            </div>

            <div className={styles.contentArea}>
              <h1 className={styles.title}>{project.title}</h1>
              <p className={styles.description}>{project.description}</p>
            </div>

            <div className={styles.actionsBox}>
              {project.behanceLink && project.behanceLink !== '#' && (
                <a href={project.behanceLink} target="_blank" rel="noopener noreferrer" className={styles.behanceBtn}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.5 7C9.33 7 10.02 7.15 10.56 7.46C11.1 7.77 11.5 8.21 11.75 8.79C12 9.37 12.13 10.06 12.13 10.87C12.13 11.83 11.95 12.63 11.58 13.26C11.21 13.89 10.66 14.36 9.94 14.67C10.81 14.93 11.48 15.42 11.94 16.14C12.4 16.86 12.63 17.78 12.63 18.9C12.63 19.89 12.46 20.73 12.13 21.4C11.79 22.07 11.28 22.58 10.6 22.92C9.92 23.26 9.07 23.43 8.04 23.43H2V7H8.5ZM6.5 13.31H8.16C8.83 13.31 9.31 13.16 9.61 12.87C9.91 12.58 10.06 12.1 10.06 11.43C10.06 10.74 9.9 10.25 9.58 9.96C9.26 9.67 8.76 9.52 8.08 9.52H6.5V13.31ZM6.5 20.94H8.44C9.25 20.94 9.83 20.75 10.19 20.37C10.55 19.99 10.73 19.38 10.73 18.54C10.73 17.65 10.54 17.02 10.15 16.65C9.76 16.28 9.13 16.09 8.27 16.09H6.5V20.94ZM18.95 10.03C19.78 10.03 20.48 10.25 21.05 10.69C21.62 11.13 22.02 11.76 22.25 12.58C22.48 13.4 22.58 14.4 22.55 15.58H15.65C15.68 16.63 16.01 17.42 16.63 17.95C17.25 18.48 18.06 18.75 19.06 18.75C19.68 18.75 20.25 18.63 20.76 18.38C21.27 18.13 21.69 17.76 22 17.27L24 18.97C23.47 19.86 22.74 20.55 21.82 21.04C20.9 21.53 19.83 21.78 18.61 21.78C16.89 21.78 15.54 21.2 14.54 20.04C13.54 18.88 13.04 17.23 13.04 15.09C13.04 12.98 13.55 11.36 14.56 10.23C15.57 9.1 16.92 8.54 18.6 8.54C20.08 8.54 21.27 9.04 22.18 10.03ZM19.04 11.23C18.28 11.23 17.71 11.45 17.32 11.89C16.93 12.33 16.7 12.97 16.63 13.82H21.25C21.19 12.97 20.96 12.33 20.57 11.89C20.18 11.45 19.67 11.23 19.04 11.23ZM14.96 7.02H22.39V5.12H14.96V7.02Z"/>
                  </svg>
                  VIEW ON BEHANCE
                </a>
              )}

              {project.websiteLink && project.websiteLink !== '#' && (
                <a href={project.websiteLink} target="_blank" rel="noopener noreferrer" className={styles.websiteBtn}>
                  <Globe size={20} />
                  VISIT WEBSITE
                </a>
              )}

              <Link href="/#projects" className={styles.closeDetailsBtn}>
                CLOSE DETAILS
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
