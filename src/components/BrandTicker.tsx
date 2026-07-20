import styles from './BrandTicker.module.css';

export default function BrandTicker() {
  return (
    <section className={styles.tickerSection}>
      {/* Edge glows */}
      <div className={styles.tickerGlowLeft} />
      <div className={styles.tickerGlowRight} />

      <div className={styles.tickerInner}>
        {/* Left text */}
        <div className={styles.tickerTextContainer}>
          <p className={styles.tickerText}>
            Trusted by the biggest<br />
            brand worldwide
          </p>
        </div>

        {/* Logos container */}
        <div className={styles.tickerLogos}>
          {/* Placeholders - to be replaced with real brand images later */}
          <div className={styles.logoPlaceholder}>AR Markting</div>
          <div className={styles.logoPlaceholder}>NexusGroup</div>
          <div className={styles.logoPlaceholder}>IMJD</div>
          <div className={styles.logoPlaceholder}>Lion Group</div>
        </div>
      </div>

      {/* Bottom center dot */}
      <div className={styles.tickerDot} />
    </section>
  );
}
