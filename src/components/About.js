import { useRef } from 'react';
import useInView from '../hooks/useInView';
import styles from './About.module.css';
import { ABOUT_DETAILS } from '../data/portfolioData';

export default function About() {
  const ref = useRef();
  const visible = useInView(ref);

  return (
    <section id="about" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.inner}>
        <div className={styles.label}>01. About Me</div>
        <h2 className={styles.title}>Who I Am</h2>
        <div className={styles.grid}>
          <div>
            <p className={styles.para}>
              Insightful, results-driven IT professional based in{' '}
              <span className={styles.hl}>Kirtipur, Kathmandu</span>. I have
              notable success directing a broad range of corporate IT initiatives
              — from analysis and design to full life cycle project management.
            </p>
            <p className={styles.para}>
              My expertise spans enterprise-grade backend systems with{' '}
              <span className={styles.accent}>.NET Core</span> and modern
              frontend frameworks like{' '}
              <span className={styles.accent}>Angular</span> and{' '}
              <span className={styles.accent}>React</span>. I take pride in
              writing clean, maintainable code with real-world impact.
            </p>
          </div>
          <div className={styles.details}>
            {ABOUT_DETAILS.map(([k, v]) => (
              <div key={k} className={styles.detailRow}>
                <span className={styles.key}>{k}</span>
                <span className={styles.val}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
