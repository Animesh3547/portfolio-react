import { useState } from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", form);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <motion.section
      id="contact"
      className="contact"
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container">
        <div className="wg-row">
          <div className="section-heading-col">
            <h3>Contact Me</h3>
          </div>

          <div className="section-content-col contact-container">
            <p className="contact-note">
              For research collaborations, lab inquiries, or feedback, connect directly via{" "}
              <a href="https://linkedin.com/in/animesh-singh-ab1353366" target="_blank" rel="noreferrer">
                LinkedIn
              </a>{" "}
              or{" "}
              <a href="https://github.com/Animesh3547" target="_blank" rel="noreferrer">
                GitHub
              </a>
              , or leave a note below.
            </p>

        {submitted ? (
          <div style={{
            padding: "16px",
            backgroundColor: "var(--accent-subtle)",
            border: "1px solid var(--accent)",
            borderRadius: "4px",
            color: "var(--text)",
            fontSize: "0.95rem"
          }}>
            Thank you. This preview form records messages locally in your browser—for direct replies, please reach out via{" "}
            <a href="https://linkedin.com/in/animesh-singh-ab1353366" target="_blank" rel="noreferrer">
              LinkedIn
            </a>.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
            />

            <button type="submit">Send Message</button>
          </form>
        )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;