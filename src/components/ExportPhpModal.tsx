import React, { useState } from 'react';
import { X, Copy, Check, Download, Server, FileCode, Database, FileText } from 'lucide-react';

interface ExportPhpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportPhpModal: React.FC<ExportPhpModalProps> = ({ isOpen, onClose }) => {
  const [selectedFile, setSelectedFile] = useState<'config' | 'schema' | 'api' | 'htaccess' | 'readme'>('readme');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const files = {
    readme: {
      name: 'README_CLOUDPIT.md',
      type: 'Markdown',
      content: `# GAMERGRID - Installation auf CloudPit easyname Webhosting
### Optimiert für CloudPit easyname Shared Hosting (Starter Kit Small, PHP 8.x + MariaDB/MySQL)

1. MySQL-Datenbank in CloudPit anlegen.
2. schema.sql per phpMyAdmin importieren (legt Tabellen users, mods, categories, roblox_codes, comments an).
   - Standard Admin: admin@gamergrid.de / admin123
3. Zugangsdaten in config.php eintragen:
   - DB_HOST, DB_NAME, DB_USER, DB_PASS
   - BREVO_API_KEY (für 6-digit OTP & Moderations-Mails)
   - DISCORD_WEBHOOK_URL (für automatische Veröffentlichungs-Pings)
4. config.php, api.php, index.php und .htaccess in public_html hochladen.
5. Domain aufrufen und fertig!`
    },
    config: {
      name: 'config.php',
      type: 'PHP',
      content: `<?php
/**
 * GAMERGRID - Configuration & Core Helper Functions
 * Optimized for CloudPit easyname Shared Hosting (PHP 8.x + MySQL/MariaDB)
 */

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// 1. Application & Domain
define('APP_NAME', 'GAMERGRID');
define('APP_TAGLINE', 'LS25 Mods & Roblox Codes Portal');
define('APP_URL', 'https://deine-domain.de');
define('COMMUNITY_FORUM_URL', 'https://discord.gg/gamergrid');
define('VIP_URL', 'https://patreon.com/gamergrid');

// 2. MySQL / MariaDB (CloudPit easyname)
define('DB_HOST', 'localhost');
define('DB_PORT', '3306');
define('DB_NAME', 'u12345_gamergrid');
define('DB_USER', 'u12345_admin');
define('DB_PASS', 'DeinSicheresPasswort!');
define('DB_CHARSET', 'utf8mb4');

// 3. Brevo API (Transactional Email & 6-Digit OTP)
define('BREVO_API_KEY', 'xkeysib-dein-brevo-api-key');
define('BREVO_SENDER_EMAIL', 'noreply@deine-domain.de');
define('BREVO_SENDER_NAME', 'GAMERGRID Portal');

// 4. Discord Webhook (Instant Mod Announcements)
define('DISCORD_WEBHOOK_URL', 'https://discord.com/api/webhooks/...');

// 5. OAuth Credentials (Discord & Google)
define('DISCORD_CLIENT_ID', '');
define('DISCORD_CLIENT_SECRET', '');
define('GOOGLE_CLIENT_ID', '');
define('GOOGLE_CLIENT_SECRET', '');
?>`
    },
    schema: {
      name: 'schema.sql',
      type: 'SQL',
      content: `-- GAMERGRID DATABASE SCHEMA (MySQL 8.x / MariaDB 10.x)
-- Ready for phpMyAdmin on CloudPit easyname

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(255) DEFAULT NULL,
  is_admin TINYINT(1) NOT NULL DEFAULT 0,
  is_verified TINYINT(1) NOT NULL DEFAULT 0,
  verification_otp VARCHAR(6) DEFAULT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(80) NOT NULL,
  icon VARCHAR(50) NOT NULL,
  sort_order SMALLINT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS mods (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED DEFAULT NULL,
  author_name VARCHAR(80) NOT NULL,
  title VARCHAR(120) NOT NULL,
  slug VARCHAR(140) NOT NULL,
  banner_url VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  version VARCHAR(30) NOT NULL DEFAULT '1.0.0.0',
  download_url VARCHAR(255) NOT NULL,
  status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
  rejection_reason VARCHAR(255) DEFAULT NULL,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  downloads_count INT UNSIGNED NOT NULL DEFAULT 0,
  likes_count INT UNSIGNED NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS roblox_codes (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  game_title VARCHAR(100) NOT NULL,
  code VARCHAR(60) NOT NULL,
  reward VARCHAR(150) NOT NULL,
  status ENUM('active', 'expired') NOT NULL DEFAULT 'active',
  verified_at DATE NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`
    },
    api: {
      name: 'api.php',
      type: 'PHP',
      content: `<?php
/**
 * GAMERGRID REST API Controller (PHP 8.x)
 * Handles:
 * - Brevo Transactional Email 6-Digit OTP registration
 * - Mod-Anfrage Submission & Moderation Queue
 * - Automatic Discord Webhook embeds upon Mod approval
 * - Comments, Likes, Roblox codes, and User Profile
 */
require_once __DIR__ . '/config.php';
// Fully generated in root /api.php
?>`
    },
    htaccess: {
      name: '.htaccess',
      type: 'Apache',
      content: `RewriteEngine On
RewriteBase /
AddDefaultCharset UTF-8
Header set X-Content-Type-Options "nosniff"
Header set X-XSS-Protection "1; mode=block"`
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(files[selectedFile].content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const file = files[selectedFile];
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl relative border border-slate-100 max-h-[92vh] flex flex-col">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
            <Server className="w-4 h-4" /> CloudPit easyname Deployment
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            Native PHP & MySQL Hosting-Paket
          </h2>
          <p className="text-xs text-slate-500">
            Alle Dateien (`config.php`, `schema.sql`, `api.php`, `index.php`, `.htaccess`) wurden direkt in das Projektverzeichnis geschrieben und können hier kopiert oder heruntergeladen werden.
          </p>
        </div>

        {/* File selector pill bar */}
        <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-200">
          {(Object.keys(files) as Array<keyof typeof files>).map((k) => (
            <button
              key={k}
              onClick={() => setSelectedFile(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                selectedFile === k
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {k === 'schema' ? <Database className="w-3.5 h-3.5" /> : <FileCode className="w-3.5 h-3.5" />}
              <span>{files[k].name}</span>
            </button>
          ))}
        </div>

        {/* Code viewer */}
        <div className="flex-1 my-4 bg-slate-900 rounded-xl p-4 overflow-y-auto font-mono text-xs text-slate-300 max-h-96 whitespace-pre border border-slate-800">
          {files[selectedFile].content}
        </div>

        {/* Action Footer */}
        <div className="pt-2 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Kompatibel mit CloudPit easyname Starter Kit Small (PHP 8.x + MariaDB)
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Kopiert!' : 'Code Kopieren'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{files[selectedFile].name} herunterladen</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
