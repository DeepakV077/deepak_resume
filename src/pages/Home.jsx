import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import InfiniteLogoSlider from "../components/TechStack/InfiniteLogoSlider";
import About from "../components/About/About";
import Experience from "../components/Experience/Experience";
import Projects from "../components/Projects/Projects";
import Skills from "../components/Skills/Skills";
import Achievements from "../components/Achievements/Achievements";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <InfiniteLogoSlider />
      <About />
      <Experience />
      <Achievements />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;