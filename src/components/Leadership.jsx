import { motion } from 'framer-motion';
import { FaAnchor, FaShieldAlt, FaMedal, FaChess } from 'react-icons/fa';
import './Leadership.css';

const Leadership = () => {
  return (
    <section id="leadership" className="section leadership-container">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Outside the screen
      </motion.h2>
      
      <div className="leadership-grid">
        <motion.div 
          className="leadership-card glass-card bento-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -7, rotateX: 1.2, rotateY: -1 }}
          style={{ transformPerspective: 1000 }}
        >
          <FaShieldAlt className="leadership-icon" />
          <h3>A different kind of challenge</h3>
          <p>I completed Stage I of the Indian Navy SSB selection process—an experience far outside the usual day-to-day of building software.</p>
        </motion.div>

        <motion.div 
          className="leadership-card glass-card bento-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ y: -7, rotateX: 1.2, rotateY: -1 }}
          style={{ transformPerspective: 1000 }}
        >
          <FaAnchor className="leadership-icon" />
          <h3>Junior Naval Division NCC</h3>
          <p>I completed Junior Naval Division NCC at school, earned an A Certificate, and was selected as a squad leader during Naval Training Camp.</p>
        </motion.div>

        <motion.div 
          className="leadership-card glass-card bento-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ y: -7, rotateX: 1.2, rotateY: -1 }}
          style={{ transformPerspective: 1000 }}
        >
          <FaChess className="leadership-icon" />
          <h3>Chess tournaments</h3>
          <p>I played chess at school and took part in tournaments—another part of my life that happened away from the screen.</p>
        </motion.div>

        <motion.div 
          className="leadership-card glass-card bento-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ y: -7, rotateX: 1.2, rotateY: -1 }}
          style={{ transformPerspective: 1000 }}
        >
          <FaMedal className="leadership-icon" />
          <h3>On the court</h3>
          <p>I earned college-level medals in volleyball and cricket—two team sports that are part of my life beyond tech.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Leadership;
