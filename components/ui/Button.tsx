import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "whatsapp"
  | "ghost"
  | "white";

export type ButtonSize = "sm" | "md" | "lg";

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white shadow-sm shadow-brand-900/15 hover:bg-brand-700",
  secondary: "bg-ink text-white hover:bg-slate-800",
  outline:
    "border border-slate-200 bg-white text-ink hover:border-brand-300 hover:bg-brand-50",
  whatsapp: "bg-[#0f8a4b] text-white shadow-sm hover:bg-[#0c703d]",
  ghost: "text-brand-700 hover:bg-brand-50",
  white: "bg-white text-brand-800 shadow-sm hover:bg-brand-50",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: StyleProps = {}) {
  return cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  StyleProps & {
    children: ReactNode;
  };

export function Button({
  variant,
  size,
  fullWidth,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...props}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = StyleProps & {
  href: string;
  children: ReactNode;
  external?: boolean;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  variant,
  size,
  fullWidth,
  className,
  external,
  onClick,
}: ButtonLinkProps) {
  const classes = buttonStyles({ variant, size, fullWidth, className });
  const isProtocol = href.startsWith("tel:") || href.startsWith("mailto:");
  const isHttp = href.startsWith("http");

  if (isHttp || isProtocol || external) {
    const openInNewTab = isHttp;

    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(openInNewTab
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
