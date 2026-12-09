import { FiArrowRight } from "react-icons/fi";
import SectionHeader from "../components/ui/SectionHeader";
import ResumeAction from "../components/ui/ResumeAction";
import { aboutData } from "../data/profileData";

const About = () => {
  return (
    <section
      id="about"
      className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="container-editorial">
        <SectionHeader eyebrow={aboutData.eyebrow} title={aboutData.heading} />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Biography */}
          <div className="space-y-5 lg:col-span-7">
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[#334155] sm:text-[1.0625rem]"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <ResumeAction
                label="Download Resume"
                iconSize={15}
                className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2563EB] transition-colors"
              />
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#111111] hover:bg-[#F8FAFC] transition-colors"
              >
                <span>View Selected Work</span>
                <FiArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Academic & Focus Summary */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-[14px] border border-[#E5E7EB] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                Education
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-[#111111]">
                {aboutData.education.degree}
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                {aboutData.education.institution}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] pt-3 text-xs font-medium text-[#64748B]">
                <span>{aboutData.education.period}</span>
                <span className="font-mono-tech font-semibold text-[#111111]">
                  CGPA: {aboutData.education.cgpa}
                </span>
              </div>
            </div>

            <div className="rounded-[14px] border border-[#E5E7EB] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Core Direction
              </p>
              <dl className="mt-4 divide-y divide-[#E5E7EB]">
                {aboutData.focusAreas.map((area) => (
                  <div key={area.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-xs font-semibold text-[#111111]">
                      {area.label}
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#64748B]">
                      {area.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
