import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-lg overflow-hidden cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white hover:shadow-[0_10px_40px_rgba(139,92,246,0.4)] hover:-translate-y-0.5 active:translate-y-0":
            variant === "primary",
          "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-[#8b5cf6]/40":
            variant === "secondary",
          "text-white/70 hover:text-white hover:bg-white/5": variant === "ghost",
          "bg-gradient-to-r from-red-600 to-red-700 text-white hover:shadow-[0_10px_40px_rgba(220,38,38,0.4)] hover:-translate-y-0.5":
            variant === "danger",
        },
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-5 py-2.5 text-sm": size === "md",
          "px-8 py-3.5 text-base": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
