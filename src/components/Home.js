import { useState, useEffect } from 'react';
import styles from './Home.module.css';
import { ROLES, STATS } from '../data/portfolioData';

export default function Home({ onNav }) {
  const [typed, setTyped] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    let i = 0;
    const role = ROLES[roleIdx];
    setTyped('');
    const iv = setInterval(() => {
      i++;
      setTyped(role.slice(0, i));
      if (i >= role.length) {
        clearInterval(iv);
        setTimeout(() => setRoleIdx((p) => (p + 1) % ROLES.length), 2000);
      }
    }, 65);
    return () => clearInterval(iv);
  }, [roleIdx]);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.glowTeal} />
      <div className={styles.glowPurple} />
      <div className={styles.content}>
        <div className={styles.greeting}>// Hello, World!</div>
        <h1 className={styles.name}>
          I'm <span className={styles.accent}>Animesh</span>
          <br />Maharjan
        </h1>
        <div className={styles.typerow}>
          <span className={styles.arrow}>&gt;</span>
          <span className={styles.typed}>{typed}</span>
          <span className={styles.cursor} />
        </div>
        <p className={styles.bio}>
          8+ years building scalable web applications across Nepal. Full stack
          specialist in{' '}
          <span className={styles.hl}>.NET Core</span>,{' '}
          <span className={styles.hl}>Angular</span> &{' '}
          <span className={styles.hl}>React</span> — from fintech remittance
          systems to HR platforms.
        </p>
        <div className={styles.btns}>
          <button className={styles.btnPrimary} onClick={() => onNav('Projects')}>
            View Projects
          </button>
          <button className={styles.btnSecondary} onClick={() => onNav('Contact')}>
            Get In Touch
          </button>
        </div>
        <div className={styles.stats}>
          {STATS.map(([n, l]) => (
            <div key={l} className={styles.stat}>
              <div className={styles.statNum}>{n}</div>
              <div className={styles.statLabel}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
