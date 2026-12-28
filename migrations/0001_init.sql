-- ============================================
-- glitch.bio — Database Schema
-- Cloudflare D1 (SQLite)
-- ============================================

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    email TEXT UNIQUE NOT NULL,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    is_premium INTEGER DEFAULT 0,
    premium_expires_at TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    display_name TEXT,
    bio TEXT DEFAULT '',
    avatar_url TEXT,
    banner_url TEXT,
    location TEXT DEFAULT '',
    accent_color TEXT DEFAULT '#8b5cf6',
    background_effect TEXT DEFAULT 'particles',
    cursor_style TEXT DEFAULT 'default',
    font_family TEXT DEFAULT 'inter',
    music_url TEXT,
    music_provider TEXT,
    music_title TEXT,
    music_artist TEXT,
    music_autoplay INTEGER DEFAULT 0,
    music_volume INTEGER DEFAULT 50,
    show_views INTEGER DEFAULT 1,
    custom_css TEXT DEFAULT '',
    custom_domain TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

-- Social links
CREATE TABLE IF NOT EXISTS links (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    platform TEXT NOT NULL,
    label TEXT NOT NULL,
    url TEXT NOT NULL,
    icon TEXT,
    color TEXT,
    sort_order INTEGER DEFAULT 0,
    is_visible INTEGER DEFAULT 1,
    click_count INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
);

-- Active effects per profile
CREATE TABLE IF NOT EXISTS profile_effects (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    effect_name TEXT NOT NULL,
    is_active INTEGER DEFAULT 1,
    config TEXT DEFAULT '{}',
    created_at TEXT DEFAULT (datetime('now'))
);

-- View tracking
CREATE TABLE IF NOT EXISTS profile_views (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    ip_hash TEXT,
    user_agent TEXT,
    referrer TEXT,
    country TEXT,
    city TEXT,
    viewed_at TEXT DEFAULT (datetime('now'))
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_links_profile_id ON links(profile_id);
CREATE INDEX IF NOT EXISTS idx_links_sort ON links(profile_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_profile_effects_profile ON profile_effects(profile_id);
CREATE INDEX IF NOT EXISTS idx_profile_views_profile ON profile_views(profile_id);
CREATE INDEX IF NOT EXISTS idx_profile_views_date ON profile_views(viewed_at);

-- Insert a demo user (password: 'demo1234' hashed)
-- In production, this will be created through the registration flow
-- INSERT INTO users (id, email, username, password_hash) 
-- VALUES ('demo-user-id', 'demo@glitch.bio', 'glitch_demo', '$2b$12$...');
