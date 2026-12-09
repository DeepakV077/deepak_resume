const SectionHeader = ({ eyebrow, title, description, align = "left" }) => {
  const alignmentClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignmentClass} mb-12`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-[#64748B] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
