import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Leadership from './components/Leadership';
import Contact from './components/Contact';
import { FaBars, FaTimes } from 'react-icons/fa';
import './index.css';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav>
        <a className="logo" href="#hero" aria-label="Deep Parmar home">
          <img className="logo-avatar" src="/deep-parmar.ico" alt="" />
        </a>
        <button
          className="mobile-menu-icon"
          type="button"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
        <div id="primary-navigation" className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#about" onClick={closeMenu}>My story</a>
          <a href="#projects" onClick={closeMenu}>Things I’ve made</a>
          <a href="#leadership" onClick={closeMenu}>Beyond the screen</a>
          <a href="#experience" onClick={closeMenu}>My journey</a>
          <a href="#skills" onClick={closeMenu}>My toolkit</a>
          <a href="#contact" onClick={closeMenu}>Say hello</a>
        </div>
      </nav>
      <main>
        <Hero />
        <About />
        <Projects />
        <Leadership />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

export default App;
