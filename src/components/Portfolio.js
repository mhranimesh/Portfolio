import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';
import { NAV } from '../data/portfolioData';

export default function Portfolio() {
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const onScroll = () => {
      NAV.forEach((n) => {
        const el = document.getElementById(n.toLowerCase());
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 120 && r.bottom > 120) setActive(n);
        }
      });
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (name) => {
    document.getElementById(name.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setActive(name);
  };

  return (
    <div>
      <Navbar active={active} onNav={scrollTo} />
      <Home onNav={scrollTo} />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
