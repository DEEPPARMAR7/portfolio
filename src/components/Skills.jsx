import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Cloud & Infrastructure",
      skills: ["AWS (EC2, S3, IAM)", "CloudFront", "Azure", "Docker", "Kubernetes (local)", "Terraform", "GitHub Actions"]
    },
    {
      title: "Backend & APIs",
      skills: ["Node.js", "Express.js", "REST APIs", "Flask", "Supabase Edge Functions"]
    },
    {
      title: "Databases & Storage",
      skills: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Mongoose", "Sequelize", "AWS S3"]
    },
    {
      title: "Languages & Security",
      skills: ["JavaScript", "TypeScript", "Python", "Java", "C", "C++", "AES-GCM", "RBAC"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="section skills-container">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Tools I use to make things
      </motion.h2>
      
      <motion.div 
        className="skills-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skillCategories.map((category, index) => (
          <motion.div 
            key={index} 
            className="skill-card bento-card"
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.02 }}
          >
            <h3>{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
