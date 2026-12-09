import Navbar from "../components/Navbar/Navbar";
import Hero from "../sections/Hero";
import TechShowcase from "../sections/TechShowcase";
import Projects from "../sections/Projects";
import About from "../sections/About";
import Experience from "../sections/Experience";
import Research from "../sections/Research";
import Achievements from "../sections/Achievements";
import Skills from "../sections/Skills";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <TechShowcase />
        <Projects />
        <About />
        <Experience />
        <Research />
        <Achievements />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
