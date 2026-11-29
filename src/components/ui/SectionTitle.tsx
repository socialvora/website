import type { ReactNode } from "react";

type Props = { children: ReactNode; subtitle?: string; align?: "center" | "left" };

// Heading + optional subtitle used by every section.
export default function SectionTitle({ children, subtitle, align = "center" }: Props) {
  return (
    <>
      <h2
        className={`mb-3.5 text-[clamp(26px,3.6vw,40px)] leading-[1.2] font-bold tracking-[-0.01em] ${
          align === "center" ? "text-center" : "text-left"
        }`}
      >
        {children}
      </h2>
      {subtitle !== undefined && (
        <p className="mx-auto mb-11 max-w-[740px] text-center text-mut">{subtitle}</p>
      )}
    </>
  );
}
