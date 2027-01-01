import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from 'react-icons/fa';
import heroPhoto from '../assets/deep-parmar-illustrated-city.jpeg';
import portraitPhoto from '../assets/deep-parmar-portrait.jpeg';

const Hero = () => {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), {
    stiffness: 160,
    damping: 20
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 160,
    damping: 20
  });

  return (
    <section id="hero" className="section hero-container">
      <div className="hero-content">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="greeting">Hey, I’m Deep <span>Surat</span></h2>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          I build things, <span className="highlight text-glow">show up</span> for my team, and keep learning.
        </motion.h1>
        
        <motion.h2
          className="role-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          From a Navy dream and game development to a focus on cloud.
        </motion.h2>
        
        <motion.p 
          className="hero-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Today I’m focused on cloud engineering, building on my Cloud Technology & Information Security background.
        </motion.p>

        <div className="hero-stack" aria-label="A few things that are part of my story">
          <span>Surat</span>
          <span>Cloud Tech · InfoSec</span>
        </div>
        
        <motion.div 
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <a href="#about" className="btn btn-glow">Get to know me</a>
          <a href="#projects" className="btn btn-outline">Things I’ve made</a>
          <div className="social-mini">
            <a href="https://github.com/Deepparmar07" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><FaGithub size={18} /></a>
            <a href="https://www.linkedin.com/in/deepparmar7" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><FaLinkedin size={18} /></a>
            <a href="mailto:Parmardeep5305@gmail.com" className="social-icon" aria-label="Email"><FaEnvelope size={18} /></a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
      >
        <motion.div
          className="personal-portrait"
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          onPointerMove={(event) => {
            if (prefersReducedMotion || event.pointerType !== 'mouse') return;
            const bounds = event.currentTarget.getBoundingClientRect();
            pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
            pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
          }}
          onPointerLeave={() => {
            pointerX.set(0);
            pointerY.set(0);
          }}
          whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 160, damping: 20 }}
        >
          <div className="personal-portrait-card">
            <img
              className="personal-hero-photo"
              src={heroPhoto}
              alt="Illustrated portrait of Deep Parmar overlooking a city at sunset."
            />
          </div>
          <div className="personal-photo-caption">
            <img className="personal-photo-headshot" src={portraitPhoto} alt="" />
            <span className="personal-photo-name">
              <strong>Deep Parmar</strong>
              <small>Surat, Gujarat</small>
            </span>
            <span className="personal-photo-mark" aria-hidden="true">DP</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
