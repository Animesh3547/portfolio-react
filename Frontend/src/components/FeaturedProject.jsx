import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

function FeaturedProjects() {
  return (
    <motion.section
      className="featured"
      // variants={fadeInUp}
      // initial="hidden"
      // whileInView="show"
      // viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container">

        <h3>Featured Engineering Projects</h3>

        {/* MACHINE CONDITION MONITORING SYSTEM */}

<div className="featured-card">

  <h4>Machine Condition Monitoring System</h4>

  <p className="featured-desc">
    Physics-guided machine condition monitoring system using vibration analysis, anomaly detection, bearing diagnostics, and health tracking.
  </p>

    <div className="image-wrapper">


<img
    src="/images/architecture.png"
  alt="Condition Monitoring Architecture"
  className="featured-img architecture-img"
/>

  </div>

  <div className="featured-block">
    <h5>Key Features</h5>

<p>
  • FFT Analysis<br/>
  • Envelope Analysis<br/>
  • Bearing Fault Diagnostics (BPFO, BPFI, BSF, FTF)<br/>
  • Isolation Forest Anomaly Detection<br/>
  • Temporal Persistence Verification<br/>
  • Health Score & Trend Monitoring<br/>
  • Streamlit Dashboard
</p>


  </div>

  <div className="featured-block">
    <h5>Technology Stack</h5>

<p>
  Python • NumPy • SciPy • Scikit-Learn • Streamlit
</p>


  </div>

  <div className="featured-block">
    <h5>Repository</h5>


<a
  href="https://github.com/Animesh3547/Tier3_PdM_System"
  target="_blank"
  rel="noreferrer"
>
  View GitHub Repository
</a>


  </div>



<h5>Dashboard Outputs</h5>

<div className="dashboard-grid">

  <div className="dashboard-item">
    <img
      src="/images/dashboard_overview.png"
      alt="Dashboard Overview"
      className="featured-img"
    />
    <p>Overview Dashboard</p>
  </div>

  <div className="dashboard-item">
    <img
      src="/images/fft_analysis.png"
      alt="FFT Analysis"
      className="featured-img"
    />
    <p>FFT Analysis</p>
  </div>

  <div className="dashboard-item">
    <img
      src="/images/envelope_analysis.png"
      alt="Envelope Analysis"
      className="featured-img"
    />
    <p>Envelope Spectrum Analysis</p>
  </div>

  <div className="dashboard-item">
    <img
      src="/images/trend_monitoring.png"
      alt="Trend Monitoring"
      className="featured-img"
    />
    <p>Trend Monitoring</p>
  </div>

</div>

</div>


        {/* DIGITAL TWIN PROJECT */}
        <div className="featured-card">

<h4>Industrial Asset Monitoring Platform</h4>

<p className="featured-desc">
ESP32-based monitoring platform integrating sensor acquisition,
backend processing, data logging, and dashboard visualization.
</p>

<div className="featured-block">
  <h5>Key Features</h5>

  <p>
    • Real-Time Sensor Monitoring<br/>
    • ESP32 Data Acquisition<br/>
    • Dashboard Visualization<br/>
    • Data Logging<br/>
    • Automated Control Logic<br/>
    • Backend API Integration
  </p>
</div>

<div className="featured-block">
  <h5>Technology Stack</h5>

  <p>
    ESP32 • React • Node.js • Express • MongoDB
  </p>
</div>

<div className="featured-block">
  <h5>Project Link</h5>

  <a
    href="https://drp-project-topaz.vercel.app/"
    target="_blank"
    rel="noreferrer"
  >
    View Live Dashboard
  </a>
</div>

<h5>Dashboard Output</h5>

<div className="industrial-dashboard-container">

  <img
    src="/images/industrial_asset_dashboard_1.png"
    alt="Industrial Monitoring Dashboard"
    className="industrial-dashboard-img"
  />

  <p className="dashboard-caption">
    Real-Time Monitoring Dashboard
  </p>

</div>


        </div>

      

      </div>
    </motion.section>
  );
}

export default FeaturedProjects;