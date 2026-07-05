import { motion } from "framer-motion";
import { Rocket, Code2, Palette, Globe, Users } from "lucide-react";
import "./Experience.css";

const experienceData = [
  {
    id: 1,
    period: "2025 — Present",
    role: "Founder & CEO",
    company: "Zyra Academy (MSME Registered)",
    description:
      "Building an education-focused startup delivering technology education, web development, UI/UX design, and digital solutions.",
    tags: ["Product Strategy", "Team Leadership", "Web Development", "Branding"],
    icon: Rocket,
  },
  {
    id: 2,
    period: "2025 — Present",
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    description:
      "Developing responsive business websites, full-stack applications, and digital products for startups and local businesses.",
    tags: ["React", "MERN Stack", "UI/UX", "Client Management"],
    icon: Code2,
  },
  {
    id: 3,
    period: "2025 — Present",
    role: "Design Lead",
    company: "IEEE Computer Society (Sri Sairam Engineering College)",
    description:
      "Leading branding, event identity, posters, social media creatives, and visual strategy for technical events.",
    tags: ["Branding", "Leadership", "Event Design"],
    icon: Palette,
  },
  {
    id: 4,
    period: "2025",
    role: "Organizer",
    company: "Code for Cause (Humanitarian Hack Sprint)",
    description:
      "Designed and coordinated a coding competition focused on disaster response, healthcare, and social impact.",
    tags: ["Event Management", "Problem Design", "Leadership"],
    icon: Globe,
  },
  {
    id: 5,
    period: "2025",
    role: "Volunteer & Design Lead",
    company: "Genesis 2.0",
    description:
      "Created visual branding, promotional materials, and event assets while supporting overall event coordination.",
    tags: ["Event Design", "Branding", "Collaboration"],
    icon: Users,
  },
  {
    id: 6,
    period: "2025",
    role: "Volunteer",
    company: "BigBang 2025",
    description:
      "Supported technical operations, student engagement, and innovation outreach.",
    tags: ["Outreach", "Operations", "Technical Support"],
    icon: Users,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      {/* Background Blobs */}
      <div className="experience-glow experience-glow-1"></div>
      <div className="experience-glow experience-glow-2"></div>

      <div className="container">
        {/* Section Header */}
        <motion.div
          className="experience-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">JOURNEY</span>
          <h2>
            Leadership &
            <span> Experience</span>
          </h2>
          <p>
            My journey of building products, leading teams, and creating impact.
          </p>
        </motion.div>

        {/* Timeline Layout */}
        <div className="experience-timeline">
          {/* Vertical Connector Line */}
          <div className="timeline-line"></div>

          {experienceData.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                className="timeline-item"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Timeline Dot Node */}
                <div className="timeline-dot-wrapper">
                  <div className="timeline-dot">
                    <Icon size={18} />
                  </div>
                </div>

                {/* Card Block */}
                <motion.div
                  className="experience-card"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="card-header-row">
                    <span className="experience-period">{item.period}</span>
                    <h3 className="experience-role">{item.role}</h3>
                    <h4 className="experience-company">{item.company}</h4>
                  </div>

                  <p className="experience-desc">{item.description}</p>

                  {/* Skills/Tags */}
                  <div className="experience-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="experience-tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
