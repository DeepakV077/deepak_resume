import { useEffect, useRef, useState } from "react";
import {
  FiX,
  FiGithub,
  FiExternalLink,
  FiPackage,
  FiLayers,
  FiTerminal,
} from "react-icons/fi";

const ModalPreview = ({ project }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.previewType === "terminal") {
    return (
      <div className="rounded-xl border border-[#1E293B] bg-[#0F172A] p-4 sm:p-5 text-slate-100">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5 text-xs text-slate-400">
          <FiTerminal size={14} className="text-blue-400" aria-hidden="true" />
          <span className="font-mono-tech">{project.installCommand}</span>
        </div>
        <div className="mt-3 space-y-1.5 font-mono-tech text-xs sm:text-sm">
          {project.terminalLines.map((line, i) => (
            <div
              key={i}
              className={
                line.type === "cmd"
                  ? "text-slate-100"
                  : line.type === "ok"
                    ? "pl-3 text-emerald-400"
                    : line.type === "warn"
                      ? "pl-3 text-amber-300"
                      : "pl-3 text-slate-400"
              }
            >
              {line.type === "cmd" ? `$ ${line.text}` : line.text}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.previewType === "architecture") {
    return (
      <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2563EB] mb-3">
          Order Fulfillment Lifecycle
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {project.orderLifecycle.map((step, i) => (
            <div
              key={step}
              className="rounded-lg border border-[#E5E7EB] bg-white p-3 text-center"
            >
              <span className="block text-[11px] font-semibold text-[#2563EB]">
                Step 0{i + 1}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-[#111111]">
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!project.image || imgFailed) {
    return (
      <div className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 text-center text-[#64748B]">
        <FiLayers size={30} className="mb-2 text-[#94A3B8]" aria-hidden="true" />
        <p className="text-sm font-medium">{project.imageAlt || project.title}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]">
      <img
        src={project.image}
        alt={project.imageAlt}
        width={1200}
        height={604}
        onError={() => setImgFailed(true)}
        className="aspect-[16/9] w-full object-cover object-top"
      />
    </div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-[#111111]/55 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[16px] border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-0.5 text-xs font-semibold text-[#2563EB]">
                {project.badge}
              </span>
              <span className="text-xs font-medium text-[#64748B]">
                {project.category}
              </span>
            </div>
            <h2
              id="case-study-title"
              className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#111111]"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#64748B]">
              {project.subtitle}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111111]"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="mt-6">
          <ModalPreview project={project} />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <h3 className="font-display text-base font-bold text-[#111111]">
                Overview
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {project.overview}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4">
                <h3 className="font-display text-sm font-bold text-[#111111]">
                  Problem Statement
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-4">
                <h3 className="font-display text-sm font-bold text-[#111111]">
                  Solution
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {project.solution}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#111111]">
                My Contribution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {project.myRole}
              </p>
            </div>

            {project.architecture && (
              <div>
                <h3 className="font-display text-base font-bold text-[#111111]">
                  Architecture
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {project.architecture}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-5">
              <h3 className="font-display text-sm font-bold text-[#111111]">
                Technology Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
              <h3 className="font-display text-sm font-bold text-[#111111]">
                Key Functionality
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
              <h3 className="font-display text-sm font-bold text-[#111111]">
                Engineering Challenges &amp; Outcomes
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
              {project.learnings?.length > 0 && (
                <ul className="mt-4 space-y-1.5 border-t border-[#E5E7EB] pt-3 text-xs text-[#64748B]">
                  {project.learnings.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-5">
          <div className="flex flex-wrap gap-2.5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-4 py-2 text-sm font-medium text-white hover:bg-[#2563EB] transition-colors"
              >
                <FiGithub size={15} aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.npm && (
              <a
                href={project.npm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#111111] hover:bg-[#F8FAFC] transition-colors"
              >
                <FiPackage size={15} aria-hidden="true" />
                <span>npm Package</span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors"
              >
                <FiExternalLink size={15} aria-hidden="true" />
                <span>Live Website</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#111111] hover:bg-[#F8FAFC] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
