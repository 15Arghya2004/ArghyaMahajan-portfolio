import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "border border-accent/80 bg-accent text-[#07110f] shadow-[0_10px_35px_rgba(45,212,191,0.12)] hover:border-accent hover:bg-[#79f0dc]",
    secondary:
      "border border-white/12 bg-white/[0.035] text-slate-100 hover:border-white/25 hover:bg-white/[0.07]",
  };

  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
