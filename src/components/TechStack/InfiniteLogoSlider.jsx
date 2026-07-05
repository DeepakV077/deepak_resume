import { motion } from "framer-motion";
import MarqueeImport from "react-fast-marquee";

const Marquee = MarqueeImport.default || MarqueeImport;

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaPython,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiPostgresql,
  SiFirebase,
  SiFigma,
  SiVercel,
  SiFramer,
  SiExpress,
  SiSupabase,
  SiCplusplus,
} from "react-icons/si";

import "./InfiniteLogoSlider.css";

const technologies = [
  {
    name: "React",
    icon: <FaReact />,
    color: "#61DAFB",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript />,
    color: "#F7DF1E",
  },
  {
    name: "HTML5",
    icon: <FaHtml5 />,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt />,
    color: "#1572B6",
  },
  {
    name: "Tailwind",
    icon: <SiTailwindcss />,
    color: "#06B6D4",
  },
  {
    name: "Python",
    icon: <FaPython />,
    color: "#3776AB",
  },
  {
    name: "Java",
    icon: <FaJava />,
    color: "#EA2D2E",
  },
  {
    name: "C++",
    icon: <SiCplusplus />,
    color: "#00599C",
  },
  {
    name: "PostgreSQL",
    icon: <SiPostgresql />,
    color: "#336791",
  },
  {
    name: "Firebase",
    icon: <SiFirebase />,
    color: "#FFCA28",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs />,
    color: "#339933",
  },
  {
    name: "Express",
    icon: <SiExpress />,
    color: "#111827",
  },
  {
    name: "Supabase",
    icon: <SiSupabase />,
    color: "#3ECF8E",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    color: "#F05032",
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    color: "#111827",
  },
  {
    name: "Figma",
    icon: <SiFigma />,
    color: "#A259FF",
  },
  {
    name: "Vercel",
    icon: <SiVercel />,
    color: "#000000",
  },
  {
    name: "Framer Motion",
    icon: <SiFramer />,
    color: "#0055FF",
  },

];

const InfiniteLogoSlider = () => {
  return (
    <section className="tech-section">

      <motion.div
        className="container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="tech-title">
          Technologies I Work With
        </p>

        <Marquee
          speed={45}
          gradient={true}
          gradientColor={[248, 250, 252]}
          pauseOnHover={true}
        >
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="tech-card"
            >
              <span
                className="tech-icon"
                style={{ color: tech.color }}
              >
                {tech.icon}
              </span>

              <span className="tech-name">
                {tech.name}
              </span>
            </div>
          ))}
        </Marquee>
      </motion.div>

    </section>
  );
};

export default InfiniteLogoSlider;