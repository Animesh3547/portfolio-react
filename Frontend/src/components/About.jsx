import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

function About() {
  const profiles = [
    {
      name: "GitHub",
      link: "https://github.com/Animesh3547",
      icon: <FaGithub />
    },
    {
      name: "LinkedIn",
      link: "https://linkedin.com/in/animesh-singh-ab1353366",
      icon: <FaLinkedin />
    },
    {
      name: "Instagram",
      link: "https://instagram.com/animesh._.1",
      icon: <FaInstagram />
    }
  ];

  return (
    <motion.section
      id="about"
      className="about"
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container">
        <h3>About Me</h3>

        <div className="about-desc">
          <p>
            I am a Mechanical Engineering student interested in building intelligent engineering systems that combine physical understanding with data-driven decision making.
          </p>

          <p>
            My current work focuses on machine condition monitoring, industrial monitoring systems, signal processing, and physics-guided machine learning. Through projects involving vibration analysis, predictive maintenance, sensor integration, and engineering software, I aim to bridge mechanical systems with computational intelligence and cyber-physical systems.
          </p>
        </div>

        <h4>Core Focus</h4>
        <ul className="focus-list">
          <li>Machine Condition Monitoring</li>
          <li>Industrial Monitoring Systems</li>
          <li>Signal Processing & Diagnostics</li>
          <li>Physics-Guided Machine Learning</li>
          <li>Cyber-Physical Systems</li>
        </ul>

        <div className="profiles">
          <h4>Find me on</h4>

          <ul className="profile-links">
            {profiles.map((profile) => (
              <li key={profile.name}>
                <a href={profile.link} target="_blank" rel="noreferrer">
                  {profile.icon}
                  <span>{profile.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
}

export default About;