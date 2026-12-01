import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDown, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      className="about-entity"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="profile-avatar-frame">
        {!imgError ? (
          <img
            src="/images/profile-photo.jpg"
            alt="Animesh"
            className="about-image round"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="profile-monogram" title="Animesh">
            A
          </div>
        )}
      </div>

      <header className="entity-header">
        <h1 className="hero-title">Hi, I'm Animesh</h1>
        <p className="entity-affiliation">IIITDM Kurnool · Mechanical Engineering</p>
        <p className="hero-tagline">
          Mechanical Engineer | Intelligent Monitoring Systems &amp; Cyber-Physical Engineering
        </p>
      </header>

      <div className="about-links">
        <a
          href="https://github.com/Animesh3547"
          target="_blank"
          rel="noreferrer"
          className="about-link"
        >
          <FaGithub />
          <span className="about-link-text">GitHub</span>
        </a>
        <a
          href="https://linkedin.com/in/animesh-singh-ab1353366"
          target="_blank"
          rel="noreferrer"
          className="about-link"
        >
          <FaLinkedin />
          <span className="about-link-text">LinkedIn</span>
        </a>
        <a href="#contact" className="about-link">
          <FiMail />
          <span className="about-link-text">Contact</span>
        </a>
        <a href="#featured" className="about-link about-link-accent">
          <FiArrowDown />
          <span className="about-link-text">View Systems</span>
        </a>
      </div>
    </motion.div>
  );
}

export default Hero;