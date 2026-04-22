import { useRef } from 'react';
import useInView from '../hooks/useInView';
import styles from './Contact.module.css';

export default function Contact() {
  const ref = useRef();
  const visible = useInView(ref);

  return (
    <section id="contact" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.inner}>
        <div className={styles.label}>05. Contact</div>
        <h2 className={styles.title}>Let's Work Together</h2>
        <p className={styles.sub}>
          I'm currently open to new opportunities. Whether you have a project
          in mind or just want to say hi, my inbox is always open.
        </p>
        <a href="mailto:mhranimesh@gmail.com" className={styles.btn}>
          Say Hello →
        </a>
        <div className={styles.links}>
          <a href="mailto:mhranimesh@gmail.com" className={styles.link}>
            mhranimesh@gmail.com
          </a>
          <a href="tel:+9779843434260" className={styles.link}>
            +977 9843434260
          </a>
          <a
            href="https://www.linkedin.com/in/animesh-maharjan-793ab4159/"
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
