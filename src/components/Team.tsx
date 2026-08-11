'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './Team.module.css';

import { teamMembers } from '@/data/teamMembers';

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function Team() {
  return (
    <section id="team" className={`section container ${styles.teamSection}`}>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="sectionHeaderLine"
      >
        <div className="sectionHeaderBadge">
          <span className="sectionHeaderBadgeGlow" />
          OUR TEAM
        </div>
      </motion.div>

      <motion.p
        className={styles.teamSubtitle}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        The passionate people behind every campaign, design, and digital breakthrough.
      </motion.p>

      {/* Team Grid */}
      <div className={styles.teamGrid}>
        {teamMembers.map((member, i) => (
          <Link key={member.slug} href={`/team/${member.slug}`} className={styles.teamCardLink}>
            <motion.div
              className={styles.teamCard}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {/* Accent top strip */}
              <div className={styles.teamCardAccent} style={{ background: member.color }} />

              {/* Avatar */}
              <div className={styles.teamAvatarWrapper}>
                <div
                  className={styles.teamAvatar}
                  style={{ background: `${member.color}22`, border: `2px solid ${member.color}55`, overflow: 'hidden' }}
                >
                  {member.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.3)' }} />
                  ) : (
                    <span className={styles.teamInitials} style={{ color: member.color }}>
                      {member.initials}
                    </span>
                  )}
                </div>
                <div className={styles.teamAvatarGlow} style={{ background: member.color }} />
              </div>

              {/* Info */}
              <h3 className={styles.teamName}>{member.name}</h3>
              <span className={styles.teamRole} style={{ color: member.color }}>{member.role}</span>

              {/* View Profile CTA */}
              <div className={styles.teamViewBtn} style={{ borderColor: `${member.color}44`, color: member.color }}>
                View Profile →
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
