import { motion } from "framer-motion";
import CountUpImport from "react-countup";
import {
  FiDownload,
  FiArrowRight,
} from "react-icons/fi";
import { Rocket, Code2, Target, Palette } from "lucide-react";

const CountUp = typeof CountUpImport === 'function' ? CountUpImport : CountUpImport.default;

import "./About.css";

const highlights = [
  {
    icon: Rocket,
    title: "Founder & CEO",
    subtitle: "Zyra Academy",
    description: "Building technology and empowering students.",
  },
  {
    icon: Code2,
    title: "Software Engineer",
    subtitle: "Full Stack • MERN • AI",
    description: "Building scalable web applications.",
  },
  {
    icon: Target,
    title: "Leadership",
    items: [
      "IEEE Design Lead",
      "IEEE-HKN Member",
      "Magic Member"
    ],
  },
  {
    icon: Palette,
    title: "Creative",
    items: [
      "UI/UX Design",
      "Video Editing",
      "Branding"
    ],
  },
];

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">

        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
        >

          <span className="section-tag">
            ABOUT ME
          </span>

          <h2>
            Turning Ideas Into
            <span> Digital Products.</span>
          </h2>

          <p className="about-description">
            I'm <strong>Deepak V</strong>, a Computer Science Engineering student
            and <strong>Full Stack Developer</strong> passionate about building
            scalable web applications and digital products. Alongside development,
            I founded <strong>Zyra Academy</strong>, work as a
            <strong> Freelance Web Developer</strong>, and contribute as
            <strong> Design Lead of the IEEE Computer Society</strong>,
            <strong> IEEE-HKN Member</strong>, and
            <strong> Magic Member of the SEC Computer Society</strong>.
          </p>

          <p className="about-description">
            I combine software engineering, UI/UX design, and creative
            problem-solving to deliver user-focused solutions. Currently,
            I'm strengthening my expertise in
            <strong> Full Stack Development</strong>,
            <strong> Data Structures & Algorithms</strong>,
            <strong> Artificial Intelligence</strong>,
            and <strong>modern software engineering</strong>
            while building products with real-world impact.
          </p>

        </motion.div>

        <div className="about-grid">

          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="about-card"
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
              >
                <div className="card-icon">
                  <Icon size={28} />
                </div>

                <h3>{item.title}</h3>

                {item.subtitle && <h4 className="card-subtitle">{item.subtitle}</h4>}

                {item.description && <p className="card-description">{item.description}</p>}

                {item.items && (
                  <ul className="card-list">
                    {item.items.map((subItem) => (
                      <li key={subItem}>{subItem}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}

        </div>

        <div className="about-stats">

          <div className="stat-box">
            <h3>
              <CountUp end={15} />+
            </h3>
            <span>Projects</span>
          </div>

          <div className="stat-box">
            <h3>
              <CountUp end={4} />+
            </h3>
            <span>Hackathons</span>
          </div>

          <div className="stat-box">
            <h3>8.91</h3>
            <span>CGPA</span>
          </div>

          <div className="stat-box">
            <h3>2025</h3>
            <span>Zyra Academy</span>
          </div>

        </div>

        <div className="about-actions">

          <a
            href="/resume.pdf"
            className="about-btn"
            download
          >
            <FiDownload />

            Download Resume
          </a>

          <a
            href="#projects"
            className="about-outline-btn"
          >
            View Projects

            <FiArrowRight />
          </a>

        </div>

      </div>
    </section>
  );
};

export default About;