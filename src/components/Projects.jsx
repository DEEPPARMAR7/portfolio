import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaArrowRight, FaExternalLinkAlt, FaGithub, FaTimes } from 'react-icons/fa';
import epixboxArchitecture from '../assets/epixbox-architecture.svg';
import epixboxDashboard from '../assets/epixbox-report-dashboard.png';
import epixboxGalleryOrganizer from '../assets/epixbox-report-gallery.png';
import epixboxPublicPortfolio from '../assets/epixbox-report-portfolio.png';
import epicboxFileManager from '../assets/epicbox-file-manager.png';
import epicboxLogo from '../assets/epicbox-logo.svg';
import eventManagementHomepage from '../assets/event-management-homepage.png';
import jssNgoHomepage from '../assets/jss-ngo-homepage.png';
import './Projects.css';

const projects = [
  {
    number: '01',
    title: 'EpixBox',
    featured: true,
    subtitle: 'A cloud-backed photography platform',
    type: 'PHOTO PLATFORM',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'AWS S3', 'CloudFront', 'Docker', 'Terraform'],
    desc: 'A full-stack photography platform for organizing photos, publishing portfolios, and taking client work from private proofing through approval. It combines a React experience and Express API with relational business data and a separate media-delivery pipeline.',
    workflow: 'React experience → Express API → PostgreSQL metadata → private S3 media → CloudFront delivery.',
    highlights: [
      'Manage public portfolios and private or public galleries',
      'Support client proofing, photo selections, comments, and approvals',
      'Keep application data in PostgreSQL and media objects in private S3',
      'Deliver image assets through CloudFront'
    ],
    detailSections: [
      {
        title: 'Photographer workflow',
        body: 'Photographers can organize galleries, publish portfolio pages, and share private proofing experiences. Clients can review photos and provide selections, comments, or approvals; the codebase also includes download and administration workflows.'
      },
      {
        title: 'API and application data',
        body: 'The React client uses a Node.js and Express API. Sequelize and PostgreSQL manage application records, while API middleware covers authentication, validation, rate limits, and role-based access.'
      },
      {
        title: 'Media and deployment',
        body: 'Sharp supports image processing; private S3 stores media, signed URLs control object access, and CloudFront delivers images. The configured app uses Vercel, Render, and Neon. Docker, local Kubernetes, and Terraform are included for development and validation; the Terraform AWS foundation has not been applied to production.'
      }
    ],
    liveLink: 'https://epixbox.vercel.app/',
    sourceLink: 'https://github.com/Deepparmar07/Epixbox',
    apiDocsLink: 'https://epixbox.onrender.com/api/docs',
    screenshot: epixboxDashboard,
    screenshotAlt: 'EpixBox dashboard screenshot showing its overview, statistics, getting-started cards, and quick links.',
    screenshotCaption: 'Dashboard · overview and getting-started actions',
    detailScreenshots: [
      {
        image: epixboxGalleryOrganizer,
        alt: 'EpixBox gallery organizer showing collection folders, media controls, and gallery visibility.',
        caption: 'Gallery organizer · manage collections and media'
      },
      {
        image: epixboxPublicPortfolio,
        alt: 'EpixBox public portfolio page displaying a photographer profile and photo collections.',
        caption: 'Public portfolio · visitor-facing photo collections'
      }
    ],
    architecture: epixboxArchitecture,
    architectureAlt: 'EpixBox configured architecture showing Vercel, Render, Neon PostgreSQL, private S3 storage, and CloudFront delivery.'
  },
  {
    number: '02',
    title: 'EpicBox',
    subtitle: 'A private file manager',
    type: 'SECURE CLOUD STORAGE',
    tech: ['TypeScript', 'Supabase', 'PostgreSQL', 'AWS S3', 'Edge Functions', 'AES-GCM'],
    desc: 'A cloud file manager for organizing, previewing, and sharing files. Browser-side AES-GCM encryption runs before upload, while Supabase manages identity and file metadata and a private S3 bucket stores the encrypted objects.',
    workflow: 'Browser-side AES-GCM encryption → Supabase access checks → private S3 storage → short-lived file links.',
    highlights: [
      'Upload, search, sort, preview, and organize files into folders and categories',
      'Use favorites, recent files, and a recycle bin to manage the workspace',
      'Share files with expiring or password-protected links and download controls',
      'Check access through Supabase before issuing short-lived URLs for private S3'
    ],
    detailSections: [
      {
        title: 'File-management experience',
        body: 'The workspace brings uploads, search, sorting, previews, folders, and file categories together. Favorites, recent files, a recycle bin, and settings help users manage their files; sharing supports expiry, optional passwords, download permissions, QR codes, and access statistics.'
      },
      {
        title: 'Security and storage flow',
        body: 'The browser encrypts files with AES-GCM before upload. Supabase Auth and PostgreSQL handle accounts, file and folder metadata, and sharing records. For S3 operations, an Edge Function checks the signed-in user and ownership or share permissions, then returns a short-lived presigned URL for direct browser-to-private-S3 transfer.'
      },
      {
        title: 'Storage choices',
        body: 'Private AWS S3 is the primary object store, while existing Supabase Storage files remain supported. Database policies and role checks protect application data separately from the file-transfer URLs. The hosted React application is served from Vercel.'
      }
    ],
    liveLink: 'https://epicbox.vercel.app/',
    sourceLink: 'https://github.com/Deepparmar07/Epicbox',
    screenshot: epicboxFileManager,
    screenshotAlt: 'EpicBox file manager showing search, upload controls, and a sample folder.',
    screenshotCaption: 'Homepage · file search, upload controls, and folder view',
    visual: {
      image: epicboxLogo,
      alt: 'EpicBox logo'
    }
  },
  {
    number: '03',
    title: 'JSS NGO Website',
    subtitle: 'A website for a community organization',
    type: 'COMMUNITY WEBSITE',
    visualTone: 'community',
    tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Nodemailer'],
    desc: 'A multi-page website for a community organization, with information about its work, projects, events, and ways to volunteer or get in touch. The static pages are paired with an Express API for backend form and donation-related workflows.',
    workflow: 'Website pages → Express API endpoints → configured database and email services.',
    highlights: [
      'Separate pages for the organization, projects, events, volunteering, galleries, and contact',
      'Express API endpoints for volunteer applications and contact messages',
      'MongoDB and Nodemailer integrations in the backend',
      'Donation page with a Razorpay option'
    ],
    detailSections: [
      {
        title: 'Visitor experience',
        body: 'The site is organized into focused pages for the organization, its projects and events, volunteer information and registration, donations, photo and video galleries, contact, and privacy information. The homepage gives visitors a starting point to explore the organization and its work.'
      },
      {
        title: 'Backend integration',
        body: 'The static website is paired with a Node.js and Express API. The backend includes routes for volunteer applications, contact messages, and donation-related records, with MongoDB/Mongoose and Nodemailer integrations configured on the server.'
      },
      {
        title: 'Payment-flow note',
        body: 'The donation page displays a Razorpay option, but its button is not connected to server-side order verification. Payments are therefore not yet recorded in the app’s database or followed by backend receipt emails.'
      }
    ],
    liveLink: 'https://jsngo.netlify.app/',
    sourceLink: 'https://github.com/Deepparmar07/JSS-NGO',
    screenshot: jssNgoHomepage,
    screenshotAlt: 'JSS NGO homepage showing the organization navigation and homepage banner.',
    screenshotCaption: 'Homepage · Jenil Sewa Sansthan'
  },
  {
    number: '04',
    title: 'Event Management System',
    subtitle: 'A Flask app for campus events',
    type: 'EVENT MANAGEMENT',
    visualTone: 'events',
    tech: ['Python', 'Flask', 'MySQL', 'HTML5', 'Docker'],
    desc: 'A web app for listing campus events, registering students, and helping administrators manage events and review attendees.',
    workflow: 'Flask routes and templates → MySQL tables for events, participants, event types, locations, and admin access.',
    highlights: [
      'Browse event details including category, venue, date, fee, and capacity',
      'Register students with duplicate-registration and capacity checks',
      'Create or remove events and review participants by event'
    ],
    detailSections: [
      {
        title: 'Finding and joining events',
        body: 'Students can browse event information such as its category, venue, date, fee, and capacity, then register for an event. The app checks for duplicate registrations and available capacity before accepting a registration.'
      },
      {
        title: 'Administration',
        body: 'Administrators can create or remove events and review the participants registered for a selected event. The app separates the attendee workflow from the event-management tasks.'
      },
      {
        title: 'Relational data model',
        body: 'The Flask routes and templates use MySQL tables for events, participants, event types, locations, branches, and administrator access. The ER diagram in the preview documents how those records relate.'
      }
    ],
    screenshot: eventManagementHomepage,
    screenshotAlt: 'Event Management System homepage with event information and administrator login navigation.',
    screenshotCaption: 'Website homepage · event information and admin entry',
    sourceLink: 'https://github.com/DEEPPARMAR7/event-management-system',
    architecture: 'https://user-images.githubusercontent.com/92677342/201560821-96115972-5b09-4cb1-8c4e-c367c2ce047f.png',
    architectureAlt: 'Event Management System database ER diagram showing event, participant, event type, location, branch, and admin tables.',
    architectureCaption: 'Database ER diagram · from the project README'
  },
  {
    number: '05',
    title: 'Attendance Management',
    subtitle: 'A college desktop project',
    type: 'DESKTOP APPLICATION',
    visualTone: 'attendance',
    tech: ['Core Java', 'Java Swing', 'JDBC', 'MySQL'],
    desc: 'A desktop app for tracking student attendance and generating reports, built with Java Swing, JDBC, and MySQL.',
    workflow: 'Java Swing desktop app → JDBC → MySQL attendance records.',
    highlights: [
      'Record student attendance through a desktop interface',
      'Persist attendance records in MySQL through JDBC',
      'Generate reports from stored attendance data'
    ],
    detailSections: [
      {
        title: 'Desktop attendance workflow',
        body: 'This college project is a Java Swing desktop application rather than a browser-based website. Its attendance workflow brings record entry and report generation into one local application.'
      },
      {
        title: 'Database connection',
        body: 'JDBC connects the Java application to MySQL, where attendance records are stored for later review and reporting.'
      },
      {
        title: 'Project preview',
        body: 'There is no hosted website or public live demo for this desktop project, so the card uses an illustrative preview instead of a website screenshot.'
      }
    ]
  }
];

