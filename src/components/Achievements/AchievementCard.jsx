import { motion } from "framer-motion";
import "./AchievementCard.css";

const AchievementCard = ({ achievement, index }) => {

  const Icon = achievement.icon;

  return (

    <motion.article
      className={`achievement-card ${achievement.size}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: .6,
        delay: index * .06,
      }}
      whileHover={{
        y: -8,
      }}
    >

      <div className="achievement-top">

        <div
          className="achievement-icon"
          style={{
            background: `${achievement.accent}15`,
            color: achievement.accent,
          }}
        >
          <Icon size={28} />
        </div>

        <span
          className="achievement-badge"
          style={{
            background: `${achievement.accent}18`,
            color: achievement.accent,
          }}
        >
          {achievement.badge}
        </span>

      </div>

      <span className="achievement-type">
        {achievement.type}
      </span>

      <h3>
        {achievement.title}
      </h3>

      <h4>
        {achievement.subtitle}
      </h4>

      <p>
        {achievement.description}
      </p>

    </motion.article>

  );

};

export default AchievementCard;