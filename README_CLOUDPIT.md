# GAMERGRID - Installation auf CloudPit easyname Webhosting
### Optimiert für CloudPit easyname Shared Hosting (Starter Kit Small, PHP 8.x + MariaDB/MySQL)

Willkommen bei **GAMERGRID**, dem modernen LS25 Mods & Roblox Codes Portal!

Dieses Paket enthält alle fertigen Skripte und Datenbankstrukturen für den sofortigen Einsatz auf deinem CloudPit easyname Hosting.

---

## 📁 Enthaltene Dateien

| Datei | Funktion |
|---|---|
| `config.php` | Zentrale Konfiguration (MySQL-Zugangsdaten, Brevo API-Schlüssel, Discord Webhook & OAuth) |
| `schema.sql` | Datenbank-Tabellen für Benutzer, Mods, Kategorien, Roblox-Codes, Kommentare & Einstellungen |
| `api.php` | Native PHP REST-API für Auth, OTP-Versand (Brevo), Mod-Moderation, Discord-Pings |
| `index.php` | Vollständiges Frontend im Ultra-Clean White Design mit Tailwind CSS, Bento-Grid & Modals |
| `.htaccess` | Apache-Konfiguration mit Gzip-Kompression, Caching und Sicherheitsheadern |

---

## 🚀 Datenbank-Optionen (Supabase oder CloudPit MySQL)

### Option A: Supabase (supabase.com - PostgreSQL)
Wenn du **Supabase** als externe Datenbank nutzt:

1. **Tabellen in Supabase anlegen:**
   - Öffne dein Projekt auf [supabase.com](https://supabase.com).
   - Klicke in der linken Seitenleiste auf **SQL Editor**.
   - Klicke auf **+ New query**, öffne die Datei `schema_supabase.sql`, kopiere den gesamten Inhalt hinein und klicke auf **Run**.
   - Alle Tabellen (`users`, `mods`, `categories`, `roblox_codes`, etc.) werden sofort erstellt.
2. **Connection String kopieren:**
   - Gehe im Supabase Dashboard auf **Project Settings** &rarr; **Database**.
   - Scrolle zu **Connection string** &rarr; Tab **URI**.
   - Wähle **Transaction** (Port `6543`) oder Session (Port `5432`).
   - Kopiere die URI (z.B. `postgresql://postgres.[REF]:[DEIN-PASSWORT]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres`).
3. **In `config.php` oder `.env` eintragen:**
   - Trage diese URI in `DATABASE_URL` ein:
     ```php
     define('DATABASE_URL', 'postgresql://postgres.[REF]:[DEIN-PASSWORT]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres');
     ```
   - *Wichtig:* In deinem CloudPit easyname PHP-Menü muss die Erweiterung `pdo_pgsql` aktiviert sein.

---

## 🚀 CloudPit easyname MySQL 8.0 Konfiguration (mods.kiblox.at)

Deine Datenbank und Zugangsdaten sind direkt fest in `config.php` hinterlegt:

```php
// config.php
define('APP_URL', 'http://mods.kiblox.at');
define('DB_TYPE', 'mysql');
define('DB_HOST', '127.0.0.1');          // CloudPit MySQL Host
define('DB_PORT', 3307);                 // CloudPit MySQL Port
define('DB_NAME', 'h112504_gamegrid');    // Datenbankname
define('DB_USER', 'h112504_gamegrid');    // Datenbankbenutzer
define('DB_PASS', 'DEIN_EASYNAME_PASSWORT'); // Trage hier dein Passwort ein!

// Brevo SMTP Relay
define('BREVO_SMTP_HOST', 'smtp-relay.brevo.com');
define('BREVO_SMTP_PORT', 587);
define('BREVO_SMTP_USER', 'b8c4af001@smtp-brevo.com');
define('BREVO_SMTP_PASSWORD', 'DEIN_BREVO_SMTP_SCHLUESSEL'); // Dein Brevo Master-Key
define('BREVO_SENDER_EMAIL', 'noreply@mods.kiblox.at');
```

### 3. Diagnose- und Test-URLs (Im Browser aufrufen):
1. **Datenbank & Tabellen prüfen:**
   `http://mods.kiblox.at/api.php?action=check_db`
   (Prüft 127.0.0.1:3307, alle 7 Tabellen und den Admin-Account)
2. **Brevo E-Mail & OTP testen:**
   `http://mods.kiblox.at/api.php?action=test_email&to=deine-email@example.com`
   (Sendet sofort eine Test-Mail mit 6-stelligem Code via Brevo SMTP Port 587)
3. **Admin Login:**
   E-Mail: `admin@gamergrid.de`
   Passwort: `admin123`

### 4. Dateien per FTP auf den Webspace hochladen
1. Verbinde dich per FTP (z.B. FileZilla oder WinSCP) mit deinen CloudPit easyname FTP-Zugangsdaten.
2. Öffne den Ordner `public_html` (oder `httpdocs` / `www`).
3. Lade alle Dateien hoch:
   - `config.php`
   - `api.php`
   - `index.php`
   - `.htaccess`
4. Rufe deine Domain im Browser auf (z.B. `https://deine-domain.de`).

---

## ⚡ Enthaltene Features & Workflows

1. **2-Faktor Brevo E-Mail OTP Registrierung:**
   - Besucher gibt E-Mail ein &rarr; Brevo API sendet 6-stelligen OTP &rarr; Eingabe des Codes & Passworts &rarr; Verifizierter Account.
2. **Mod-Anfrage & Moderationssystem:**
   - Nutzer reichen Mods ein &rarr; Status landet in `pending`.
   - Admin prüft in `adminModal` &rarr; Klick auf **Freigeben**:
     - Status wechselt auf `approved` und Mod erscheint live im Verzeichnis.
     - Brevo sendet Bestätigungs-E-Mail an den Einreicher.
     - Discord Webhook postet ein formatiertes Announcement Embed mit Bild und Downloadlink in deinen Serverkanal.
3. **Roblox Codes Manager:**
   - 1-Klick-Kopieren des Codes in die Zwischenablage.
   - Status (Aktiv / Abgelaufen) direkt im Adminbereich pflegbar.
4. **DSGVO Cookie Consent Banner:**
   - Entspricht den europäischen Datenschutzanforderungen.
