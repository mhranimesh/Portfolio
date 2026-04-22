import styles from './Navbar.module.css';
import { NAV } from '../data/portfolioData';

export default function Navbar({ active, onNav }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>AM<span>.</span></div>
      <div className={styles.links}>
        {NAV.map((n) => (
          <span
            key={n}
            className={`${styles.link} ${active === n ? styles.active : ''}`}
            onClick={() => onNav(n)}
          >
            {n}
          </span>
        ))}
      </div>
      <a href="mailto:mhranimesh@gmail.com" className={styles.hire}>Hire Me</a>
    </nav>
  );
}
