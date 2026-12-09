import { useCallback, useEffect, useRef, useState } from "react";
import "./GooeyNav.css";

/**
 * Restrained, accessible pill-tracking navigation bar synced with scroll spy.
 */
const GooeyNav = ({ items = [], activeId }) => {
  const listRef = useRef(null);
  const linkRefs = useRef([]);
  const [pillStyle, setPillStyle] = useState({ width: 0, x: 0, visible: false });

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );

  const measureActivePill = useCallback(() => {
    const listEl = listRef.current;
    const activeLink = linkRefs.current[activeIndex];
    if (!listEl || !activeLink) return;

    const listRect = listEl.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();

    setPillStyle({
      width: linkRect.width,
      x: linkRect.left - listRect.left - 4,
      visible: true,
    });
  }, [activeIndex]);

  useEffect(() => {
    measureActivePill();
    const observer = new ResizeObserver(measureActivePill);
    if (listRef.current) observer.observe(listRef.current);
    window.addEventListener("resize", measureActivePill);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureActivePill);
    };
  }, [measureActivePill]);

  return (
    <div className="gooey-nav-container">
      <nav aria-label="Primary navigation">
        <ul ref={listRef}>
          <span
            aria-hidden="true"
            className="gooey-nav-pill"
            style={{
              width: `${pillStyle.width}px`,
              transform: `translate3d(${pillStyle.x}px, 0, 0)`,
              opacity: pillStyle.visible ? 1 : 0,
            }}
          />
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={item.id}>
                <a
                  ref={(el) => {
                    linkRefs.current[index] = el;
                  }}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`gooey-nav-link ${isActive ? "is-active" : ""}`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default GooeyNav;
