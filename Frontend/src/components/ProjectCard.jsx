import { motion } from "framer-motion";

function ProjectCard({ title, description, link }) {
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
    >
      <h4>{title}</h4>
      <p>{description}</p>

      <a href={link} target="_blank" rel="noreferrer" className="btn-outline-primary">
        View Project →
      </a>
    </motion.div>
  );
}

export default ProjectCard;