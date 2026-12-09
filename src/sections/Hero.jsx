import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import ResumeAction from "../components/ui/ResumeAction";
import { heroData, socialLinks } from "../data/profileData";

const Hero = () => {
  const githubLink = socialLinks.find((s) => s.name === "GitHub")?.href;
  const linkedinLink = socialLinks.find((s) => s.name === "LinkedIn")?.href;

  return (
    <section
      id="home"
      className="border-b border-[#E5E7EB] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-editorial grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Content */}
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            {heroData.eyebrow}
          </p>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#111111] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {heroData.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
            {heroData.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={heroData.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
            >
              <span>{heroData.primaryCta.label}</span>
              <FiArrowRight size={16} aria-hidden="true" />
            </a>

            <ResumeAction
              label={heroData.secondaryCta.label}
              iconSize={16}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#111111] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] transition-colors"
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#E5E7EB] pt-6 text-sm font-medium text-[#64748B]">
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#111111] transition-colors"
              >
                <FiGithub size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {linkedinLink && (
              <a
                href={linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#111111] transition-colors"
              >
                <FiLinkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 hover:text-[#111111] transition-colors"
            >
              <FiMail size={16} aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </div>

        {/* Right Portrait */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-md overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-[#F8FAFC] shadow-[0_12px_28px_rgba(17,17,17,0.06)]">
            <img
              src={heroData.portrait.src}
              alt={heroData.portrait.alt}
              width={heroData.portrait.width}
              height={heroData.portrait.height}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="aspect-[5/4] w-full object-cover object-top"
            />
            <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-white px-4 py-3 text-xs text-[#64748B]">
              <span className="font-semibold text-[#111111]">Deepak V</span>
              <span>Technical Lead · Zyra Academy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
