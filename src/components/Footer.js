import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>AM.</div>
      <div className={styles.copy}>
        Designed &amp; Built by Animesh Maharjan · Kathmandu, Nepal
      </div>
    </footer>
  );
}
