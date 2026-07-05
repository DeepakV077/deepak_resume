import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiX,
  FiAlertCircle,
  FiCheckCircle,
  FiBookOpen,
  FiUser,
  FiBriefcase
} from "react-icons/fi";

import BrowserMockup from "../Projects/BrowserMockup";
import "./ProjectModal.css";

const ProjectModal = ({ project, open, onClose }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [open]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            {/* Top Close Button */}
            <button
              className="modal-close-icon-btn"
              onClick={onClose}
              aria-label="Close modal"
            >
              <FiX size={20} />
            </button>

            {/* Modal Header */}
            <div className="modal-header-section">
              <div className="modal-tags">
                <span
                  className="modal-badge"
                  style={{
                    background: `${project.accent}15`,
                    color: project.accent,
                  }}
                >
                  {project.badge}
                </span>
                <span className="modal-category">{project.category}</span>
              </div>
              <h2 className="modal-title">
                {project.title}
              </h2>
              <p className="modal-subtitle">{project.subtitle}</p>
            </div>

            <div className="modal-divider"></div>

            {/* Large Screenshot Mockup */}
            <div className="modal-screenshot-section">
              <BrowserMockup
                image={project.image}
                title={project.title}
                live={project.live}
              />
            </div>

            <div className="modal-divider"></div>

            {/* Content Details Grid */}
            <div className="modal-body-content">
              {/* Left Column: Overview, Problem & Solution, Contribution */}
              <div className="modal-col-left">
                {/* Overview */}
                <div className="modal-section-block">
                  <h3 className="section-heading">
                    <FiBookOpen className="heading-icon" /> Overview
                  </h3>
                  <p className="section-text">{project.overview}</p>
                </div>

                {/* Problem & Solution */}
                <div className="modal-problem-solution-container">
                  <div className="modal-section-block problem-block">
                    <h3 className="section-heading text-red">
                      <FiAlertCircle className="heading-icon text-red" /> The Problem
                    </h3>
                    <p className="section-text">{project.problem}</p>
                  </div>

                  <div className="modal-section-block solution-block">
                    <h3 className="section-heading text-green">
                      <FiCheckCircle className="heading-icon text-green" /> The Solution
                    </h3>
                    <p className="section-text">{project.solution}</p>
                  </div>
                </div>

                {/* Contribution */}
                <div className="modal-section-block contribution-block">
                  <h3 className="section-heading">
                    <FiUser className="heading-icon" /> My Contribution
                  </h3>
                  <p className="section-text">{project.myRole}</p>
                </div>
              </div>

              {/* Right Column: Tech, Features, Challenges, Learnings */}
              <div className="modal-col-right">
                {/* Tech Stack */}
                <div className="modal-section-block tech-block">
                  <h3 className="section-heading">Technologies Used</h3>
                  <div className="modal-tech-stack">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="modal-tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div className="modal-section-block features-block">
                  <h3 className="section-heading">Key Features</h3>
                  <ul className="modal-features-list">
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <span className="bullet-point">✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Challenges & Learnings */}
                <div className="modal-section-block challenges-block">
                  <h3 className="section-heading">
                    <FiBriefcase className="heading-icon" /> Challenges & Learnings
                  </h3>
                  <div className="challenges-learnings-lists">
                    <div className="list-subset">
                      <h4 className="subset-title">Challenges</h4>
                      <ul>
                        {project.challenges.map((challenge, idx) => (
                          <li key={idx}>{challenge}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="list-subset">
                      <h4 className="subset-title">Learnings</h4>
                      <ul>
                        {project.learnings.map((learning, idx) => (
                          <li key={idx}>{learning}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-divider"></div>

            {/* Bottom Actions & Close Button */}
            <div className="modal-footer-section">
              <div className="modal-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="modal-btn github-btn"
                  >
                    <FiGithub /> GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="modal-btn live-btn"
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                )}
              </div>
              
              <button className="modal-btn close-btn" onClick={onClose}>
                Close Details
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
