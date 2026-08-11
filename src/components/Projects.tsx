'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Projects.module.css';
import { projectCategories, projectsData } from '@/data/projectsData';

const VISIBLE_LIMIT = 6;

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, VISIBLE_LIMIT);
  const hasMore = filteredProjects.length > VISIBLE_LIMIT && !showAll;

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setShowAll(false); // reset when switching tabs
  };

  return (
    <section id="projects" className={`section container ${styles.projectsSection}`}>
      {/* Ambient background glow */}
      <div className={styles.projectsOrb1} />
      <div className={styles.projectsOrb2} />

      {/* Header Badge strictly titled 'PROJECTS' */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="sectionHeaderLine"
      >
        <div className="sectionHeaderBadge">
          <span className="sectionHeaderBadgeGlow" />
          PROJECTS
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        className={styles.filterTabs}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {projectCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ''}`}
            >
              <span>{cat.label}</span>
            </button>
          );
        })}
      </motion.div>

      {/* Project Card Grid */}
      <motion.div className={styles.projectsGrid} layout>
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
            >
              <Link href={`/projects/${project.id}`} style={{ textDecoration: 'none', display: 'block' }}>
                <div className={styles.projectCard}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className={styles.projectImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
                    />

                    {/* Hover overlay */}
                    <div className={styles.cardHoverOverlay}>
                      <div className={styles.detailsButton}>Details</div>
                    </div>

                    {project.isVideo && (
                      <div className={styles.playBadge}>
                        <Play size={14} fill="#ffffff" />
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* View All button — appears when more than 6 projects exist */}
      <AnimatePresence>
        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.4 }}
            style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}
          >
            <button
              onClick={() => setShowAll(true)}
              className={styles.viewAllBtn}
            >
              View All Projects
              <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

