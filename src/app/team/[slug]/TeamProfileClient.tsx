'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { teamMembers } from '@/data/teamMembers';
import styles from './TeamProfile.module.css';

type Member = (typeof teamMembers)[number];

export default function TeamProfileClient({ member }: { member: Member }) {
  return (
    <main className={styles.profilePage}>
      {/* Background glow */}
      <div className={styles.bgGlow} style={{ background: `radial-gradient(ellipse 60% 60% at 70% 30%, ${member.color}18, transparent)` }} />

      <div className={styles.profileContainer}>

        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/#team" className={styles.backBtn}>
            <ArrowLeft size={16} /> Back to Team
          </Link>
        </motion.div>

        <div className={styles.profileGrid}>

          {/* Left: Avatar + Socials */}
          <motion.div
            className={styles.profileLeft}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Avatar card */}
            <div 
              className={styles.avatarCard} 
              style={{ 
                borderColor: `${member.color}33`, 
                padding: member.image ? '0' : '3rem 2rem'
              }}
            >
              {member.image ? (
                <div style={{ width: '100%', aspectRatio: '1/1', position: 'relative', display: 'flex' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className={styles.avatarCardAccent} style={{ background: member.color, zIndex: 2 }} />
                </div>
              ) : (
                <>
                  <div className={styles.avatarGlowRing} style={{ background: `${member.color}22`, border: `2px solid ${member.color}55` }}>
                    <span className={styles.avatarInitials} style={{ color: member.color }}>
                      {member.initials}
                    </span>
                  </div>
                  <div className={styles.avatarCardAccent} style={{ background: member.color }} />
                </>
              )}
            </div>

            {/* Social links */}
            <div className={styles.profileSocials}>
              {member.socials.linkedin && (
                <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className={styles.profileSocialLink} style={{ '--hc': member.color } as React.CSSProperties}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>
              )}
              {member.socials.instagram && (
                <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" className={styles.profileSocialLink} style={{ '--hc': member.color } as React.CSSProperties}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  Instagram
                </a>
              )}
              {member.socials.whatsapp && (
                <a href={member.socials.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.profileSocialLink} style={{ '--hc': member.color } as React.CSSProperties}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  WhatsApp
                </a>
              )}
              {member.socials.facebook && (
                <a href={member.socials.facebook} target="_blank" rel="noopener noreferrer" className={styles.profileSocialLink} style={{ '--hc': member.color } as React.CSSProperties}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  Facebook
                </a>
              )}
              {!member.socials.linkedin && !member.socials.instagram && !member.socials.whatsapp && !member.socials.facebook && (
                <p className={styles.socialsComingSoon}>Social links coming soon</p>
              )}
            </div>
          </motion.div>

          {/* Right: Info */}
          <motion.div
            className={styles.profileRight}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.profileRoleTag} style={{ color: member.color, background: `${member.color}15`, borderColor: `${member.color}30` }}>
              {member.roleShort}
            </span>

            <h1 className={styles.profileName}>{member.name}</h1>
            <h2 className={styles.profileRole}>{member.role}</h2>

            <div className={styles.profileDivider} style={{ background: `linear-gradient(90deg, ${member.color}, transparent)` }} />

            <p className={styles.profileBio}>{member.bio}</p>

            {/* Skills */}
            <div className={styles.skillsSection}>
              <h3 className={styles.skillsTitle}>Skills & Expertise</h3>
              <div className={styles.skillsGrid}>
                {member.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    className={styles.skillChip}
                    style={{ borderColor: `${member.color}40`, background: `${member.color}10` }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className={styles.skillDot} style={{ background: member.color }} />
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Back to team */}
            <Link href="/#team" className={styles.profileBackBtn} style={{ background: member.color }}>
              ← Back to Team
            </Link>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
