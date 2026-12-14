import { useState } from 'react';
import Nav from '../components/Nav';
import Background from '../components/Background';
import IntroLoader from '../components/IntroLoader';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  const [rainy, setRainy] = useState(false);

  return (
    <div className={`min-h-screen theme-root ${rainy ? 'theme-rainy' : ''}`}>
      <IntroLoader />
      <Background rainy={rainy} />
      <div className="paper-grain" />
      <Nav rainy={rainy} onToggleTheme={() => setRainy((v) => !v)} />
      <Hero rainy={rainy} />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certificates />
      <Contact />
      <Footer />
    </div>
  );
}
