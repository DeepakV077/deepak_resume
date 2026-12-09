import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import GooeyNav from "./GooeyNav";
import ResumeAction from "../ui/ResumeAction";
import { navItems, siteConfig } from "../../data/profileData";
import { useScrollSpy } from "../../hooks/useScrollSpy";

const SECTION_IDS = navItems.map((item) => item.id);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS);
  const menuBtnRef = useRef(null);
  const firstMobileLinkRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    firstMobileLinkRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        isScrolled
          ? "border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm"
          : "border-b border-transparent bg-white"
      }`}
    >
      <div className="container-editorial flex h-[72px] items-center justify-between gap-4">
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-tight text-[#111111] whitespace-nowrap"
          aria-label={`${siteConfig.name} — Home`}
        >
          Deepak<span className="text-[#2563EB]">.</span>
        </a>

        <div className="hidden lg:flex items-center">
          <GooeyNav items={navItems} activeId={activeId} />
        </div>

        <div className="hidden lg:flex items-center">
          <ResumeAction
            label="Resume"
            iconSize={15}
            className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors"
          />
        </div>

        <button
          ref={menuBtnRef}
          type="button"
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111111] hover:bg-[#F8FAFC]"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-[#E5E7EB] bg-white px-6 py-6"
        >
          <nav aria-label="Mobile navigation links" className="flex flex-col gap-1">
            {navItems.map((item, idx) => {
              const isActive = item.id === activeId;
              return (
                <a
                  key={item.id}
                  ref={idx === 0 ? firstMobileLinkRef : null}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "text-[#111111] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-[#E5E7EB] pt-6">
            <ResumeAction
              label="Download Resume"
              iconSize={16}
              onNavigate={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
