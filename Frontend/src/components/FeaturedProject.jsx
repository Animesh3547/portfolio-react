import { useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiMaximize2, FiX } from "react-icons/fi";

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

function FeaturedProjects() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (src, caption) => {
    setSelectedImage({ src, caption });
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <motion.section
      id="featured"
      className="featured"
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="container">
        <div className="wg-row">
          <div className="section-heading-col">
            <h3>Featured Engineering Projects</h3>
          </div>

          <div className="section-content-col">
            {/* MACHINE CONDITION MONITORING SYSTEM */}
            <div className="featured-card">
          <div className="card-top-meta">
            <span className="card-badge">TIER-3 DIAGNOSTIC SYSTEM</span>
            <a
              href="https://github.com/Animesh3547/Tier3_PdM_System"
              target="_blank"
              rel="noreferrer"
              className="card-meta-link"
            >
              GitHub Repository <FiExternalLink />
            </a>
          </div>

          <h4>Machine Condition Monitoring System</h4>

          <p className="featured-desc">
            Physics-guided machine condition monitoring system using vibration analysis, anomaly detection, bearing diagnostics, and health tracking.
          </p>

          <div
            className="image-wrapper clickable-figure"
            onClick={() => openLightbox("/images/architecture.png", "Machine Condition Monitoring Multi-Layer Architecture")}
            title="Click to expand architecture diagram"
          >
            <div className="figure-header">
              <span className="figure-label">Figure 1: System Architecture Pipeline</span>
              <span className="figure-zoom-hint"><FiMaximize2 /> Expand</span>
            </div>
            <img
              src="/images/architecture.png"
              alt="Condition Monitoring Architecture"
              className="featured-img architecture-img"
            />
          </div>

          <div className="featured-summary-grid">
            <div className="featured-block">
              <h5>Key Features</h5>
              <p>
                • FFT Analysis<br/>
                • Envelope Analysis<br/>
                • Bearing Fault Diagnostics (BPFO, BPFI, BSF, FTF)<br/>
                • Isolation Forest Anomaly Detection<br/>
                • Temporal Persistence Verification<br/>
                • Health Score &amp; Trend Monitoring<br/>
                • Streamlit Dashboard
              </p>
            </div>

            <div className="featured-summary-meta">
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
                  View GitHub Repository →
                </a>
              </div>
            </div>
          </div>

          <h5 style={{ marginTop: "28px" }}>Dashboard Outputs</h5>

          <div className="dashboard-grid">
            <div
              className="dashboard-item clickable-figure"
              onClick={() => openLightbox("/images/dashboard_overview.png", "Overview Dashboard")}
            >
              <div className="img-hover-overlay"><FiMaximize2 /></div>
              <img
                src="/images/dashboard_overview.png"
                alt="Dashboard Overview"
                className="featured-img"
              />
              <p>Overview Dashboard</p>
            </div>

            <div
              className="dashboard-item clickable-figure"
              onClick={() => openLightbox("/images/fft_analysis.png", "FFT Spectrum Analysis")}
            >
              <div className="img-hover-overlay"><FiMaximize2 /></div>
              <img
                src="/images/fft_analysis.png"
                alt="FFT Analysis"
                className="featured-img"
              />
              <p>FFT Analysis</p>
            </div>

            <div
              className="dashboard-item clickable-figure"
              onClick={() => openLightbox("/images/envelope_analysis.png", "Envelope Demodulation Spectrum Analysis")}
            >
              <div className="img-hover-overlay"><FiMaximize2 /></div>
              <img
                src="/images/envelope_analysis.png"
                alt="Envelope Analysis"
                className="featured-img"
              />
              <p>Envelope Spectrum Analysis</p>
            </div>

            <div
              className="dashboard-item clickable-figure"
              onClick={() => openLightbox("/images/trend_monitoring.png", "Degradation Trend Monitoring")}
            >
              <div className="img-hover-overlay"><FiMaximize2 /></div>
              <img
                src="/images/trend_monitoring.png"
                alt="Trend Monitoring"
                className="featured-img"
              />
              <p>Trend Monitoring</p>
            </div>
          </div>
        </div>

        {/* INDUSTRIAL ASSET MONITORING PLATFORM */}
        <div className="featured-card">
          <div className="card-top-meta">
            <span className="card-badge">EDGE-TO-CLOUD IOT PLATFORM</span>
            <a
              href="https://drp-project-topaz.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="card-meta-link"
            >
              Live Platform <FiExternalLink />
            </a>
          </div>

          <h4>Industrial Asset Monitoring Platform</h4>

          <p className="featured-desc">
            ESP32-based monitoring platform integrating sensor acquisition,
            backend processing, data logging, and dashboard visualization.
          </p>

          <div className="featured-summary-grid">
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

            <div className="featured-summary-meta">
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
                  View Live Dashboard →
                </a>
              </div>
            </div>
          </div>

          <h5 style={{ marginTop: "28px" }}>Dashboard Output</h5>

          <div
            className="industrial-dashboard-container clickable-figure"
            onClick={() => openLightbox("/images/industrial_asset_dashboard_1.png", "Real-Time Industrial Monitoring Dashboard")}
          >
            <div className="img-hover-overlay"><FiMaximize2 /></div>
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
        </div>
      </div>

      {/* High-Resolution Scientific Image Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox-backdrop" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>
              <FiX />
            </button>
            <img src={selectedImage.src} alt={selectedImage.caption} className="lightbox-img" />
            <div className="lightbox-caption">{selectedImage.caption}</div>
          </div>
        </div>
      )}
    </motion.section>
  );
}

export default FeaturedProjects;