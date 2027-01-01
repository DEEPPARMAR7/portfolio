import './Experience.css';

const Experience = () => {
  const milestones = [
    {
      label: 'SCHOOL · NAVSARI',
      title: 'Sir C. J. N. Z. Madresa',
      subtitle: 'Classes 1–12 · Science',
      description: 'I studied here in Navsari through Class 12, completing the Science stream.'
    },
    {
      label: 'UNIVERSITY · VADODARA',
      title: 'B.Tech. in Computer Science & Engineering',
      subtitle: 'Cloud Technology & Information Security · ITM Vocational University',
      description: 'Graduated September 2026 · 9.31/10 CGPA.'
    },
    {
      label: 'WORK · 16 FEB–16 MAY 2026',
      title: 'Software Development Intern',
      subtitle: 'Grownited Private Limited',
      description: 'I completed a MERN-stack internship and delivered backend features with Node.js, Express, and MongoDB. I resolved 15+ backend bottlenecks, reducing API response time by 20%.'
    },
    {
      label: 'NOW · SURAT',
      title: 'A new chapter',
      subtitle: 'Focused on cloud',
      description: 'I’m currently based in Surat and building on my Cloud Technology & Information Security background.'
    }
  ];

  const credentials = [
    {
      issuer: 'GROWAI · 3-month course',
      title: 'Cyber Security Course',
      detail: 'Completed 5 November 2025',
      description: 'Ethical hacking methodologies, network security, and vulnerability assessment.'
    },
    {
      issuer: 'Coursera',
      title: 'Introduction to Cloud Computing',
      description: 'An introduction to cloud computing concepts and services.'
    },
    {
      issuer: 'Coursera',
      title: 'Foundations of Cybersecurity',
      description: 'Foundational concepts in cybersecurity.'
    }
  ];

  return (
    <section id="experience" className="section experience-container">
      <h2 className="section-title">My journey so far</h2>
      <div className="timeline">
        {milestones.map((milestone) => (
          <div className="timeline-item glass-card" key={milestone.label}>
            <div className="timeline-dot" />
            <div className="timeline-date">{milestone.label}</div>
            <div className="timeline-content">
              <h3>{milestone.title}</h3>
              <h4>{milestone.subtitle}</h4>
              <p>{milestone.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="credentials" aria-labelledby="credentials-title">
        <h3 id="credentials-title" className="credentials-title">Certificates &amp; training</h3>
        <div className="credentials-grid">
          {credentials.map((credential) => (
            <article className="credential-card glass-card" key={credential.title}>
              <span className="credential-issuer">{credential.issuer}</span>
              <h4>{credential.title}</h4>
              {credential.detail && <p className="credential-detail">{credential.detail}</p>}
              <p>{credential.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
