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
      title: "Core Specialization",
      desc: "Cyber-Physical Systems & Rotating Machinery Digital Twins."
    },
    {
      num: "02",
      title: "Diagnostic Methodology",
      desc: "Physics-Guided DSP, Envelope Demodulation & FFT Analysis for vibration fault diagnostics."
    },
    {
      num: "03",
      title: "Research Frontier",
      desc: "Sim-to-Real Data Fusion combining Hertzian Contact Dynamics with experimental DAQ."
    },
    {
      num: "04",
      title: "Experimental Testbeds",
      desc: "ESP32 IoT Streams, CWRU & IMS Run-to-Failure Benchmarks."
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
        <div className="wg-row">
          <div className="section-heading-col">
            <h3>Engineering Focus</h3>
          </div>

          <div className="section-content-col">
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
        </div>
      </div>
    </motion.section>
  );
}

export default Engineering;