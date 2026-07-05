import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiArrowRight,
} from "react-icons/fi";

import BrowserMockup from "./BrowserMockup";
import ProjectModal from "../ProjectModal/ProjectModal";
import "./ProjectCard.css";

const ProjectCard = ({ project }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      className={`project-card ${
        project.featured ? "featured" : ""
      }`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* LEFT */}

      <div className="project-image">

        <BrowserMockup
          image={project.image}
          title={project.title}
          live={project.live}
        />

      </div>

      {/* RIGHT */}

      <div className="project-content">

        <div className="project-top">

          <span
            className="project-badge"
            style={{
              background: `${project.accent}15`,
              color: project.accent,
            }}
          >
            {project.badge}
          </span>

          <span className="project-category">
            {project.category}
          </span>

        </div>

        <h3>{project.title}</h3>

        <h4>{project.subtitle}</h4>

        <p>{project.description}</p>

        {/* Tech */}

        <div className="tech-stack">

          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="tech-chip"
            >
              {tech}
            </span>
          ))}

        </div>

        {/* Features */}

        <ul className="feature-list">

          {project.features.map((feature) => (
            <li key={feature}>
              ✓ {feature}
            </li>
          ))}

        </ul>

        {/* Buttons */}

        <div className="project-buttons">

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="github-btn"
            >
              <FiGithub />

              GitHub
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="live-btn"
            >
              <FiExternalLink />

              Live Demo
            </a>
          )}

          <button
            className="details-btn"
            onClick={() => setOpen(true)}
          >

            View Details

            <FiArrowRight />

          </button>

        </div>

        <ProjectModal
          project={project}
          open={open}
          onClose={() => setOpen(false)}
        />

      </div>

    </motion.article>
  );
};

export default ProjectCard;