import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const fadeInUp = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 }
  }
};

function About() {
  const interests = [
    "Machine Condition Monitoring",
    "Industrial Monitoring Systems",
    "Signal Processing & Diagnostics",
    "Physics-Guided Machine Learning",
    "Cyber-Physical Systems"
  ];

  const education = [
    {
      course: "B.Tech in Mechanical Engineering (2nd Year)",
      institution: "IIITDM Kurnool"
    }
  ];

  return (
    <motion.div
      className="about-contents"
      variants={fadeInUp}
      initial="hidden"
      animate="show"
    >
      <div className="about-prose">
        <h3>About Me</h3>

        <p className="about-lead">
          Building machine condition monitoring, industrial monitoring, and physics-guided intelligent systems.
        </p>

        <p>
          I am a Mechanical Engineering student interested in building intelligent engineering systems that combine physical understanding with data-driven decision making.
        </p>

        <p>
          My current work focuses on machine condition monitoring, industrial monitoring systems, signal processing, and physics-guided machine learning. Through projects involving vibration analysis, predictive maintenance, sensor integration, and engineering software, I aim to bridge mechanical systems with computational intelligence and cyber-physical systems.
        </p>
      </div>

      {/* Side-by-side Interests & Education (inspired by thomasgultzow.com) */}
      <div className="about-interests-edu">
        <div className="about-interests-col">
          <div className="section-subheading">Interests</div>
          <ul className="ul-interests">
            {interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="about-edu-col">
          <div className="section-subheading">Education</div>
          <ul className="ul-edu">
            {education.map((edu) => (
              <li key={edu.course}>
                <FaGraduationCap className="edu-icon" aria-hidden="true" />
                <div className="description">
                  <p className="course">{edu.course}</p>
                  <p className="institution">{edu.institution}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default About;