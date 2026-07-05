import { motion } from "framer-motion";
import "./SkillCategory.css";

const SkillCategory = ({ category, index }) => {
  const Icon = category.icon;
  return (
    <motion.article
      className="skill-category"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -8,
      }}
    >
      <div className="skill-header">

        <div className="skill-icon">
          <Icon size={28} />
        </div>

        <h3>{category.title}</h3>

      </div>

      <div className="skill-tags">

        {category.items.map((skill) => (
          <motion.span
            key={skill}
            className="skill-tag"
            whileHover={{
              scale: 1.08,
            }}
            transition={{
              duration: 0.2,
            }}
          >
            {skill}
          </motion.span>
        ))}

      </div>
    </motion.article>
  );
};

export default SkillCategory;