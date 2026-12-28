import { Zap } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#06060e] bg-mesh">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 group w-fit">
          <Zap className="w-5 h-5 text-[#8b5cf6] transition-colors group-hover:text-[#06b6d4]" />
          <span className="font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            glitch<span className="text-[#8b5cf6]">.bio</span>
          </span>
        </Link>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        {children}
      </main>

      {/* Subtle bg effect */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#8b5cf6]/3 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-[#06b6d4]/3 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
