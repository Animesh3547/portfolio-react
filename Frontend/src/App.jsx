import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Engineering from "./components/Engineering";
import FeaturedProject from "./components/FeaturedProject";
import ResearchPrototypes from "./components/ResearchPrototypes";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={theme}>
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <Hero />
      <About />
      <Engineering />
      <FeaturedProject />
      <ResearchPrototypes />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;