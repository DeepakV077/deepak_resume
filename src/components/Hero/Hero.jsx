import { motion } from "framer-motion";
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { Briefcase, Trophy, Rocket, Code2, ArrowDown } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

import "./Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">

      {/* Background */}
      <div className="hero-grid"></div>
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="container hero-container">

        {/* LEFT */}

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <span className="hero-badge">
            <Briefcase size={16} className="badge-icon" /> Available for Freelance
          </span>

          <h1>
            Hi, I'm <span>Deepak V</span>
          </h1>

          <div className="typing-wrapper">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                1800,
                "Founder @ Zyra Academy",
                1800,
                "UI/UX Designer",
                1800,
                "Problem Solver",
                1800,
              ]}
              speed={45}
              repeat={Infinity}
            />
          </div>

          <p>
            I build modern web applications, AI-powered products,
            and scalable digital experiences with clean architecture,
            beautiful UI, and real-world impact.
          </p>

          <div className="hero-buttons">

            <a
              href="/resume.pdf"
              className="primary-btn"
              download
            >
              <FiDownload />

              Resume
            </a>

            <a
              href="#projects"
              className="secondary-btn"
            >
              Projects

              <FiArrowRight />
            </a>

          </div>

          <div className="hero-socials">

            <a
              href="https://github.com/DeepakV077"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub />
            </a>

            <a
              href="https://linkedin.com/in/deepakv30082006"
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin />
            </a>

            <a
              href="mailto:deepakv30082006@gmail.com"
            >
              <FiMail />
            </a>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="hero-image-section"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >

          <div className="hero-image-wrapper">

            <div className="hero-ring"></div>

            <img
              src="/profile.png"
              alt="Deepak V"
              className="hero-image"
            />

            <motion.div
              className="floating-card card-1"
              initial={{ opacity: 0, scale: 0.9, y: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ y: -8 }}
            >
              <Trophy size={20} className="card-icon-lucide" />
              <h4>Hackathons</h4>
              <p>Winner & Finalist</p>
            </motion.div>

            <motion.div
              className="floating-card card-2"
              initial={{ opacity: 0, scale: 0.9, y: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ y: -8 }}
            >
              <Rocket size={20} className="card-icon-lucide" />
              <h4>Founder</h4>
              <p>Zyra Academy</p>
            </motion.div>

            <motion.div
              className="floating-card card-3"
              initial={{ opacity: 0, scale: 0.9, y: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              whileHover={{ y: -8 }}
            >
              <Code2 size={20} className="card-icon-lucide" />
              <h4>Freelancer</h4>
              <p>Web Developer</p>
            </motion.div>

          </div>

        </motion.div>

      </div>

      {/* Scroll */}

      <motion.a
        href="#about"
        className="scroll-indicator"
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        aria-label="Scroll down to about section"
      >
        <ArrowDown size={20} />
      </motion.a>

    </section>
  );
};

export default Hero;