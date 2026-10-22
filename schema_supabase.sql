-- ==============================================================================
-- GAMERGRID DATABASE SCHEMA FOR SUPABASE (PostgreSQL 15 / 16)
-- Compatible with Supabase.com Dashboard -> SQL Editor
-- ==============================================================================

-- 1. Table: users
CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(255) DEFAULT NULL,
  is_admin SMALLINT NOT NULL DEFAULT 0,
  is_verified SMALLINT NOT NULL DEFAULT 0,
  verification_otp VARCHAR(6) DEFAULT NULL,
  otp_expires_at TIMESTAMPTZ DEFAULT NULL,
  oauth_provider VARCHAR(30) DEFAULT NULL,
  oauth_id VARCHAR(100) DEFAULT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);
CREATE INDEX IF NOT EXISTS idx_users_is_admin ON users (is_admin);

-- 2. Table: categories
CREATE TABLE IF NOT EXISTS categories (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(80) NOT NULL,
  icon VARCHAR(50) NOT NULL DEFAULT 'fa-solid fa-gamepad',
  description VARCHAR(255) DEFAULT NULL,
  sort_order SMALLINT NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories (slug);

-- 3. Table: mods
CREATE TABLE IF NOT EXISTS mods (
  id BIGSERIAL PRIMARY KEY,
  category_id BIGINT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  author_name VARCHAR(80) NOT NULL,
  title VARCHAR(120) NOT NULL,
  slug VARCHAR(140) NOT NULL,
  banner_url VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  version VARCHAR(30) NOT NULL DEFAULT '1.0.0.0',
  download_url VARCHAR(255) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
  rejection_reason VARCHAR(255) DEFAULT NULL,
  is_featured SMALLINT NOT NULL DEFAULT 0,
  downloads_count INT NOT NULL DEFAULT 0,
  likes_count INT NOT NULL DEFAULT 0,
  comments_enabled SMALLINT NOT NULL DEFAULT 1,
  likes_enabled SMALLINT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_mods_status ON mods (status);
CREATE INDEX IF NOT EXISTS idx_mods_is_featured ON mods (is_featured);
CREATE INDEX IF NOT EXISTS idx_mods_created_at ON mods (created_at);

-- 4. Table: roblox_codes
CREATE TABLE IF NOT EXISTS roblox_codes (
  id BIGSERIAL PRIMARY KEY,
  game_title VARCHAR(100) NOT NULL,
  code VARCHAR(60) NOT NULL,
  reward VARCHAR(150) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active', -- 'active', 'expired'
  verified_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_roblox_codes_status ON roblox_codes (status);
CREATE INDEX IF NOT EXISTS idx_roblox_codes_game ON roblox_codes (game_title);

-- 5. Table: comments
CREATE TABLE IF NOT EXISTS comments (
  id BIGSERIAL PRIMARY KEY,
  mod_id BIGINT NOT NULL REFERENCES mods(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comments_mod ON comments (mod_id, created_at);

-- 6. Table: mod_likes
CREATE TABLE IF NOT EXISTS mod_likes (
  id BIGSERIAL PRIMARY KEY,
  mod_id BIGINT NOT NULL REFERENCES mods(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  ip_address VARCHAR(45) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uk_mod_user_like UNIQUE (mod_id, user_id)
);

-- 7. Table: newsletter_subscribers
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(150) NOT NULL UNIQUE,
  is_active SMALLINT NOT NULL DEFAULT 1,
  ip_address VARCHAR(45) DEFAULT NULL,
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Table: system_settings
CREATE TABLE IF NOT EXISTS system_settings (
  setting_key VARCHAR(50) PRIMARY KEY,
  setting_value TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- INITIAL SEED DATA FOR SUPABASE
-- ==============================================================================

-- System Settings
INSERT INTO system_settings (setting_key, setting_value) VALUES
('global_comments_enabled', '1'),
('global_likes_enabled', '1'),
('auto_discord_publish', '1')
ON CONFLICT (setting_key) DO NOTHING;

-- Categories
INSERT INTO categories (id, slug, name, icon, description, sort_order) VALUES
(1, 'traktoren', 'Traktoren', 'fa-solid fa-tractor', 'Moderne Schlepper, Standard- und Großtraktoren für LS25', 1),
(2, 'maps', 'Maps & Karten', 'fa-solid fa-map-location-dot', 'Detaillierte Agrar- und Bergwelten für Farming Simulator 25', 2),
(3, 'autos', 'Autos & LKWs', 'fa-solid fa-truck-pickup', 'Pickups, LKWs und Transportfahrzeuge', 3),
(4, 'scripte', 'Scripte & Tools', 'fa-solid fa-code', 'Quality-of-Life Tools, GPS, Autodrive & Courseplay Ergänzungen', 4),
(5, 'drescher', 'Drescher & Erntetechnik', 'fa-solid fa-wheat-awn', 'Mähdrescher, Häcksler und Schneidwerke', 5),
(6, 'roblox', 'Roblox Codes & Scripte', 'fa-solid fa-cube', 'Täglich geprüfte Roblox Redeem-Codes und Game-Scripts', 6)
ON CONFLICT (id) DO NOTHING;

-- Reset sequence for categories
SELECT setval('categories_id_seq', (SELECT MAX(id) FROM categories));

-- Admin Demo Account (Password: admin123)
INSERT INTO users (id, username, email, password_hash, avatar_url, is_admin, is_verified) VALUES
(1, 'GamerGridAdmin', 'admin@gamergrid.de', '$2y$10$wNq1Xq2u8Gk8oYc7nQ1vIu0nN6rP1m0V2bT4zR8hK2jL0yZ3vE6eG', 'https://api.dicebear.com/7.x/bottts/svg?seed=AdminBoss', 1, 1),
(2, 'AgrarBauer99', 'bauer@gamergrid.de', '$2y$10$wNq1Xq2u8Gk8oYc7nQ1vIu0nN6rP1m0V2bT4zR8hK2jL0yZ3vE6eG', 'https://api.dicebear.com/7.x/bottts/svg?seed=AgrarPro', 0, 1)
ON CONFLICT (id) DO NOTHING;

SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));

-- Initial Approved Mods
INSERT INTO mods (id, category_id, user_id, author_name, title, slug, banner_url, description, version, download_url, status, is_featured, downloads_count, likes_count) VALUES
(1, 5, 1, 'AgrarDesign Studio', 'Case IH Axial-Flow 9250 Heritage Edition', 'case-ih-axial-flow-9250-heritage', '/src/assets/images/hero_ls25_harvester_1792430747159.jpg', 'High-End Mähdrescher mit originalem Motorsound, 14.500L Korntank, animiertem Abtankrohr und Schneidwerksführung für LS25.', '1.2.0.0', 'https://sharemods.com/gamergrid-case9250', 'approved', 1, 4820, 319),
(2, 1, 1, 'BavariaModding', 'Fendt 1050 Vario Gen 4 Pro Edition', 'fendt-1050-vario-gen4', '/src/assets/images/mod_ls25_tractor_1792430762829.jpg', 'Flaggschiff-Großtraktor mit 517 PS, Doppelbereifung Konfiguration, integriertem Reifendruck-Regelsystem und interaktiver Kabinensteuerung.', '1.4.1.0', 'https://sharemods.com/gamergrid-fendt1050', 'approved', 1, 8930, 642),
(3, 2, 2, 'AlpenMapWorks', 'Oberbayern V2 - 4-fach Real Terrain', 'oberbayern-v2-4fach-map', '/src/assets/images/mod_ls25_map_1792430776396.jpg', 'Authentische 4-fach Alpenvorland-Karte mit über 90 Feldern, 4 voll ausgestatteten Bauernhöfen, BGA und realistischen Forstgebieten.', '2.0.0.0', 'https://sharemods.com/gamergrid-oberbayern-v2', 'approved', 1, 12450, 981),
(4, 4, 1, 'LS Scripting Guild', 'Enhanced GPS Navigation & Auto-Turn v2', 'enhanced-gps-navigation-v2', '/src/assets/images/hero_ls25_harvester_1792430747159.jpg', 'Automatische Spurenführung für alle LS25 Maschinen inklusive Feldgrenzenerkennung und Wendevorgang am Vorgewende.', '2.1.0.0', 'https://sharemods.com/gamergrid-enhanced-gps', 'approved', 0, 15300, 1140)
ON CONFLICT (id) DO NOTHING;

SELECT setval('mods_id_seq', (SELECT MAX(id) FROM mods));

-- Roblox Codes
INSERT INTO roblox_codes (game_title, code, reward, status, verified_at) VALUES
('Blox Fruits', 'SUB2GAMERGRID', '2x EXP Boost für 20 Minuten & 10.000 Beli', 'active', '2026-10-18'),
('Blox Fruits', 'FRUITRESET25', 'Kostenloser Stat Reset', 'active', '2026-10-15'),
('Blade Ball', 'OCTOBERSPIN2026', '500 Münzen + 1x Epic Sword Spin', 'active', '2026-10-19'),
('Pet Simulator 99', 'FREEHUGEGRID', '1x Tier 5 Enchant Buch + 25.000 Diamanten', 'active', '2026-10-17'),
('Anime Champions', 'SUMMONCHAMP', '200 Raid Tickets & 5x Luck Boost', 'active', '2026-10-14'),
('All Star Tower Defense', 'OLDSTAR2025', '150 Stardust', 'expired', '2026-08-01')
ON CONFLICT (id) DO NOTHING;
