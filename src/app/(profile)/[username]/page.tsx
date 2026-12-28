"use client";

import { motion } from "framer-motion";
import { Eye, Music, ExternalLink, MapPin, Clock } from "lucide-react";
import { StarField } from "@/components/effects/StarField";
import { ParticleField } from "@/components/effects/ParticleField";
import Link from "next/link";
import { Zap } from "lucide-react";

// Mock profile data — will be replaced with real data from DB
const mockProfile = {
  username: "glitch_demo",
  displayName: "Glitch Demo",
  bio: "Digital creator · Developer · Dreamer ✨",
  location: "Paris, France",
  avatar: null,
  background: "stars",
  accentColor: "#8b5cf6",
  links: [
    { platform: "discord", label: "Join my Discord", url: "#", color: "#5865F2" },
    { platform: "twitter", label: "Follow me on X", url: "#", color: "#1DA1F2" },
    { platform: "github", label: "My Projects", url: "#", color: "#ffffff" },
    { platform: "youtube", label: "Watch my videos", url: "#", color: "#FF0000" },
    { platform: "spotify", label: "My Playlist", url: "#", color: "#1DB954" },
    { platform: "tiktok", label: "TikTok", url: "#", color: "#ffffff" },
  ],
  music: {
    title: "Blinding Lights",
    artist: "The Weeknd",
    playing: true,
  },
  views: 12847,
};

export default function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const profile = mockProfile;

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Background effect */}
      {profile.background === "stars" && <StarField />}
      {profile.background === "particles" && <ParticleField count={50} />}

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20"
          style={{ background: profile.accentColor }}
        />
      </div>

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        className="relative z-10 w-full max-w-sm"
      >
        <div className="glass rounded-2xl p-8 space-y-6">
          {/* Avatar */}
          <div className="flex justify-center">
            <div className="relative group">
              <div
                className="w-24 h-24 rounded-full p-0.5 transition-all duration-300 group-hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${profile.accentColor}, #06b6d4)`,
                }}
              >
                <div className="w-full h-full rounded-full bg-[#12122a] flex items-center justify-center">
                  <span
                    className="text-3xl font-bold text-white"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {profile.displayName[0]}
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#12122a]" />
            </div>
          </div>

          {/* Info */}
          <div className="text-center space-y-2">
            <h1
              className="text-xl font-bold text-white"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {profile.displayName}
            </h1>
            <p className="text-sm text-white/50">{profile.bio}</p>
            <div className="flex items-center justify-center gap-3 text-xs text-white/30">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {profile.location}
              </span>
            </div>
          </div>

          {/* Music */}
          {profile.music && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.1] transition-all"
            >
              <div className="w-9 h-9 rounded bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shrink-0">
                <Music className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-white/70 truncate font-medium">
                  {profile.music.title}
                </p>
                <p className="text-xs text-white/30 truncate">{profile.music.artist}</p>
              </div>
              <div className="flex items-center gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-0.5 rounded-full"
                    style={{ background: profile.accentColor }}
                    animate={{ height: [4, 14, 4] }}
                    transition={{
                      duration: 0.7,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Links */}
          <div className="space-y-2.5">
            {profile.links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.url}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.15] hover:bg-white/[0.06] transition-all group"
                style={{
                  ["--hover-color" as string]: link.color,
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                  style={{ background: `${link.color}20` }}
                >
                  <span className="text-sm font-bold" style={{ color: link.color }}>
                    {link.platform[0].toUpperCase()}
                  </span>
                </div>
                <span className="flex-1 text-sm text-white/70 group-hover:text-white transition-colors">
                  {link.label}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-white/40 transition-colors" />
              </motion.a>
            ))}
          </div>

          {/* Views */}
          <div className="flex items-center justify-center gap-1.5 text-xs text-white/20 pt-2">
            <Eye className="w-3 h-3" />
            <span>{profile.views.toLocaleString()} views</span>
          </div>
        </div>

        {/* Branding */}
        <div className="flex items-center justify-center gap-1.5 mt-4">
          <Zap className="w-3 h-3 text-[#8b5cf6]" />
          <Link
            href="/"
            className="text-xs text-white/20 hover:text-white/40 transition-colors"
          >
            glitch.bio
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
