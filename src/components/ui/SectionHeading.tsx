interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";
  const eyebrowClass = tone === "dark" ? "text-rim" : "text-rubber-700";
  const headingClass = tone === "dark" ? "text-white" : "text-ink";
  const subClass = tone === "dark" ? "text-graphite" : "text-graphite";

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`.trim()}>
      {eyebrow && (
        <p
          className={`text-sm font-semibold uppercase tracking-widest mb-3 ${eyebrowClass}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingClass}`}
      >
        {heading}
      </h2>
      {subheading && (
        <p className={`mt-4 text-lg leading-relaxed ${subClass}`}>{subheading}</p>
      )}
    </div>
  );
}
