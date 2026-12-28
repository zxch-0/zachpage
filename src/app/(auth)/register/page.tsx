"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, ArrowRight, Mail, Lock, User } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md relative z-10"
    >
      <div className="glass rounded-2xl p-8 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Create your page
          </h1>
          <p className="text-sm text-white/40">
            Join glitch.bio and stand out from the crowd
          </p>
        </div>

        {/* Username preview */}
        <div className="text-center p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
          <span className="text-xs text-white/30">Your page will be</span>
          <p className="text-sm font-mono text-[#8b5cf6] mt-0.5">
            glitch.bio/{username || "yourname"}
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <Input
            label="Username"
            placeholder="yourname"
            icon={<User className="w-4 h-4" />}
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
          />
          <Input
            type="email"
            label="Email"
            placeholder="you@example.com"
            icon={<Mail className="w-4 h-4" />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            type="password"
            label="Password"
            placeholder="Minimum 8 characters"
            icon={<Lock className="w-4 h-4" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" />
            Create my page
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Terms */}
        <p className="text-center text-xs text-white/30">
          By creating an account, you agree to our{" "}
          <a href="#" className="text-white/50 hover:text-white/70 underline">Terms</a>
          {" "}and{" "}
          <a href="#" className="text-white/50 hover:text-white/70 underline">Privacy Policy</a>
        </p>

        {/* Login link */}
        <p className="text-center text-sm text-white/40">
          Already have an account?{" "}
          <Link href="/login" className="text-[#8b5cf6] hover:text-[#7c3aed] transition-colors font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
