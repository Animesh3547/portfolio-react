import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="hero-grid">

          {/* Left Column: Primary Research Identity */}
          <div className="hero-main">
            <div className="hero-status-pill">
              <span className="pulse-dot"></span>
              <span>IIITDM Kurnool · Mechanical Engineering</span>
            </div>

            <div className="hero-header-row">
              <div className="profile-avatar-frame">
                {!imgError ? (
                  <img
                    src="https://github.com/Animesh3547.png"
                    alt="Animesh"
                    className="profile-pic"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="profile-monogram" title="Animesh">
                    A
                  </div>
                )}
              </div>

              <div>
                <h2 className="hero-title">Hi, I'm Animesh</h2>
                <p className="hero-tagline">
                  Mechanical Engineer | Intelligent Monitoring Systems & Cyber-Physical Engineering
                </p>
              </div>
            </div>

            <p className="hero-sub">
              Building machine condition monitoring, industrial monitoring, and physics-guided intelligent systems.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View Projects <FiArrowDown style={{ marginLeft: "4px" }} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <FiMail style={{ marginRight: "4px" }} /> Contact
              </a>
              <a
                href="https://github.com/Animesh3547"
                target="_blank"
                rel="noreferrer"
                className="btn btn-icon"
                title="GitHub Profile"
              >
                <FiGithub />
              </a>
              <a
                href="https://linkedin.com/in/animesh-singh-ab1353366"
                target="_blank"
                rel="noreferrer"
                className="btn btn-icon"
                title="LinkedIn Profile"
              >
                <FiLinkedin />
              </a>
            </div>
          </div>

          {/* Right Column: Research Dossier Box for PIs and Professors */}
          <div className="hero-dossier">
            <div className="dossier-card">
              <div className="dossier-header">
                <span className="dossier-tag">RESEARCH OVERVIEW</span>
                <span className="dossier-status">Active</span>
              </div>

              <div className="dossier-body">
                <div className="dossier-item">
                  <span className="dossier-label">Core Specialization</span>
                  <p className="dossier-value">Cyber-Physical Systems & Rotating Machinery Digital Twins</p>
                </div>

                <div className="dossier-item">
                  <span className="dossier-label">Diagnostic Methodology</span>
                  <p className="dossier-value">Physics-Guided DSP, Envelope Demodulation & FFT Analysis</p>
                </div>

                <div className="dossier-item">
                  <span className="dossier-label">Research Frontier</span>
                  <p className="dossier-value">Sim-to-Real Data Fusion (Hertzian Contact Dynamics + DAQ)</p>
                </div>

                <div className="dossier-item">
                  <span className="dossier-label">Experimental Testbeds</span>
                  <p className="dossier-value">ESP32 IoT Streams, CWRU & IMS Run-to-Failure Benchmarks</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
}

export default Hero;