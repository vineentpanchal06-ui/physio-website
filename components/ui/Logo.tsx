import { cn } from "@/lib/utils";

export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 44 44"
        className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
        aria-hidden="true"
      >
        <rect width="44" height="44" rx="13" className="fill-brand-600" />
        <path
          d="M8.5 24h6.7l3.2-7.8 4.7 15.4 3.3-7.6h7.1"
          fill="none"
          stroke="white"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="35.4" cy="24" r="2.1" fill="white" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-extrabold tracking-[-0.03em] sm:text-[1.35rem]",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          move<span className="text-brand-600">care</span>
        </span>
        <span
          className={cn(
            "mt-1 text-[0.55rem] font-bold uppercase tracking-[0.24em]",
            tone === "light" ? "text-slate-300" : "text-slate-500",
          )}
        >
          Physiotherapy
        </span>
      </span>
    </span>
  );
}
