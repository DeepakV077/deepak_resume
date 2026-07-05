import { motion } from "framer-motion";

import achievements from "../../data/achievementData";
import AchievementCard from "./AchievementCard";

import "./Achievements.css";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="achievements-section"
    >
      <div className="container">

        {/* Header */}

        <motion.div
          className="achievements-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <span className="section-tag">
            HIGHLIGHTS
          </span>

          <h2>
            Recognition,
            <span> Leadership & Impact</span>
          </h2>

          <p>
            From founding a startup and leading technical communities
            to winning innovation competitions and contributing to
            impactful initiatives, these milestones represent my
            continuous journey of learning, leadership, and
            engineering excellence.
          </p>

        </motion.div>

        {/* Bento Grid */}

        <div className="achievements-grid">

          {achievements.map((achievement, index) => (

            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              index={index}
            />

          ))}

        </div>

      </div>
    </section>
  );
};

export default Achievements;