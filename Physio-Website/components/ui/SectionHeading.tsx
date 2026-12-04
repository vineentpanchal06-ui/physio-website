import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]",
          align === "center" && "justify-center",
          tone === "light" ? "text-brand-200" : "text-brand-700",
        )}
      >
        <span
          className={cn(
            "h-px w-6",
            tone === "light" ? "bg-brand-300/70" : "bg-brand-400",
          )}
          aria-hidden="true"
        />
        {eyebrow}
      </p>

      <h2
        className={cn(
          "mt-4 text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-7",
            tone === "light" ? "text-slate-300" : "text-slate-600",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
