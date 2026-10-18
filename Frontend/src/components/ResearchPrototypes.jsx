import { motion } from "framer-motion";
import { FiFileText, FiClock } from "react-icons/fi";

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

function ResearchPrototypes() {
  return (
    <motion.section
      id="research"
      className="featured"
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="container">
        <h3>Research Prototype</h3>

        <div className="featured-card research-card">
          <div className="card-top-meta">
            <span className="card-badge research-badge">
              <FiFileText style={{ marginRight: "4px" }} /> COMPUTATIONAL SURROGATE STUDY
            </span>
            <span className="research-status-tag">
              <FiClock style={{ marginRight: "4px" }} /> Simulation Phase
            </span>
          </div>

          <h4>Adaptive SMA-Based Propeller Pitch Control System</h4>

          <p className="featured-desc">
            Research prototype investigating shape-memory-alloy (SMA) actuation
            for adaptive propeller pitch control. The project combines
            physics-based modeling, synthetic dataset generation, and machine
            learning to study how pitch adjustment can improve propulsion
            efficiency under varying altitude and air-density conditions.
          </p>

          <div className="research-grid">
            <div className="research-block">
              <h5>Research Objective</h5>
              <p>
                Explore lightweight SMA-based alternatives to conventional pitch
                control mechanisms and evaluate their potential for maintaining
                thrust and efficiency across changing operating environments.
              </p>
            </div>

            <div className="research-block">
              <h5>Current Work</h5>
              <p>
                Developing mathematical models from engineering literature,
                generating synthetic datasets through simulation, and training
                machine-learning models to study relationships between pitch
                angle, altitude, air density, temperature, thrust, and efficiency.
              </p>
            </div>
          </div>

          <div className="featured-block">
            <h5>Research Areas</h5>
            <p>
              • SMA Actuation Modeling<br/>
              • Propeller Pitch Optimization<br/>
              • Synthetic Dataset Generation<br/>
              • Machine Learning Assisted Prediction<br/>
              • Altitude & Air-Density Effects on Performance
            </p>
          </div>

          <div className="featured-block">
            <h5>Research Status</h5>
            <p>
              Literature review, mathematical modeling, simulation, and
              machine-learning experimentation are currently in progress.
              Physical implementation and experimental validation have not yet
              been completed.
            </p>
          </div>
        </div>

      </div>
    </motion.section>
  );
}

export default ResearchPrototypes;