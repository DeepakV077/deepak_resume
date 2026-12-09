import { marqueeTechnologies } from "../data/skillsData";

const TechShowcase = () => {
  return (
    <section
      aria-label="Technologies used in projects"
      className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-8"
    >
      <div className="container-editorial">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
          Core Technologies &amp; Tooling
        </p>

        <div className="tech-marquee-wrapper relative overflow-hidden">
          <div className="tech-marquee-track gap-3">
            {marqueeTechnologies.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#111111] shadow-[0_1px_2px_rgba(17,17,17,0.03)]"
                >
                  <Icon size={17} style={{ color: tech.color }} aria-hidden="true" />
                  <span className="whitespace-nowrap">{tech.name}</span>
                </div>
              );
            })}

            <div className="tech-marquee-duplicate flex gap-3" aria-hidden="true">
              {marqueeTechnologies.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={`${tech.name}-dup`}
                    className="inline-flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#111111] shadow-[0_1px_2px_rgba(17,17,17,0.03)]"
                  >
                    <Icon size={17} style={{ color: tech.color }} aria-hidden="true" />
                    <span className="whitespace-nowrap">{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechShowcase;
