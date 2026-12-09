import SectionHeader from "../components/ui/SectionHeader";
import { skillCategories, currentlyLearning } from "../data/skillsData";

const Skills = () => {
  return (
    <section
      id="skills"
      className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="TECHNICAL EXPERTISE"
          title="Technologies & Engineering Foundations"
          description="Languages, frameworks, databases, tools, and core computer science fundamentals applied across projects."
        />

        {/* Editorial Technology Matrix */}
        <div className="divide-y divide-[#E5E7EB] rounded-[14px] border border-[#E5E7EB] bg-white">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className="grid gap-4 p-6 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="lg:col-span-4">
                <h3 className="font-display text-base font-bold text-[#111111]">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 lg:col-span-8">
                {category.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-sm font-medium text-[#111111]"
                    >
                      {Icon && (
                        <Icon
                          size={15}
                          className="text-[#475569]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.name}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Currently Learning — distinctly separated */}
        <div className="mt-8 rounded-[14px] border border-[#BFDBFE] bg-[#EFF6FF]/60 p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                Currently Learning
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Technologies and architectural areas I am actively studying and exploring beyond shipped project stacks.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {currentlyLearning.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#BFDBFE] bg-white px-3 py-1.5 text-sm font-medium text-[#111111]"
                  >
                    {Icon && (
                      <Icon
                        size={15}
                        className="text-[#2563EB]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.name}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
