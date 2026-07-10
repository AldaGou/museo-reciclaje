"use client";

import Reveal from "./Reveal";

interface SectionTitleProps {
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "center" | "left";
}

export default function SectionTitle({
  label,
  title,
  subtitle,
  className = "",
  align = "center",
}: SectionTitleProps) {
  return (
    <Reveal className={`mb-14 lg:mb-18 ${align === "center" ? "text-center" : ""} ${className}`}>
      <span className="inline-block text-forest-600 font-semibold text-xs tracking-[0.2em] uppercase mb-3 bg-forest-50 px-4 py-1.5 rounded-full">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-clay-900 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-clay-500 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
