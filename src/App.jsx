import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./styles/variables.css";
import "./styles/global.css";
import "./styles/Navbar.css";
import "./styles/Hero.css";
import "./styles/About.css";
import "./styles/Skills.css";
import "./styles/Projects.css";
import "./styles/Experience.css";
import "./styles/Education.css";
import "./styles/Contact.css";
import "./styles/Footer.css";

export default function App() {
  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
