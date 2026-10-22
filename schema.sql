-- ==============================================================================
-- GAMERGRID DATABASE SCHEMA (MySQL 8.x / MariaDB 10.x)
-- Compatible with CloudPit easyname Shared Hosting
-- ==============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------------------------------
-- 1. Table: users
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(60) NOT NULL UNIQUE,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `avatar_url` VARCHAR(255) DEFAULT NULL,
  `is_admin` TINYINT(1) NOT NULL DEFAULT 0,
  `is_verified` TINYINT(1) NOT NULL DEFAULT 0,
  `verification_otp` VARCHAR(6) DEFAULT NULL,
  `otp_expires_at` DATETIME DEFAULT NULL,
  `oauth_provider` VARCHAR(30) DEFAULT NULL,
  `oauth_id` VARCHAR(100) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_email` (`email`),
  INDEX `idx_is_admin` (`is_admin`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 2. Table: categories
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `categories` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(80) NOT NULL,
  `icon` VARCHAR(50) NOT NULL DEFAULT 'fa-solid fa-gamepad',
  `description` VARCHAR(255) DEFAULT NULL,
  `sort_order` SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  INDEX `idx_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 3. Table: mods
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mods` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `author_name` VARCHAR(80) NOT NULL,
  `title` VARCHAR(120) NOT NULL,
  `slug` VARCHAR(140) NOT NULL,
  `banner_url` VARCHAR(255) NOT NULL,
  `description` TEXT NOT NULL,
  `version` VARCHAR(30) NOT NULL DEFAULT '1.0.0.0',
  `download_url` VARCHAR(255) NOT NULL,
  `status` ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
  `rejection_reason` VARCHAR(255) DEFAULT NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `downloads_count` INT UNSIGNED NOT NULL DEFAULT 0,
  `likes_count` INT UNSIGNED NOT NULL DEFAULT 0,
  `comments_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `likes_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE SET NULL,
  INDEX `idx_status` (`status`),
  INDEX `idx_featured` (`is_featured`),
  INDEX `idx_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 4. Table: roblox_codes
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `roblox_codes` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `game_title` VARCHAR(100) NOT NULL,
  `code` VARCHAR(60) NOT NULL,
  `reward` VARCHAR(150) NOT NULL,
  `status` ENUM('active', 'expired') NOT NULL DEFAULT 'active',
  `verified_at` DATE NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_status` (`status`),
  INDEX `idx_game` (`game_title`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 5. Table: comments
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `comments` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `mod_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `content` TEXT NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`mod_id`) REFERENCES `mods`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  INDEX `idx_mod_comment` (`mod_id`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 6. Table: mod_likes
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mod_likes` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `mod_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `ip_address` VARCHAR(45) NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uk_mod_user` (`mod_id`, `user_id`),
  FOREIGN KEY (`mod_id`) REFERENCES `mods`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 7. Table: newsletter_subscribers
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `ip_address` VARCHAR(45) DEFAULT NULL,
  `subscribed_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 8. Table: system_settings
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `system_settings` (
  `setting_key` VARCHAR(50) NOT NULL PRIMARY KEY,
  `setting_value` TEXT NOT NULL,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- SEED INITIAL DATA
-- ------------------------------------------------------------------------------

-- Default Settings
INSERT INTO `system_settings` (`setting_key`, `setting_value`) VALUES
('global_comments_enabled', '1'),
('global_likes_enabled', '1'),
('auto_discord_publish', '1')
ON DUPLICATE KEY UPDATE `setting_key`=`setting_key`;

-- Categories for LS25
INSERT INTO `categories` (`id`, `slug`, `name`, `icon`, `description`, `sort_order`) VALUES
(1, 'traktoren', 'Traktoren', 'fa-solid fa-tractor', 'Moderne Schlepper, Standard- und Großtraktoren für LS25', 1),
(2, 'maps', 'Maps & Karten', 'fa-solid fa-map-location-dot', 'Detaillierte Agrar- und Bergwelten für Farming Simulator 25', 2),
(3, 'autos', 'Autos & LKWs', 'fa-solid fa-truck-pickup', 'Pickups, LKWs und Transportfahrzeuge', 3),
(4, 'scripte', 'Scripte & Tools', 'fa-solid fa-code', 'Quality-of-Life Tools, GPS, Autodrive & Courseplay Ergänzungen', 4),
(5, 'drescher', 'Drescher & Erntetechnik', 'fa-solid fa-wheat-awn', 'Mähdrescher, Häcksler und Schneidwerke', 5),
(6, 'roblox', 'Roblox Codes & Scripte', 'fa-solid fa-cube', 'Täglich geprüfte Roblox Redeem-Codes und Game-Scripts', 6)
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

-- Default Demo Admin User (Password: admin123)
-- Password hash generated with password_hash('admin123', PASSWORD_BCRYPT)
INSERT INTO `users` (`id`, `username`, `email`, `password_hash`, `avatar_url`, `is_admin`, `is_verified`) VALUES
(1, 'GamerGridAdmin', 'admin@gamergrid.de', '$2y$10$wNq1Xq2u8Gk8oYc7nQ1vIu0nN6rP1m0V2bT4zR8hK2jL0yZ3vE6eG', 'https://api.dicebear.com/7.x/bottts/svg?seed=AdminBoss', 1, 1),
(2, 'AgrarBauer99', 'bauer@gamergrid.de', '$2y$10$wNq1Xq2u8Gk8oYc7nQ1vIu0nN6rP1m0V2bT4zR8hK2jL0yZ3vE6eG', 'https://api.dicebear.com/7.x/bottts/svg?seed=AgrarPro', 0, 1)
ON DUPLICATE KEY UPDATE `username`=VALUES(`username`);

-- Initial Approved Mods
INSERT INTO `mods` (`id`, `category_id`, `user_id`, `author_name`, `title`, `slug`, `banner_url`, `description`, `version`, `download_url`, `status`, `is_featured`, `downloads_count`, `likes_count`) VALUES
(1, 5, 1, 'AgrarDesign Studio', 'Case IH Axial-Flow 9250 Heritage Edition', 'case-ih-axial-flow-9250-heritage', '/src/assets/images/hero_ls25_harvester_1792430747159.jpg', 'High-End Mähdrescher mit originalem Motorsound, 14.500L Korntank, animiertem Abtankrohr und Schneidwerksführung für LS25.', '1.2.0.0', 'https://sharemods.com/gamergrid-case9250', 'approved', 1, 4820, 319),
(2, 1, 1, 'BavariaModding', 'Fendt 1050 Vario Gen 4 Pro Edition', 'fendt-1050-vario-gen4', '/src/assets/images/mod_ls25_tractor_1792430762829.jpg', 'Flaggschiff-Großtraktor mit 517 PS, Doppelbereifung Konfiguration, integriertem Reifendruck-Regelsystem und interaktiver Kabinensteuerung.', '1.4.1.0', 'https://sharemods.com/gamergrid-fendt1050', 'approved', 1, 8930, 642),
(3, 2, 2, 'AlpenMapWorks', 'Oberbayern V2 - 4-fach Real Terrain', 'oberbayern-v2-4fach-map', '/src/assets/images/mod_ls25_map_1792430776396.jpg', 'Authentische 4-fach Alpenvorland-Karte mit über 90 Feldern, 4 voll ausgestatteten Bauernhöfen, BGA und realistischen Forstgebieten.', '2.0.0.0', 'https://sharemods.com/gamergrid-oberbayern-v2', 'approved', 1, 12450, 981),
(4, 4, 1, 'LS Scripting Guild', 'Enhanced GPS Navigation & Auto-Turn v2', 'enhanced-gps-navigation-v2', '/src/assets/images/hero_ls25_harvester_1792430747159.jpg', 'Automatische Spurenführung für alle LS25 Maschinen inklusive Feldgrenzenerkennung und Wendevorgang am Vorgewende.', '2.1.0.0', 'https://sharemods.com/gamergrid-enhanced-gps', 'approved', 0, 15300, 1140)
ON DUPLICATE KEY UPDATE `title`=VALUES(`title`);

-- Sample Roblox Codes
INSERT INTO `roblox_codes` (`game_title`, `code`, `reward`, `status`, `verified_at`) VALUES
('Blox Fruits', 'SUB2GAMERGRID', '2x EXP Boost für 20 Minuten & 10.000 Beli', 'active', '2026-10-18'),
('Blox Fruits', 'FRUITRESET25', 'Kostenloser Stat Reset', 'active', '2026-10-15'),
('Blade Ball', 'OCTOBERSPIN2026', '500 Münzen + 1x Epic Sword Spin', 'active', '2026-10-19'),
('Pet Simulator 99', 'FREEHUGEGRID', '1x Tier 5 Enchant Buch + 25.000 Diamanten', 'active', '2026-10-17'),
('Anime Champions', 'SUMMONCHAMP', '200 Raid Tickets & 5x Luck Boost', 'active', '2026-10-14'),
('All Star Tower Defense', 'OLDSTAR2025', '150 Stardust', 'expired', '2026-08-01')
ON DUPLICATE KEY UPDATE `code`=VALUES(`code`);

SET FOREIGN_KEY_CHECKS = 1;
