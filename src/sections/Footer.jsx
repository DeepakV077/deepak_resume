import { FiArrowUp, FiGithub, FiLinkedin } from "react-icons/fi";
import ResumeAction from "../components/ui/ResumeAction";
import { navItems, socialLinks } from "../data/profileData";

const Footer = () => {
  const year = new Date().getFullYear();
  const githubUrl = socialLinks.find((s) => s.name === "GitHub")?.href;
  const linkedinUrl = socialLinks.find((s) => s.name === "LinkedIn")?.href;
  const quickNav = navItems.filter((item) =>
    ["work", "about", "experience", "research", "contact"].includes(item.id)
  );

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F8FAFC] py-12">
      <div className="container-editorial">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-[#111111]">
              Deepak V
            </p>
            <p className="mt-0.5 text-sm text-[#64748B]">
              Full Stack Developer &amp; Open-Source Developer
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-sm text-[#475569]">
            {quickNav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="hover:text-[#111111] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Deepak V on GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              >
                <FiGithub size={16} />
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Deepak V on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              >
                <FiLinkedin size={16} />
              </a>
            )}
            <ResumeAction
              label="Resume"
              iconSize={14}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[#E5E7EB] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>&copy; {year} Deepak V. All rights reserved.</span>
            <span>Designed &amp; Developed by Deepak V.</span>
          </div>

          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111111] hover:bg-[#F8FAFC] transition-colors"
          >
            <span>Back to top</span>
            <FiArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
