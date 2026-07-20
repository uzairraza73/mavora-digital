import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="site-footer" className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.logoText}>
          Mavora <span className={styles.logoAccent}>Digital</span>
        </div>
        <div className={styles.creditText}>
          DESIGNED & ENGINEERED BY MUHAMMAD UZAIR RAZA
        </div>
      </div>
    </footer>
  );
}
