import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

function Engineering() {
  const focusAreas = [
    {
      num: "01",
      title: "Machine Condition Monitoring",
      desc: "Monitoring rotating machinery using vibration analysis, fault diagnostics, and health assessment techniques."
    },
    {
      num: "02",
      title: "Industrial Monitoring Systems",
      desc: "Developing sensor-driven systems for real-time monitoring, visualization, and operational awareness."
    },
    {
      num: "03",
      title: "Signal Processing",
      desc: "Applying FFT, envelope analysis, feature extraction, and diagnostic methods to engineering signals."
    },
    {
      num: "04",
      title: "Physics-Guided Machine Learning",
      desc: "Combining engineering knowledge with data-driven methods for interpretable monitoring and decision support."
    },
    {
      num: "05",
      title: "Cyber-Physical Systems",
      desc: "Integrating physical assets, sensors, software, and analytics into intelligent engineering systems."
    }
  ];

  return (
    <motion.section
      id="engineering"
      className="engineering"
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container">
        <h3>Engineering Focus</h3>

        <p className="engineering-desc">
          I am building towards a strong foundation in mechanical engineering 
          combined with machine learning, focusing on simulation, aerodynamics, 
          and intelligent engineering systems.
        </p>

        <div className="focus-grid">
          {focusAreas.map((area) => (
            <div className="focus-card" key={area.title}>
              <div className="focus-card-header">
                <span className="focus-num">{area.num}</span>
                <h4>{area.title}</h4>
              </div>
              <p>{area.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default Engineering;