import { motion } from "framer-motion";


const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

function Engineering() {
const focusAreas = [
{
title: "Machine Condition Monitoring",
desc: "Monitoring rotating machinery using vibration analysis, fault diagnostics, and health assessment techniques."
},
{
title: "Industrial Monitoring Systems",
desc: "Developing sensor-driven systems for real-time monitoring, visualization, and operational awareness."
},
{
title: "Signal Processing",
desc: "Applying FFT, envelope analysis, feature extraction, and diagnostic methods to engineering signals."
},
{
title: "Physics-Guided Machine Learning",
desc: "Combining engineering knowledge with data-driven methods for interpretable monitoring and decision support."
},
{
title: "Cyber-Physical Systems",
desc: "Integrating physical assets, sensors, software, and analytics into intelligent engineering systems."
}
];


  return (
    <motion.section className="engineering"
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
              <h4>{area.title}</h4>
              <p>{area.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}

export default Engineering;