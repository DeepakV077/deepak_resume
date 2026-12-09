import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiCopy,
  FiExternalLink,
  FiGithub,
  FiPackage,
  FiTerminal,
  FiLayers,
} from "react-icons/fi";
import SectionHeader from "../components/ui/SectionHeader";
import projects from "../data/projectsData";

const ProjectModal = lazy(() => import("../components/ProjectModal/ProjectModal"));

const ProjectScreenshot = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-[#F8FAFC] p-6 text-center text-[#64748B]">
        <FiLayers size={28} aria-hidden="true" className="mb-2 text-[#94A3B8]" />
        <span className="text-xs font-medium">{alt || "Project preview unavailable"}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={1200}
      height={604}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
    />
  );
};

const TerminalPreview = ({ project }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(project.installCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const el = document.createElement("textarea");
        el.value = project.installCommand;
        el.setAttribute("readonly", "");
        el.style.position = "absolute";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-[12px] border border-[#1E293B] bg-[#0F172A] p-4 sm:p-5 text-left text-slate-100">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <FiTerminal size={14} className="text-blue-400" aria-hidden="true" />
            <span className="font-mono-tech">securetrail-cli · v1.2.1</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-blue-500 hover:text-white transition-colors"
            title="Copy npm install command"
          >
            {copied ? (
              <>
                <FiCheck size={12} className="text-emerald-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <FiCopy size={12} aria-hidden="true" />
                <span className="font-mono-tech">{project.installCommand}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 space-y-2 font-mono-tech text-xs sm:text-[13px] leading-relaxed">
          {project.terminalLines.map((line, idx) => {
            if (line.type === "cmd") {
              return (
                <div key={idx} className="flex gap-2 text-slate-100">
                  <span className="select-none text-blue-400">$</span>
                  <span>{line.text}</span>
                </div>
              );
            }
            if (line.type === "ok") {
              return (
                <div key={idx} className="pl-4 text-emerald-400">
                  ✓ {line.text}
                </div>
              );
            }
            if (line.type === "warn") {
              return (
                <div key={idx} className="pl-4 text-amber-300">
                  ! {line.text}
                </div>
              );
            }
            return (
              <div key={idx} className="pl-4 text-slate-400">
                {line.text}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3 text-[11px] font-mono-tech text-slate-400">
        <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">SARIF 2.1.0</span>
        <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">JSON v1.0.0</span>
        <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">Secret Redaction</span>
        <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">MIT License</span>
      </div>
    </div>
  );
};

const ArchitecturePreview = ({ project }) => {
  return (
    <div className="flex h-full flex-col justify-between rounded-[12px] border border-[#E5E7EB] bg-[#F8FAFC] p-5 text-left">
      <div>
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2563EB]">
            Order Lifecycle &amp; System Architecture
          </span>
          <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#64748B]">
            Chennai Client System
          </span>
        </div>

        {/* Lifecycle Stages */}
        <div className="mt-4">
          <p className="text-xs font-medium text-[#64748B] mb-2.5">Order State Workflow</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {project.orderLifecycle.map((stage, idx) => (
              <div
                key={stage}
                className="rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-2 text-center"
              >
                <span className="block text-[10px] font-semibold text-[#2563EB]">
                  0{idx + 1}
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-[#111111]">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Role & Security Boundaries */}
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-3">
            <p className="text-xs font-semibold text-[#111111]">Customer</p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              Menu, combos, cart, Razorpay checkout &amp; tracking
            </p>
          </div>
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-3">
            <p className="text-xs font-semibold text-[#111111]">Admin</p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              Order queue, offers, catalog &amp; partner dispatch
            </p>
          </div>
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-3">
            <p className="text-xs font-semibold text-[#111111]">Delivery</p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              Assigned deliveries &amp; status updates
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E5E7EB] pt-3 text-[11px] font-medium text-[#64748B]">
        <span className="rounded bg-white px-2 py-0.5 border border-[#E5E7EB]">Supabase RLS</span>
        <span className="rounded bg-white px-2 py-0.5 border border-[#E5E7EB]">Role-Based Access</span>
        <span className="rounded bg-white px-2 py-0.5 border border-[#E5E7EB]">Razorpay Webhooks</span>
      </div>
    </div>
  );
};

const ProjectLinks = ({ project, onOpenCaseStudy, buttonRef }) => (
  <div className="mt-6 flex flex-wrap items-center gap-2.5">
    <button
      ref={buttonRef}
      type="button"
      onClick={() => onOpenCaseStudy(project)}
      className="inline-flex items-center gap-1.5 rounded-lg bg-[#111111] px-4 py-2 text-sm font-medium text-white hover:bg-[#2563EB] transition-colors"
    >
      <span>Case Study</span>
      <FiArrowRight size={14} aria-hidden="true" />
    </button>

    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm font-medium text-[#111111] hover:bg-[#F8FAFC] transition-colors"
      >
        <FiGithub size={14} aria-hidden="true" />
        <span>GitHub</span>
      </a>
    )}

    {project.npm && (
      <a
        href={project.npm}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm font-medium text-[#111111] hover:bg-[#F8FAFC] transition-colors"
      >
        <FiPackage size={14} aria-hidden="true" />
        <span>npm</span>
      </a>
    )}

    {project.live && (
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2 text-sm font-medium text-[#2563EB] hover:bg-[#DBEAFE] transition-colors"
      >
        <FiExternalLink size={14} aria-hidden="true" />
        <span>Live Demo</span>
      </a>
    )}
  </div>
);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(() => {
    if (typeof window === "undefined") return null;
    const slug = new URLSearchParams(window.location.search).get("project");
    return slug ? projects.find((p) => p.slug === slug) || null : null;
  });
  const [showAdditional, setShowAdditional] = useState(false);
  const triggerRefs = useRef({});
  const lastTriggerSlug = useRef(null);

  const featuredProjects = projects.filter((p) => p.tier === "featured");
  const selectedProjects = projects.filter((p) => p.tier === "selected");
  const additionalProjects = projects.filter((p) => p.tier === "additional");

  useEffect(() => {
    const onPopState = () => {
      const slug = new URLSearchParams(window.location.search).get("project");
      setSelectedProject(slug ? projects.find((p) => p.slug === slug) || null : null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openCaseStudy = (project) => {
    lastTriggerSlug.current = project.slug;
    setSelectedProject(project);
    const url = new URL(window.location.href);
    url.searchParams.set("project", project.slug);
    window.history.replaceState({}, "", url.toString());
  };

  const closeCaseStudy = () => {
    setSelectedProject(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState({}, "", url.toString());
    const slug = lastTriggerSlug.current;
    if (slug && triggerRefs.current[slug]) {
      window.requestAnimationFrame(() => triggerRefs.current[slug]?.focus());
    }
  };

  return (
    <section id="work" className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="SELECTED WORK"
          title="Software engineered for real-world use."
          description="Open-source developer tooling, full-stack business platforms, and client web applications built with clean architecture and measurable clarity."
        />

        {/* Primary Featured Projects */}
        <div className="space-y-8">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              className="grid gap-8 rounded-[14px] border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-[0_2px_8px_rgba(17,17,17,0.04)] lg:grid-cols-12 lg:items-stretch"
            >
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-xs font-semibold text-[#2563EB]">
                      0{index + 1}
                    </span>
                    <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-0.5 text-xs font-semibold text-[#2563EB]">
                      {project.badge}
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#475569]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#64748B]">
                    {project.description}
                  </p>

                  <ul className="mt-5 grid gap-2 sm:grid-cols-2 text-xs sm:text-sm text-[#334155]">
                    {project.features.slice(0, 6).map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ProjectLinks
                    project={project}
                    onOpenCaseStudy={openCaseStudy}
                    buttonRef={(el) => {
                      triggerRefs.current[project.slug] = el;
                    }}
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                {project.previewType === "terminal" ? (
                  <TerminalPreview project={project} />
                ) : (
                  <ArchitecturePreview project={project} />
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Selected Work Grid */}
        <div className="mt-12">
          <div className="mb-6 flex items-center justify-between border-b border-[#E5E7EB] pb-3">
            <h3 className="font-display text-lg font-bold text-[#111111]">
              More Selected Work
            </h3>
            <span className="text-xs font-medium text-[#64748B]">
              {selectedProjects.length} projects
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {selectedProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-white transition-colors hover:border-[#CBD5E1]"
              >
                <div>
                  <div className="overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC]">
                    <ProjectScreenshot src={project.image} alt={project.imageAlt} />
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2563EB]">
                        {project.category}
                      </span>
                      <span className="rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#475569]">
                        {project.badge}
                      </span>
                    </div>

                    <h4 className="mt-3 font-display text-xl font-bold text-[#111111]">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ProjectLinks
                    project={project}
                    onOpenCaseStudy={openCaseStudy}
                    buttonRef={(el) => {
                      triggerRefs.current[project.slug] = el;
                    }}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Additional Work */}
        {additionalProjects.length > 0 && (
          <div className="mt-10">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowAdditional((prev) => !prev)}
                aria-expanded={showAdditional}
                aria-controls="additional-projects-panel"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-5 py-2.5 text-sm font-medium text-[#111111] hover:border-[#CBD5E1] hover:bg-white transition-colors"
              >
                <span>
                  {showAdditional
                    ? "Hide Additional Work"
                    : `View More Projects (${additionalProjects.length})`}
                </span>
                {showAdditional ? (
                  <FiChevronUp size={16} aria-hidden="true" />
                ) : (
                  <FiChevronDown size={16} aria-hidden="true" />
                )}
              </button>
            </div>

            {showAdditional && (
              <div
                id="additional-projects-panel"
                className={`mt-6 grid gap-6 ${
                  additionalProjects.length === 1 ? "mx-auto max-w-2xl" : "md:grid-cols-2"
                }`}
              >
                {additionalProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-white"
                  >
                    <div>
                      <div className="overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC]">
                        <ProjectScreenshot src={project.image} alt={project.imageAlt} />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2563EB]">
                            {project.category}
                          </span>
                          <span className="rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#475569]">
                            {project.badge}
                          </span>
                        </div>
                        <h4 className="mt-3 font-display text-xl font-bold text-[#111111]">
                          {project.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <ProjectLinks
                        project={project}
                        onOpenCaseStudy={openCaseStudy}
                        buttonRef={(el) => {
                          triggerRefs.current[project.slug] = el;
                        }}
                      />
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <Suspense fallback={null}>
        <ProjectModal project={selectedProject} onClose={closeCaseStudy} />
      </Suspense>
    </section>
  );
};

export default Projects;
