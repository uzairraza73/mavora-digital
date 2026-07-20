'use client';

import { Mail, MessageCircle, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={`section container ${styles.contactSection}`}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="sectionHeaderLine"
      >
        <div className="sectionHeaderBadge">
          <span className="sectionHeaderBadgeGlow" />
          LET'S CONNECT
        </div>
      </motion.div>

      <div className={styles.contactGrid}>
        {/* Left Column */}
        <div className={styles.leftCol}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={styles.availabilityCard}
          >
            <span className={styles.availabilityBadge}>AVAILABILITY</span>
            <h3 className={styles.availabilityText}>
              Currently accepting new project inquiries for Q2 2026.
            </h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.contactInfo}
          >
            <a href="mailto:mavoradigital.official@gmail.com" className={styles.infoRow}>
              <div className={styles.iconCircle}>
                <Mail size={18} />
              </div>
              <span className={styles.infoText}>mavoradigital.official@gmail.com</span>
            </a>
            
            <a href="https://wa.me/923266572559" target="_blank" rel="noopener noreferrer" className={styles.infoRow}>
              <div className={styles.iconCircle}>
                <MessageCircle size={18} />
              </div>
              <span className={styles.infoText}>03266572559</span>
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={styles.socialRow}
          >
            <a href="https://www.facebook.com/mavoradigital/" target="_blank" rel="noopener noreferrer" className={styles.socialCircle} aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://www.linkedin.com/in/mavora-digital-44814528b/" target="_blank" rel="noopener noreferrer" className={styles.socialCircle} aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://www.pinterest.com/mavoradigital/" target="_blank" rel="noopener noreferrer" className={styles.socialCircle} aria-label="Pinterest">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345l-.288 1.178c-.043.178-.145.219-.324.135-1.205-.562-1.956-2.31-1.956-3.722 0-3.037 2.21-5.827 6.37-5.827 3.336 0 5.928 2.378 5.928 5.556 0 3.315-2.091 5.986-4.993 5.986-1.933 0-3.753-1.004-4.375-2.193l-1.189 4.529c-.43 1.642-1.592 3.699-2.377 4.954C8.948 23.593 10.435 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
            </a>
            <a href="https://www.instagram.com/mavoradigital?igsh=dGd5aG41aXVtb3Bv" target="_blank" rel="noopener noreferrer" className={styles.socialCircle} aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </motion.div>
        </div>

        {/* Right Column - Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={styles.rightCol}
        >
          <div className={styles.formCard}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>NAME</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className={styles.formGroup}>
                <label>EMAIL</label>
                <input type="email" placeholder="john@example.com" />
              </div>
            </div>
            
            <div className={styles.formGroup}>
              <label>SUBJECT</label>
              <input type="text" placeholder="Project Inquiry" />
            </div>

            <div className={styles.formGroup}>
              <label>MESSAGE</label>
              <textarea placeholder="How can I help you today?" rows={4}></textarea>
            </div>

            <button className={styles.submitBtn}>
              INITIALIZE CONNECTION <Rocket size={16} className={styles.btnIcon} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
