import * as React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  titleClass?: string;
  subtitleClass?: string;
  center?: boolean;
}

export function SectionHeader({
  title,
  subtitle,
  titleClass,
  subtitleClass,
  center = true,
}: SectionHeaderProps) {
  const wrapperClass = `mb-12 text-center ${center ? "mx-auto" : ""} ${titleClass ?? ""}`;
  const titleClassName = `text-4xl lg:text-[48px] font-black leading-[1.02] tracking-tight mb-4 ${subtitle ? "" : "mb-0"} ${titleClass ?? ""}`;
  const subtitleClassName = `text-lg text-muted max-w-2xl mx-auto ${subtitleClass ?? ""}`;

  return (
    <div className={wrapperClass}>
      <h2 className={titleClassName}>
        {title}
      </h2>
      {subtitle && (
        <p className={subtitleClassName}>
          {subtitle}
        </p>
      )}
    </div>
  );
}