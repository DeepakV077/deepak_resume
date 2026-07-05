import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { FiDownload } from "react-icons/fi";
import GooeyNav from "./GooeyNav";
import "./Navbar.css";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen
      ? "hidden"
      : "auto";
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className={`navbar ${
          isScrolled ? "navbar-scrolled" : ""
        }`}
      >
        <div className="container navbar-wrapper">
          {/* Logo */}

          <a href="#home" className="logo">
            Deepak<span>.</span>
          </a>

          {/* Desktop */}

          <div className="desktop-nav">
            <GooeyNav
              items={navItems}
              particleCount={15}
              particleDistances={[90, 10]}
              particleR={100}
              animationTime={600}
              timeVariance={300}
              colors={[1, 2, 3, 4]}
            />
          </div>

          {/* Resume */}

          <a
            href="/resume.pdf"
            className="resume-btn"
            download
          >
            <FiDownload />

            Resume
          </a>

          {/* Mobile */}

          <button
            className="menu-btn"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >
            {menuOpen ? (
              <HiOutlineX />
            ) : (
              <HiOutlineMenuAlt3 />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}

      <div
        className={`mobile-menu ${
          menuOpen ? "show-menu" : ""
        }`}
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() =>
              setMenuOpen(false)
            }
          >
            {item.label}
          </a>
        ))}

        <a
          href="/resume.pdf"
          className="mobile-resume"
          download
        >
          Download Resume
        </a>
      </div>
    </>
  );
};

export default Navbar;