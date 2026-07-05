import { motion } from "framer-motion";

import skills from "../../data/skillsData";
import SkillCategory from "./SkillCategory";

import "./Skills.css";

const Skills = () => {
  return (
    <section
      id="skills"
      className="skills-section"
    >
      <div className="container">

        {/* Section Header */}

        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">
            TECHNICAL EXPERTISE
          </span>

          <h2>
            Technologies &
            <span> Core Skills</span>
          </h2>

          <p>
            My expertise spans full-stack development,
            software engineering, UI/UX design, and
            modern development tools. I continuously
            learn and adapt to build scalable,
            high-quality digital products.
          </p>
        </motion.div>

        {/* Skills Grid */}

        <div className="skills-grid">

          {skills.map((category, index) => (

            <SkillCategory
              key={category.title}
              category={category}
              index={index}
            />

          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;