import { FiAward, FiUsers, FiBookOpen, FiCode, FiCheckCircle } from "react-icons/fi";
import SectionHeader from "../components/ui/SectionHeader";
import {
  featuredAwards,
  leadershipMemberships,
  communityAndPublications,
  hackathonParticipations,
  certifications,
} from "../data/achievementData";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="ACHIEVEMENTS & RECOGNITION"
          title="Awards, Leadership & Certifications"
          description="Competition outcomes, technical society memberships, community initiatives, and verified learning credentials."
        />

        {/* Featured Awards */}
        <div>
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
            <FiAward size={14} aria-hidden="true" />
            <span>Competition Awards &amp; Finalist Recognitions</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {featuredAwards.map((award) => (
              <article
                key={award.id}
                className="rounded-[12px] border border-[#E5E7EB] bg-white p-5 transition-colors hover:border-[#CBD5E1]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#64748B]">
                    {award.context}
                  </span>
                  <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-semibold text-[#2563EB]">
                    {award.outcome}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold text-[#111111]">
                  {award.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  {award.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Two-column compact editorial rows: Leadership/Memberships & Community/Publication */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]">
              <FiUsers size={14} aria-hidden="true" />
              <span>Society Leadership &amp; Memberships</span>
            </div>
            <div className="divide-y divide-[#E5E7EB] rounded-[12px] border border-[#E5E7EB] bg-[#F8FAFC]">
              {leadershipMemberships.map((item) => (
                <div key={item.id} className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#111111]">
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium text-[#64748B]">
                      {item.organization}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#64748B]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]">
              <FiBookOpen size={14} aria-hidden="true" />
              <span>Community &amp; Publications</span>
            </div>
            <div className="divide-y divide-[#E5E7EB] rounded-[12px] border border-[#E5E7EB] bg-[#F8FAFC]">
              {communityAndPublications.map((item) => (
                <div key={item.id} className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#111111]">
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium text-[#2563EB]">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#64748B]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hackathon Participation & Certifications */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]">
              <FiCode size={14} aria-hidden="true" />
              <span>Hackathon Participation</span>
            </div>
            <ul className="divide-y divide-[#E5E7EB] rounded-[12px] border border-[#E5E7EB] bg-white">
              {hackathonParticipations.map((hack) => (
                <li
                  key={hack.id}
                  className="flex items-center justify-between gap-3 px-4 py-3.5 text-sm"
                >
                  <span className="font-medium text-[#111111]">{hack.event}</span>
                  <span className="shrink-0 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#64748B]">
                    {hack.role}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]">
              <FiCheckCircle size={14} aria-hidden="true" />
              <span>Certifications &amp; Coursework</span>
            </div>
            <ul className="divide-y divide-[#E5E7EB] rounded-[12px] border border-[#E5E7EB] bg-white">
              {certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="flex flex-col gap-1 px-4 py-3.5 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <span className="font-medium text-[#111111]">{cert.title}</span>
                  <span className="text-xs font-medium text-[#64748B] sm:shrink-0">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
