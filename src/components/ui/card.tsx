import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function Card({ children, className, hover = false, glow = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-white/[0.06] bg-[rgba(15,15,35,0.6)] backdrop-blur-xl p-6",
        hover && "transition-all duration-300 hover:border-[#8b5cf6]/30 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)] hover:bg-[rgba(15,15,35,0.8)]",
        glow && "animate-[pulse-glow_2s_ease-in-out_infinite]",
        className
      )}
    >
      {children}
    </div>
  );
}
