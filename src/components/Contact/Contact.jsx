import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiArrowRight,
  FiCheckCircle,
  FiBriefcase,
  FiDownload
} from "react-icons/fi";

import "./Contact.css";

const Contact = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className="contact-section">
      {/* Background Glow Blobs */}
      <div className="contact-glow contact-glow-1"></div>
      <div className="contact-glow contact-glow-2"></div>

      <div className="container">
        {/* Section Header */}
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">GET IN TOUCH</span>
          <h2>
            Let's Build Something
            <span> Great Together.</span>
          </h2>
          <p>
            Whether you're looking for a developer, collaborator, or someone to
            bring your ideas to life, I'd love to connect.
          </p>
        </motion.div>

        {/* Content Layout Grid */}
        <div className="contact-grid">
          {/* Left Column: Collaboration info */}
          <motion.div
            className="contact-col-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3>Ready to collaborate?</h3>
            <p className="collaboration-intro">
              I am open to opportunities where I can apply my full-stack engineering,
              UI/UX design, and creative problem-solving skills to build impactful products.
            </p>

            <div className="open-for-box">
              <h4>Open For</h4>
              <ul className="open-for-list">
                <li>
                  <FiCheckCircle className="check-icon" />
                  <span>Full-Time Roles</span>
                </li>
                <li>
                  <FiCheckCircle className="check-icon" />
                  <span>Internship</span>
                </li>
                <li>
                  <FiCheckCircle className="check-icon" />
                  <span>Freelance</span>
                </li>
                <li>
                  <FiCheckCircle className="check-icon" />
                  <span>Startup Collaboration</span>
                </li>
              </ul>
            </div>

            {/* Bottom Actions Row */}
            <div className="contact-actions-row">
              <a
                href="mailto:deepakv30082006@gmail.com"
                className="contact-btn blue-btn"
              >
                Let's Connect
                <FiArrowRight className="arrow-icon" />
              </a>

              <a
                href="#contact"
                className="contact-btn black-btn"
                onClick={() => {
                  window.location.href = "mailto:deepakv30082006@gmail.com?subject=Hiring Inquiry";
                }}
              >
                Hire Me
                <FiBriefcase className="icon-lift" />
              </a>

              <a
                href="/resume.pdf"
                className="contact-btn outline-btn"
                download
              >
                <FiDownload />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right Column: Glass Card with info */}
          <motion.div
            className="contact-col-right"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card">
              <div className="glass-card-header">
                <span className="dot dot-1"></span>
                <span className="dot dot-2"></span>
                <span className="dot dot-3"></span>
                <span className="card-label">CONTACT DETAILS</span>
              </div>

              <div className="glass-card-body">
                <div className="info-item">
                  <div className="info-icon">
                    <FiMail />
                  </div>
                  <div className="info-details">
                    <span>Email</span>
                    <a href="mailto:deepakv30082006@gmail.com">
                      deepakv30082006@gmail.com
                    </a>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiPhone />
                  </div>
                  <div className="info-details">
                    <span>Phone</span>
                    <a href="tel:+919176711456">+91 91767 11456</a>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiMapPin />
                  </div>
                  <div className="info-details">
                    <span>Location</span>
                    <p>Chennai, India</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiGithub />
                  </div>
                  <div className="info-details">
                    <span>GitHub</span>
                    <a
                      href="https://github.com/DeepakV077"
                      target="_blank"
                      rel="noreferrer"
                    >
                      DeepakV077
                    </a>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiLinkedin />
                  </div>
                  <div className="info-details">
                    <span>LinkedIn</span>
                    <a
                      href="https://linkedin.com/in/deepakv30082006"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Deepak V
                    </a>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiInstagram />
                  </div>
                  <div className="info-details">
                    <span>Instagram</span>
                    <a
                      href="https://instagram.com/hy.deepx"
                      target="_blank"
                      rel="noreferrer"
                    >
                      @hy.deepx
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-card-footer">
                <div className="socials-circle-row">
                  <a
                    href="https://github.com/DeepakV077"
                    target="_blank"
                    rel="noreferrer"
                    className="social-circle"
                    aria-label="GitHub Profile"
                  >
                    <FiGithub />
                  </a>
                  <a
                    href="https://linkedin.com/in/deepakv30082006"
                    target="_blank"
                    rel="noreferrer"
                    className="social-circle"
                    aria-label="LinkedIn Profile"
                  >
                    <FiLinkedin />
                  </a>
                  <a
                    href="https://instagram.com/hy.deepx"
                    target="_blank"
                    rel="noreferrer"
                    className="social-circle"
                    aria-label="Instagram Profile"
                  >
                    <FiInstagram />
                  </a>
                  <a
                    href="mailto:deepakv30082006@gmail.com"
                    className="social-circle"
                    aria-label="Send Email"
                  >
                    <FiMail />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
