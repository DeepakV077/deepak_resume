import { motion } from "framer-motion";

import projects from "../../data/projectsData";
import ProjectCard from "./ProjectCard";

import "./Projects.css";

const Projects = () => {

  const featuredProject = projects.find(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (

    <section
      id="projects"
      className="projects-section"
    >

      <div className="container">

        {/* Heading */}

        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
        >

          <span className="section-tag">
            FEATURED WORK
          </span>

          <h2>
            Building Products That
            <span> Create Impact.</span>
          </h2>

          <p>
            A curated collection of software products,
            AI-powered applications, business platforms,
            and real-world solutions built with modern
            technologies focusing on scalability,
            performance, and exceptional user experience.
          </p>

        </motion.div>

        {/* Featured Project */}

        {featuredProject && (

          <motion.div
            className="featured-project"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
          >

            <ProjectCard
              project={featuredProject}
            />

          </motion.div>

        )}

        {/* Divider */}

        <div className="project-divider">

          <span>
            More Projects
          </span>

        </div>

        {/* Remaining Projects */}

        <div className="projects-grid">

          {otherProjects.map((project) => (

            <ProjectCard
              key={project.id}
              project={project}
            />

          ))}

        </div>

      </div>

    </section>

  );

};

export default Projects;