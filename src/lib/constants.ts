export const APP_NAME = "glitch.bio";
export const APP_TAGLINE = "Your digital identity, amplified.";
export const APP_DESCRIPTION = 
  "Create stunning bio pages with custom effects, animations, and music. Stand out from the crowd with glitch.bio.";

export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://glitch.bio";

export const EFFECTS = {
  particles: { name: "Particles", description: "Floating particles background", premium: false },
  aurora: { name: "Aurora", description: "Northern lights effect", premium: false },
  matrix: { name: "Matrix", description: "Digital rain effect", premium: true },
  snow: { name: "Snow", description: "Gentle snowfall", premium: false },
  stars: { name: "Stars", description: "Twinkling star field", premium: false },
  bubbles: { name: "Bubbles", description: "Rising bubbles", premium: true },
  fireflies: { name: "Fireflies", description: "Glowing fireflies", premium: true },
  rain: { name: "Rain", description: "Rain drops effect", premium: true },
  fireworks: { name: "Fireworks", description: "Celestial fireworks", premium: true },
} as const;

export const SOCIAL_PLATFORMS = [
  { id: "discord", name: "Discord", icon: "discord", color: "#5865F2" },
  { id: "twitter", name: "Twitter / X", icon: "twitter", color: "#1DA1F2" },
  { id: "instagram", name: "Instagram", icon: "instagram", color: "#E4405F" },
  { id: "tiktok", name: "TikTok", icon: "tiktok", color: "#000000" },
  { id: "youtube", name: "YouTube", icon: "youtube", color: "#FF0000" },
  { id: "twitch", name: "Twitch", icon: "twitch", color: "#9146FF" },
  { id: "github", name: "GitHub", icon: "github", color: "#ffffff" },
  { id: "spotify", name: "Spotify", icon: "spotify", color: "#1DB954" },
  { id: "telegram", name: "Telegram", icon: "telegram", color: "#0088cc" },
  { id: "snapchat", name: "Snapchat", icon: "snapchat", color: "#FFFC00" },
  { id: "reddit", name: "Reddit", icon: "reddit", color: "#FF4500" },
  { id: "steam", name: "Steam", icon: "steam", color: "#66C0F4" },
  { id: "linkedin", name: "LinkedIn", icon: "linkedin", color: "#0A66C2" },
  { id: "custom", name: "Custom Link", icon: "link", color: "#8b5cf6" },
] as const;

export const FREE_EFFECTS = ["particles", "aurora", "snow", "stars"];
export const PREMIUM_EFFECTS = ["matrix", "bubbles", "fireflies", "rain", "fireworks"];
