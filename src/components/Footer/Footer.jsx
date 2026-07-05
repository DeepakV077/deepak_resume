import { FiArrowUp } from "react-icons/fi";
import "./Footer.css";

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-bottom">
          <p className="copyright">
            &copy; 2026 Deepak V. All rights reserved.
          </p>

          <button className="back-to-top-btn" onClick={handleScrollToTop}>
            Back to Top
            <FiArrowUp className="arrow-up-icon" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
