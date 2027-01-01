import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-container">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        A story rooted in Navsari
      </motion.h2>
      
      <motion.div 
        className="about-content glass-card bento-card"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="about-text">
          I’m Deep Parmar, originally from Navsari. My early dreams of serving in the Navy and becoming a game developer led me to choose B.Tech CSE. I completed Stage I of the Indian Navy SSB, and today I’m focused on cloud engineering.
        </p>
        <p className="about-text">
          Beyond tech, my story includes Junior Naval Division NCC and an A Certificate, school chess tournaments, and college medals in volleyball and cricket.
        </p>
        
        <div className="about-stats">
          <motion.div className="stat-box" whileHover={{ scale: 1.1 }}>
            <h3>Navsari</h3>
            <p>Where my story began</p>
          </motion.div>
          <motion.div className="stat-box" whileHover={{ scale: 1.1 }}>
            <h3>B.Tech CSE</h3>
            <p>My foundation</p>
          </motion.div>
          <motion.div className="stat-box" whileHover={{ scale: 1.1 }}>
            <h3>Cloud</h3>
            <p>My focus today</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