const ProjectLinks = ({ project }) => (
  <div className="project-links">
    {project.liveLink && (
      <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn-small interactive">
        <FaExternalLinkAlt size={13} /> Live demo
      </a>
    )}
    {project.apiDocsLink && (
      <a href={project.apiDocsLink} target="_blank" rel="noreferrer" className="btn-small interactive">
        <FaExternalLinkAlt size={13} /> API docs
      </a>
    )}
    {project.sourceLink && (
      <a href={project.sourceLink} target="_blank" rel="noreferrer" className="btn-small btn-outline interactive">
        <FaGithub size={14} /> Source code
      </a>
    )}
  </div>
);

const ProjectDetails = ({ project, dialogRef, onClose }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {project && (
        <motion.dialog
          ref={dialogRef}
          className="project-dialog"
          aria-labelledby="project-dialog-title"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClose={onClose}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <motion.article
            className="project-dialog-panel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            <header className="project-dialog-header">
              <div>
                <span className="project-dialog-kicker">{project.number} / CASE STUDY</span>
                <h2 id="project-dialog-title">{project.title}</h2>
                <p>{project.subtitle}</p>
              </div>
              <button className="project-dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close project details" autoFocus>
                <FaTimes />
              </button>
            </header>

            <div className="project-dialog-content">
              <section className="project-dialog-story" aria-label={`${project.title} overview`}>
                <span className="project-dialog-label">OVERVIEW</span>
                <p>{project.desc}</p>
                <h3>How it works</h3>
                <p className="project-workflow">{project.workflow}</p>
                <h3>What it includes</h3>
                <ul>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                {project.detailSections && (
                  <div className="project-dialog-detail-sections">
                    <h3>Inside the build</h3>
                    {project.detailSections.map((section) => (
                      <section className="project-dialog-detail-section" key={section.title}>
                        <h4>{section.title}</h4>
                        <p>{section.body}</p>
                      </section>
                    ))}
                  </div>
                )}
                <h3>Built with</h3>
                <div className="project-tech project-dialog-tech">
                  {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <ProjectLinks project={project} />
              </section>

              <div className="project-dialog-visuals">
                {(project.screenshot || project.detailScreenshots?.length || project.architecture) && (
                  <div className="project-dialog-visuals-intro">
                    <span className="project-dialog-label">PROJECT VIEW</span>
                    <p>
                      {project.liveLink
                        ? 'Website screenshots are shown here. Use Live demo to open the live site in a new tab; private dashboards may require sign-in.'
                        : 'Website screenshot and architecture diagram are shown below.'}
                    </p>
                  </div>
                )}
                {project.screenshot && (
                  <figure className="project-detail-figure">
                    <img src={project.screenshot} alt={project.screenshotAlt} />
                    <figcaption>{project.screenshotCaption}</figcaption>
                  </figure>
                )}
                {project.detailScreenshots?.map((screenshot) => (
                  <figure className="project-detail-figure" key={screenshot.caption}>
                    <img src={screenshot.image} alt={screenshot.alt} />
                    <figcaption>{screenshot.caption}</figcaption>
                  </figure>
                ))}
                {project.architecture && (
                  <figure className="project-detail-figure project-architecture-figure">
                    <img src={project.architecture} alt={project.architectureAlt} />
                    <figcaption>{project.architectureCaption || 'Configured application architecture'}</figcaption>
                  </figure>
                )}
                {!project.screenshot && !project.detailScreenshots?.length && !project.architecture && (
                  <div className="project-detail-figure project-detail-no-website">
                    <span className="project-dialog-label">DESKTOP APPLICATION</span>
                    <p>This project runs locally as a desktop app, so there is no hosted website to open.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.article>
        </motion.dialog>
      )}
    </AnimatePresence>
  );
};

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const dialogRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeProject || !dialogRef.current) return undefined;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [activeProject]);

  return (
    <section id="projects" className="section projects-container">
      <motion.h2
        className="section-title"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Things I’ve made
      </motion.h2>
      <p className="projects-intro">A closer look at what I built, how it works, and the tools behind it.</p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            key={project.number}
            className={`project-card bento-card ${project.featured ? 'project-card-featured' : ''}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={shouldReduceMotion ? undefined : {
              y: -8,
              rotateX: 1.2,
              rotateY: index % 2 === 0 ? 1.1 : -1.1,
              scale: 1.008
            }}
            style={{ transformPerspective: 1200 }}
          >
            <div className="project-card-inner">
              <div className={`project-preview-stage ${project.screenshot ? '' : 'project-preview-stage-generated'}`}>
                <div className="project-preview-orbit" aria-hidden="true" />
                {project.screenshot ? (
                  <div className="project-preview-frame">
                    <img src={project.screenshot} alt={project.screenshotAlt} />
                  </div>
                ) : (
                  <div className={`project-preview-concept ${project.visualTone ? `project-preview-concept-${project.visualTone}` : ''}`}>
                    <span className="concept-window concept-window-back" aria-hidden="true" />
                    <span className="concept-window concept-window-front" aria-hidden="true" />
                    {project.visual?.image && <img src={project.visual.image} alt="" aria-hidden="true" />}
                    <span className="concept-project-type">{project.type}</span>
                    <strong>{project.number}</strong>
                    <span className="concept-project-name">{project.title}</span>
                  </div>
                )}
                <span className="project-preview-index">{project.number} / {project.type}</span>
                {project.featured && <span className="project-featured-label">FEATURED BUILD</span>}
              </div>

              <div className="project-card-body">
                <div className="project-content">
                  <span className="project-card-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>
                  <p>{project.desc}</p>
                  {project.featured && (
                    <ul className="project-card-highlights">
                      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  )}
                  <div className="project-tech">
                    {project.tech.slice(0, 5).map((technology) => <span key={technology}>{technology}</span>)}
                    {project.tech.length > 5 && <span className="project-tech-more">+{project.tech.length - 5}</span>}
                  </div>
                </div>
                <div className="project-card-actions">
                  <button className="project-open-button" type="button" onClick={() => setActiveProject(project)}>
                    Explore project <FaArrowRight size={13} />
                  </button>
                  <ProjectLinks project={project} />
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <ProjectDetails
        project={activeProject}
        dialogRef={dialogRef}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};

export default Projects;
