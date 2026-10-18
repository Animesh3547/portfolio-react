function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <p>© {currentYear} Animesh. IIITDM Kurnool — Mechanical Engineering.</p>
        </div>

        <div className="footer-right">
          <a href="https://github.com/Animesh3547" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/animesh-singh-ab1353366" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="#about">
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
