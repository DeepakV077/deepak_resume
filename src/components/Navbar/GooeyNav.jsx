import { useEffect, useRef, useState } from "react";
import "./GooeyNav.css";

const GooeyNav = ({
  items = [],
  animationTime = 600,
  particleCount = 15,
  particleDistances = [90, 10],
  particleR = 100,
  timeVariance = 300,
  colors = [1, 2, 3, 4],
  initialActiveIndex = 0,
}) => {
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const filterRef = useRef(null);
  const textRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(initialActiveIndex);

  const noise = (n = 1) => n / 2 - Math.random() * n;

  const getXY = (distance, pointIndex, totalPoints) => {
    const angle =
      ((360 + noise(8)) / totalPoints) *
      pointIndex *
      (Math.PI / 180);

    return [
      distance * Math.cos(angle),
      distance * Math.sin(angle),
    ];
  };

  const createParticle = (index, time, distance, radius) => {
    const rotate = noise(radius / 10);

    return {
      start: getXY(
        distance[0],
        particleCount - index,
        particleCount
      ),

      end: getXY(
        distance[1] + noise(7),
        particleCount - index,
        particleCount
      ),

      time,

      scale: 1 + noise(0.2),

      color:
        colors[
          Math.floor(Math.random() * colors.length)
        ],

      rotate:
        rotate > 0
          ? (rotate + radius / 20) * 10
          : (rotate - radius / 20) * 10,
    };
  };

  const makeParticles = (element) => {
    const bubbleTime =
      animationTime * 2 + timeVariance;

    element.style.setProperty(
      "--time",
      `${bubbleTime}ms`
    );

    for (let i = 0; i < particleCount; i++) {
      const particleTime =
        animationTime * 2 +
        noise(timeVariance * 2);

      const particleData = createParticle(
        i,
        particleTime,
        particleDistances,
        particleR
      );

      element.classList.remove("active");

      setTimeout(() => {
        const particle =
          document.createElement("span");

        const point =
          document.createElement("span");

        particle.classList.add("particle");
        point.classList.add("point");

        particle.style.setProperty(
          "--start-x",
          `${particleData.start[0]}px`
        );

        particle.style.setProperty(
          "--start-y",
          `${particleData.start[1]}px`
        );

        particle.style.setProperty(
          "--end-x",
          `${particleData.end[0]}px`
        );

        particle.style.setProperty(
          "--end-y",
          `${particleData.end[1]}px`
        );

        particle.style.setProperty(
          "--time",
          `${particleData.time}ms`
        );

        particle.style.setProperty(
          "--scale",
          particleData.scale
        );

        particle.style.setProperty(
          "--rotate",
          `${particleData.rotate}deg`
        );

        particle.style.setProperty(
          "--color",
          `var(--color-${particleData.color})`
        );

        particle.appendChild(point);

        element.appendChild(particle);

        requestAnimationFrame(() => {
          element.classList.add("active");
        });

        setTimeout(() => {
          particle.remove();
        }, particleData.time);
      }, 30);
    }
  };

  const updateEffect = (element) => {
    if (
      !containerRef.current ||
      !filterRef.current ||
      !textRef.current
    )
      return;

    const container =
      containerRef.current.getBoundingClientRect();

    const target =
      element.getBoundingClientRect();

    const style = {
      left: `${target.left - container.left}px`,
      top: `${target.top - container.top}px`,
      width: `${target.width}px`,
      height: `${target.height}px`,
    };

    Object.assign(filterRef.current.style, style);
    Object.assign(textRef.current.style, style);

    textRef.current.innerText =
      element.innerText;
  };

  const handleClick = (event, index) => {
    if (index === activeIndex) return;

    const element = event.currentTarget.parentElement;

    setActiveIndex(index);

    updateEffect(element);

    filterRef.current
      ?.querySelectorAll(".particle")
      .forEach((p) => p.remove());

    textRef.current?.classList.remove("active");

    void textRef.current?.offsetWidth;

    textRef.current?.classList.add("active");

    if (filterRef.current)
      makeParticles(filterRef.current);
  };

  useEffect(() => {
    if (!navRef.current) return;

    const active =
      navRef.current.querySelectorAll("li")[
        activeIndex
      ];

    if (!active) return;

    updateEffect(active);

    textRef.current?.classList.add("active");

    const observer = new ResizeObserver(() =>
      updateEffect(active)
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [activeIndex]);

  return (
    <div
      className="gooey-nav-container"
      ref={containerRef}
    >
      <nav>
        <ul ref={navRef}>
          {items.map((item, index) => (
            <li
              key={item.label}
              className={
                activeIndex === index
                  ? "active"
                  : ""
              }
            >
              <a
                href={item.href}
                onClick={(e) =>
                  handleClick(e, index)
                }
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <span
        className="effect filter"
        ref={filterRef}
      />

      <span
        className="effect text"
        ref={textRef}
      />
    </div>
  );
};

export default GooeyNav;