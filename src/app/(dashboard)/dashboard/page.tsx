"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Link2,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
  ArrowUpRight,
  Music,
  Palette,
} from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "Total Views", value: "12,847", change: "+12.5%", icon: Eye, color: "#8b5cf6" },
  { label: "Total Clicks", value: "3,291", change: "+8.2%", icon: Link2, color: "#06b6d4" },
  { label: "Unique Visitors", value: "8,432", change: "+15.3%", icon: Users, color: "#ec4899" },
  { label: "Active Effects", value: "3", change: null, icon: Sparkles, color: "#10b981" },
];

const quickActions = [
  { label: "Edit Profile", icon: Users, href: "/dashboard/profile", color: "#8b5cf6" },
  { label: "Manage Links", icon: Link2, href: "/dashboard/links", color: "#06b6d4" },
  { label: "Choose Effects", icon: Sparkles, href: "/dashboard/effects", color: "#ec4899" },
  { label: "Customize Theme", icon: Palette, href: "/dashboard/theme", color: "#10b981" },
  { label: "Add Music", icon: Music, href: "/dashboard/music", color: "#f59e0b" },
  { label: "View Analytics", icon: TrendingUp, href: "/dashboard/analytics", color: "#8b5cf6" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
          Dashboard
        </h1>
        <p className="text-sm text-white/40 mt-1">
          Welcome back! Here&apos;s an overview of your page.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-5 group hover:border-white/[0.1] transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: `${stat.color}15` }}
              >
                <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              </div>
              {stat.change && (
                <span className="text-xs text-emerald-400 font-medium flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" />
                  {stat.change}
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-white/40 mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="glass glass-hover rounded-xl p-4 text-center group"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2 transition-transform group-hover:scale-110"
                style={{ background: `${action.color}15` }}
              >
                <action.icon className="w-5 h-5" style={{ color: action.color }} />
              </div>
              <p className="text-xs text-white/60 group-hover:text-white/80 transition-colors">
                {action.label}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
        <div className="glass rounded-xl overflow-hidden">
          <div className="divide-y divide-white/[0.04]">
            {[
              { action: "Someone clicked your Twitter link", time: "2 min ago", icon: Link2 },
              { action: "New visitor from Instagram", time: "15 min ago", icon: Users },
              { action: "Page view from Paris, France", time: "1 hour ago", icon: Eye },
              { action: "Someone clicked your Discord link", time: "3 hours ago", icon: Link2 },
              { action: "New follower from TikTok", time: "5 hours ago", icon: Users },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-white/[0.02] transition-colors">
                <div className="w-8 h-8 rounded-lg bg-white/[0.03] flex items-center justify-center">
                  <item.icon className="w-3.5 h-3.5 text-white/40" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white/70">{item.action}</p>
                  <p className="text-xs text-white/30">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upgrade banner */}
      <div className="relative overflow-hidden rounded-xl">
        <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-[#8b5cf6]/50 via-[#06b6d4]/30 to-[#ec4899]/50" />
        <div className="relative bg-[#0c0c1a] rounded-xl p-6 flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#8b5cf6]" />
              Upgrade to Premium
            </h3>
            <p className="text-sm text-white/40 mt-1">
              Unlock all effects, custom domains, analytics, and more.
            </p>
          </div>
          <Link href="/dashboard/settings?tab=premium" className="btn-primary whitespace-nowrap">
            Upgrade now — $4.99/mo
          </Link>
        </div>
      </div>
    </div>
  );
}
