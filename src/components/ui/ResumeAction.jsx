import { useEffect, useRef, useState } from "react";
import { FiDownload, FiX, FiExternalLink, FiMail } from "react-icons/fi";
import { siteConfig } from "../../data/profileData";

const ResumeAction = ({
  label = "Download Resume",
  className = "",
  iconSize = 16,
  onNavigate,
}) => {
  const [noticeOpen, setNoticeOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!noticeOpen) return;
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setNoticeOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [noticeOpen]);

  if (siteConfig.resumeUrl) {
    return (
      <a
        href={siteConfig.resumeUrl}
        download
        className={className}
        onClick={onNavigate}
      >
        <FiDownload size={iconSize} aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setNoticeOpen(true)}
        className={className}
      >
        <FiDownload size={iconSize} aria-hidden="true" />
        <span>{label}</span>
      </button>

      {noticeOpen && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-[#111111]/45 p-4"
          onClick={() => {
            setNoticeOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-notice-title"
            className="w-full max-w-md rounded-[14px] border border-[#E5E7EB] bg-white p-6 shadow-xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                  Resume Update Pending
                </p>
                <h3
                  id="resume-notice-title"
                  className="mt-1 font-display text-lg font-bold text-[#111111]"
                >
                  Updated resume PDF is being finalized
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close resume notice"
                onClick={() => {
                  setNoticeOpen(false);
                  triggerRef.current?.focus();
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111111]"
              >
                <FiX size={16} />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
              The downloadable PDF is temporarily withheld while contact details and role records are refreshed. You can review my full experience and patent record on this page, or request the latest copy directly.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://linkedin.com/in/deepakv30082006"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-4 py-2 text-sm font-medium text-white hover:bg-[#2563EB] transition-colors"
              >
                <span>Connect on LinkedIn</span>
                <FiExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                onClick={() => {
                  setNoticeOpen(false);
                  onNavigate?.();
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#111111] hover:bg-[#F8FAFC] transition-colors"
              >
                <FiMail size={14} aria-hidden="true" />
                <span>Request via Contact</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ResumeAction;
