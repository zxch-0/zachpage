"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Sparkles,
  Music,
  Palette,
  Globe,
  Shield,
  Layers,
  Wand2,
  ArrowRight,
  Star,
  Users,
  Eye,
} from "lucide-react";
import { ParticleField } from "@/components/effects/ParticleField";
import { AuroraBackground } from "@/components/effects/AuroraBackground";
import { AnimatedContainer, StaggerContainer, StaggerItem } from "@/components/ui/animated";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

/* ============================================
   HERO SECTION
   ============================================ */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <AuroraBackground />
      <ParticleField count={60} color="139, 92, 246" speed={0.3} connectDistance={100} />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#8b5cf6]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-[#06b6d4]/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="text-center space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#8b5cf6]/20 bg-[#8b5cf6]/5 text-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#8b5cf6]" />
            <span className="text-white/70">The next generation of bio pages</span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              <span className="text-white">Your digital</span>
              <br />
              <span className="gradient-text">identity, amplified</span>
            </h1>
            <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto leading-relaxed">
              Create stunning bio pages with custom effects, animations, music, and more.
              Stand out from the crowd with a profile that&apos;s uniquely yours.
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/register" className="btn-primary text-base flex items-center gap-2 group">
              <Zap className="w-4 h-4" />
              Claim your page
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="#features" className="btn-secondary text-base flex items-center gap-2">
              <Eye className="w-4 h-4" />
              See it in action
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center justify-center gap-8 pt-8"
          >
            {[
              { icon: Users, value: "50K+", label: "Creators" },
              { icon: Eye, value: "2M+", label: "Monthly views" },
              { icon: Star, value: "4.9", label: "Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center gap-2">
                  <stat.icon className="w-4 h-4 text-[#8b5cf6]" />
                  <span className="text-xl font-bold text-white">{stat.value}</span>
                </div>
                <p className="text-xs text-white/30 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Profile preview */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 relative"
          >
            <div className="relative mx-auto max-w-md">
              {/* Glow behind card */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#8b5cf6]/20 via-[#06b6d4]/10 to-[#ec4899]/20 rounded-3xl blur-2xl" />
              
              {/* Profile card */}
              <div className="relative glass rounded-2xl p-8 space-y-6">
                {/* Avatar */}
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] p-0.5">
                      <div className="w-full h-full rounded-full bg-[#12122a] flex items-center justify-center">
                        <span className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>G</span>
                      </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#12122a]" />
                  </div>
                </div>

                {/* Info */}
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                    glitch_demo
                  </h3>
                  <p className="text-sm text-white/40">Digital creator · Developer · Dreamer</p>
                </div>

                {/* Music bar */}
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                    <Music className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white/70 truncate">Blinding Lights</p>
                    <p className="text-xs text-white/30">The Weeknd</p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(4)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-0.5 bg-[#8b5cf6] rounded-full"
                        animate={{ height: [4, 12, 4] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>

                {/* Social links */}
                <div className="grid grid-cols-4 gap-2">
                  {["Discord", "Twitter", "GitHub", "Spotify"].map((platform, i) => (
                    <motion.div
                      key={platform}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      className="aspect-square rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:border-[#8b5cf6]/30 transition-all cursor-pointer group"
                    >
                      <span className="text-xs text-white/40 group-hover:text-white/70 transition-colors">
                        {platform[0]}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* View counter */}
                <div className="flex items-center justify-center gap-1.5 text-xs text-white/20">
                  <Eye className="w-3 h-3" />
                  <span>12,847 views</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#06060e] to-transparent pointer-events-none" />
    </section>
  );
}

/* ============================================
   FEATURES SECTION
   ============================================ */
const features = [
  {
    icon: Sparkles,
    title: "Custom Effects",
    description: "Particles, aurora, matrix rain, fireflies and more. Make your page truly unique with animated backgrounds.",
    color: "#8b5cf6",
  },
  {
    icon: Music,
    title: "Background Music",
    description: "Add your favorite tracks to set the mood. Support for Spotify, SoundCloud, and direct MP3 links.",
    color: "#06b6d4",
  },
  {
    icon: Palette,
    title: "Full Customization",
    description: "Custom colors, fonts, layouts, cursors, and more. Every pixel is under your control.",
    color: "#ec4899",
  },
  {
    icon: Globe,
    title: "Custom Domains",
    description: "Use your own domain or get a free glitch.bio subdomain. Professional and memorable.",
    color: "#10b981",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Built on Cloudflare's edge network. Fast, secure, and privacy-respecting by design.",
    color: "#f59e0b",
  },
  {
    icon: Wand2,
    title: "AI-Powered",
    description: "Smart suggestions for layouts, colors, and content. Let AI help you create the perfect page.",
    color: "#8b5cf6",
  },
];

function FeaturesSection() {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-mesh" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <AnimatedContainer className="text-center mb-16">
          <p className="text-sm font-medium text-[#8b5cf6] mb-3 tracking-wider uppercase">Features</p>
          <h2
            className="text-3xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Everything you need to{" "}
            <span className="gradient-text">stand out</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Powerful features that give you complete control over your digital presence.
          </p>
        </AnimatedContainer>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="glass glass-hover rounded-xl p-6 h-full group">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${feature.color}15` }}
                >
                  <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{feature.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ============================================
   EFFECTS SHOWCASE
   ============================================ */
function EffectsShowcase() {
  return (
    <section id="effects" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedContainer className="text-center mb-16">
          <p className="text-sm font-medium text-[#06b6d4] mb-3 tracking-wider uppercase">Effects</p>
          <h2
            className="text-3xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Bring your page{" "}
            <span className="gradient-text">to life</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Choose from dozens of animated effects to make your profile unforgettable.
          </p>
        </AnimatedContainer>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Particles", color: "from-[#8b5cf6] to-[#7c3aed]", emoji: "✨" },
            { name: "Aurora", color: "from-[#06b6d4] to-[#0891b2]", emoji: "🌌" },
            { name: "Matrix", color: "from-[#10b981] to-[#059669]", emoji: "💚" },
            { name: "Stars", color: "from-[#f59e0b] to-[#d97706]", emoji: "⭐" },
            { name: "Snow", color: "from-[#94a3b8] to-[#64748b]", emoji: "❄️" },
            { name: "Fireflies", color: "from-[#fbbf24] to-[#f59e0b]", emoji: "🔥" },
            { name: "Rain", color: "from-[#3b82f6] to-[#2563eb]", emoji: "🌧️" },
            { name: "Fireworks", color: "from-[#ec4899] to-[#db2777]", emoji: "🎆" },
          ].map((effect, i) => (
            <AnimatedContainer key={effect.name} delay={i * 0.05}>
              <div className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer border border-white/[0.06] hover:border-white/[0.15] transition-all duration-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${effect.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
                    {effect.emoji}
                  </span>
                  <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                    {effect.name}
                  </span>
                </div>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   PRICING SECTION
   ============================================ */
function PricingSection() {
  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-mesh" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <AnimatedContainer className="text-center mb-16">
          <p className="text-sm font-medium text-[#ec4899] mb-3 tracking-wider uppercase">Pricing</p>
          <h2
            className="text-3xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Start free,{" "}
            <span className="gradient-text">scale when ready</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            No credit card required. Upgrade when you need more power.
          </p>
        </AnimatedContainer>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Free */}
          <AnimatedContainer delay={0.1}>
            <div className="glass rounded-2xl p-8 h-full flex flex-col">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">Free</h3>
                <p className="text-sm text-white/40">Everything to get started</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>$0</span>
                <span className="text-white/40 text-sm"> /forever</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Custom glitch.bio subdomain",
                  "4 basic effects",
                  "Up to 10 social links",
                  "Basic analytics",
                  "Background music",
                  "Community support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/60">
                    <Layers className="w-4 h-4 text-[#8b5cf6] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/register" className="btn-secondary text-center w-full">
                Get started free
              </Link>
            </div>
          </AnimatedContainer>

          {/* Premium */}
          <AnimatedContainer delay={0.2}>
            <div className="relative rounded-2xl p-8 h-full flex flex-col">
              {/* Glow border */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[#8b5cf6]/50 via-[#06b6d4]/20 to-[#ec4899]/50" />
              <div className="absolute inset-0 rounded-2xl bg-[#0c0c1a]" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Premium</h3>
                    <p className="text-sm text-white/40">For serious creators</p>
                  </div>
                  <span className="px-2.5 py-0.5 text-xs font-medium bg-[#8b5cf6]/20 text-[#8b5cf6] rounded-full border border-[#8b5cf6]/30">
                    POPULAR
                  </span>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>$4.99</span>
                  <span className="text-white/40 text-sm"> /month</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {[
                    "Everything in Free",
                    "All premium effects",
                    "Custom domain support",
                    "Advanced analytics",
                    "Custom cursors & themes",
                    "Priority support",
                    "No glitch.bio branding",
                    "Early access to features",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-white/60">
                      <Zap className="w-4 h-4 text-[#06b6d4] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="btn-primary text-center w-full">
                  Start premium trial
                </Link>
              </div>
            </div>
          </AnimatedContainer>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   CTA SECTION
   ============================================ */
function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <AnimatedContainer>
          <div className="relative">
            {/* Background glow */}
            <div className="absolute -inset-8 bg-gradient-to-r from-[#8b5cf6]/10 via-[#06b6d4]/5 to-[#ec4899]/10 rounded-[3rem] blur-3xl" />
            
            <div className="relative glass rounded-2xl p-12 md:p-16">
              <h2
                className="text-3xl md:text-5xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Ready to{" "}
                <span className="gradient-text">glitch</span>?
              </h2>
              <p className="text-white/40 mb-8 max-w-lg mx-auto">
                Join thousands of creators who already made their mark. 
                Your page is waiting.
              </p>
              <Link href="/register" className="btn-primary text-base inline-flex items-center gap-2 group">
                <Zap className="w-4 h-4" />
                Create your page now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </AnimatedContainer>
      </div>
    </section>
  );
}

/* ============================================
   MAIN PAGE
   ============================================ */
export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <EffectsShowcase />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  );
}
