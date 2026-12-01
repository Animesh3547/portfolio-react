import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Engineering from "./components/Engineering";
import FeaturedProject from "./components/FeaturedProject";
import ResearchPrototypes from "./components/ResearchPrototypes";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={theme}>
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <section id="about" className="trestles-section">
        <div className="container">
          <div className="quarto-about-trestles">
            <Hero />
            <About />
          </div>
        </div>
      </section>
      <Engineering />
      <FeaturedProject />
      <ResearchPrototypes />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;