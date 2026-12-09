import SectionHeader from "../components/ui/SectionHeader";
import {
  professionalExperience,
  communityContributions,
} from "../data/experienceData";

const Experience = () => {
  return (
    <section
      id="experience"
      className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="EXPERIENCE"
          title="Leadership & Engineering Experience"
          description="Technical leadership, client software delivery, and design direction."
        />

        {/* Editorial Experience Rows */}
        <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {professionalExperience.map((item) => (
            <article
              key={item.id}
              className="grid gap-4 py-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <p className="font-mono-tech text-xs font-semibold text-[#2563EB]">
                  {item.duration}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#111111]">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#475569]">
                  {item.organization}
                </p>
                <span className="mt-3 inline-block rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#64748B]">
                  {item.type}
                </span>
              </div>

              <div className="lg:col-span-8">
                <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
                  {item.summary}
                </p>

                <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-[#475569]">
                  {item.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Community Contributions */}
        <div className="mt-12">
          <h3 className="font-display text-lg font-bold text-[#111111]">
            Community Contributions &amp; Event Organization
          </h3>
          <p className="mt-1 text-sm text-[#64748B]">
            Student-led hackathons, innovation festivals, and volunteer design coordination.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {communityContributions.map((entry) => (
              <article
                key={entry.id}
                className="rounded-[12px] border border-[#E5E7EB] bg-[#F8FAFC] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2563EB]">
                    {entry.role}
                  </span>
                  <span className="font-mono-tech text-xs text-[#64748B]">
                    {entry.duration}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-base font-bold text-[#111111]">
                  {entry.organization}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {entry.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
