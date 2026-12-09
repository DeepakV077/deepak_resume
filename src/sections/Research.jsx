import { useState } from "react";
import { FiCheck, FiCopy, FiExternalLink, FiFileText } from "react-icons/fi";
import SectionHeader from "../components/ui/SectionHeader";
import { patentApplication } from "../data/researchData";

const Research = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAppNumber = async () => {
    const value = patentApplication.applicationNumber;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        const el = document.createElement("textarea");
        el.value = value;
        el.setAttribute("readonly", "");
        el.style.position = "absolute";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        setCopied(false);
      }
    }
  };

  const metadataRows = [
    { label: "Publication Number", value: patentApplication.publicationNumber, mono: true },
    { label: "Filing Date", value: patentApplication.filingDate },
    { label: "Publication Date", value: patentApplication.publicationDate },
    { label: "Applicant", value: patentApplication.applicant },
    { label: "Field", value: patentApplication.field },
    { label: "Authority", value: patentApplication.authority },
  ];

  return (
    <section
      id="research"
      className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow={patentApplication.eyebrow}
          title={patentApplication.sectionTitle}
          description={patentApplication.sectionSubtitle}
        />

        <article className="rounded-[14px] border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_2px_8px_rgba(17,17,17,0.04)]">
          {/* Status & Role Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
                <FiFileText size={13} aria-hidden="true" />
                <span>{patentApplication.status}</span>
              </span>

              <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-[#111111] px-3 py-1 text-xs font-semibold text-white">
                Role: {patentApplication.role}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#64748B]">App No:</span>
              <code className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#111111]">
                {patentApplication.applicationNumber}
              </code>
              <button
                type="button"
                onClick={handleCopyAppNumber}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                title="Copy patent application number"
              >
                {copied ? (
                  <>
                    <FiCheck size={13} className="text-emerald-600" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy size={13} aria-hidden="true" />
                    <span>Copy</span>
                    <span className="sr-only"> patent application number</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <span className="sr-only" aria-live="polite">
            {copied ? `Copied application number ${patentApplication.applicationNumber}` : ""}
          </span>

          {/* Title & Inventor Attribution */}
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-[#111111]">
                {patentApplication.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {patentApplication.inventorNote}
              </p>

              {/* IPC Classifications */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  IPC Classifications
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {patentApplication.ipcClassifications.map((ipc) => (
                    <span
                      key={ipc}
                      className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1 font-mono-tech text-xs font-medium text-[#111111]"
                    >
                      {ipc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Official Verification Link */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={patentApplication.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
                >
                  <span>Verify on IP India Portal</span>
                  <FiExternalLink size={15} aria-hidden="true" />
                </a>
                <span className="text-xs text-[#64748B]">
                  Search Application No.{" "}
                  <strong className="font-mono-tech text-[#111111]">
                    {patentApplication.applicationNumber}
                  </strong>{" "}
                  on the official portal.
                </span>
              </div>
            </div>

            {/* Structured Publication Record */}
            <div className="lg:col-span-5">
              <div className="rounded-[12px] border border-[#E5E7EB] bg-[#F8FAFC] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                  Publication Record
                </p>
                <dl className="mt-4 divide-y divide-[#E5E7EB]">
                  {metadataRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="text-xs font-medium text-[#64748B] shrink-0">
                        {row.label}
                      </dt>
                      <dd
                        className={`text-sm font-medium text-[#111111] sm:text-right ${
                          row.mono ? "font-mono-tech" : ""
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Accuracy Disclaimer */}
          <p className="mt-6 border-t border-[#E5E7EB] pt-4 text-xs text-[#64748B]">
            Note: This patent application has been published in the Intellectual Property India official journal and is currently awaiting examination (not a granted patent).
          </p>
        </article>
      </div>
    </section>
  );
};

export default Research;
