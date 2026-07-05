import { motion } from "framer-motion";
import {
  FiExternalLink,
  FiLock,
} from "react-icons/fi";

import "./BrowserMockup.css";

const BrowserMockup = ({
  image,
  title,
  live,
}) => {
  const getMockDomain = (projectTitle) => {
    switch (projectTitle) {
      case "OceanAI":
        return "oceanai.dev";
      case "Zyra Academy":
        return "zyra.academy";
      case "AVIS Salon":
        return "avis.salon";
      case "UR Salon":
        return "ur-salon.in";
      case "AffordShop":
        return "affordshop.com";
      case "Mazhai Thuli":
        return "mazhaithuli.org";
      default:
        return `${projectTitle.toLowerCase().replace(/\s+/g, "")}.com`;
    }
  };

  return (
    <motion.div
      className="browser-window"
      whileHover={{
        y: -8,
        rotateX: 2,
        rotateY: -2,
      }}
      transition={{
        duration: 0.35,
      }}
    >
      {/* Browser Header */}

      <div className="browser-header">

        <div className="browser-left">

          <span className="browser-dot red"></span>

          <span className="browser-dot yellow"></span>

          <span className="browser-dot green"></span>

        </div>

        <div className="browser-address">

          <FiLock size={13} />

          <span>
            {getMockDomain(title)}
          </span>

        </div>

        <div className="browser-right">

          <FiExternalLink size={16} />

        </div>

      </div>

      {/* Preview */}

      <div className="browser-body">

        <img
          src={image}
          alt={title}
          loading="lazy"
          draggable="false"
        />

      </div>

    </motion.div>
  );
};

export default BrowserMockup;