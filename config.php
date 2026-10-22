<?php
/**
 * GAMERGRID - Configuration & Core Helper Functions
 * 
 * Optimized for CloudPit easyname Shared Hosting (Starter Kit Small, PHP 8.x + MySQL/MariaDB)
 * Store sensitive production credentials here or pass via Apache SetEnv / .env file.
 */

// Enable session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// --------------------------------------------------------------------------
// 1. APPLICATION & DOMAIN CONFIGURATION
// --------------------------------------------------------------------------
define('APP_NAME', 'GAMERGRID');
define('APP_TAGLINE', 'LS25 Mods & Roblox Codes Portal');
define('APP_URL', isset($_SERVER['HTTP_HOST']) ? ((isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') ? 'https://' : 'http://') . $_SERVER['HTTP_HOST'] : 'http://mods.kiblox.at');
define('COMMUNITY_FORUM_URL', 'https://discord.gg/gamergrid'); // External Forum / Discord community
define('VIP_URL', 'https://patreon.com/gamergrid');           // External VIP / Supporter page

// --------------------------------------------------------------------------
// 2. CLOUDPIT EASYNAME MYSQL 8.0 KONFIGURATION
// --------------------------------------------------------------------------
// Deine hinterlegten CloudPit easyname Zugangsdaten:
define('DB_TYPE', 'mysql');
define('DB_HOST', '127.0.0.1');              // CloudPit easyname MySQL Host
define('DB_PORT', 3307);                     // CloudPit easyname MySQL Port (3307)
define('DB_NAME', 'h112504_gamegrid');       // Deine easyname Datenbank
define('DB_USER', 'h112504_gamegrid');       // Dein easyname Datenbank-Benutzer
define('DB_PASS', getenv('DB_PASS') ?: 'DEIN_EASYNAME_PASSWORT'); // Trage hier dein easyname DB-Passwort ein!
define('DB_CHARSET', 'utf8mb4');

/**
 * Check if target database is PostgreSQL (immer false, da reines CloudPit MySQL verwendet wird)
 */
function isPgsql(): bool {
    return false;
}

/**
 * Get PDO Database Connection Singleton (Supabase PostgreSQL or MySQL)
 */
function getDB(): PDO {
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }

    $isPg = isPgsql();
    $dbUrl = DATABASE_URL;

    if ($isPg) {
        // PostgreSQL / Supabase Connection
        if (!extension_loaded('pdo_pgsql')) {
            $msg = "PHP-Erweiterung 'pdo_pgsql' ist auf deinem Webspace nicht aktiviert. Bitte aktiviere 'pdo_pgsql' im CloudPit easyname Control Panel unter PHP-Einstellungen / PHP-Erweiterungen.";
            error_log("[GAMERGRID SUPABASE ERROR] " . $msg);
            if (strpos($_SERVER['REQUEST_URI'] ?? '', 'api.php') !== false) {
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'error' => $msg,
                    'is_supabase' => true,
                    'hint' => 'Supabase.com verwendet PostgreSQL. Aktiviere pdo_pgsql in PHP.'
                ], JSON_UNESCAPED_UNICODE);
                exit;
            }
            die($msg);
        }

        if (!empty($dbUrl)) {
            $parts = parse_url($dbUrl);
            $host = $parts['host'] ?? 'localhost';
            $port = $parts['port'] ?? 6543;
            $dbName = ltrim($parts['path'] ?? 'postgres', '/');
            $user = $parts['user'] ?? 'postgres';
            $pass = isset($parts['pass']) ? urldecode($parts['pass']) : '';
        } else {
            $host = DB_HOST !== 'localhost' ? DB_HOST : 'aws-0-eu-central-1.pooler.supabase.com';
            $port = DB_PORT ?: 6543;
            $dbName = DB_NAME ?: 'postgres';
            $user = DB_USER ?: 'postgres';
            $pass = DB_PASS;
        }

        $dsn = "pgsql:host={$host};port={$port};dbname={$dbName};sslmode=require";
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];
    } else {
        // MySQL 8.0 / MariaDB (CloudPit easyname 127.0.0.1:3307)
        $host = DB_HOST;
        $port = (int)(DB_PORT ?: 3307);
        $dbName = DB_NAME;
        $user = DB_USER;
        $pass = DB_PASS;
        $charset = DB_CHARSET;

        $dsn = "mysql:host={$host};port={$port};dbname={$dbName};charset={$charset}";
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES {$charset}",
        ];
    }

    try {
        $pdo = new PDO($dsn, $user, $pass, $options);
    } catch (PDOException $e) {
        $maskedUser = strlen($user) > 3 ? substr($user, 0, 3) . '***' : '***';
        $errorMsg = "Verbindung zu CloudPit easyname MySQL fehlgeschlagen [Host: {$host}:{$port}, DB: {$dbName}, User: {$maskedUser}]: " . $e->getMessage();
        error_log("[GAMERGRID DB ERROR] " . $errorMsg);

        if (strpos($_SERVER['REQUEST_URI'] ?? '', 'api.php') !== false) {
            http_response_code(500);
            echo json_encode([
                'success' => false, 
                'error' => $errorMsg,
                'db_host' => $host,
                'db_port' => $port,
                'db_name' => $dbName,
                'solution' => 'Prüfe das Passwort DB_PASS in config.php. Host ist 127.0.0.1, Port 3307, Datenbank/User h112504_gamegrid.'
            ], JSON_UNESCAPED_UNICODE);
            exit;
        }
        die("Database Connection Error: " . htmlspecialchars($errorMsg));
    }

    return $pdo;
}

/**
 * Get last inserted ID cross-compatible with PostgreSQL (Supabase) and MySQL
 */
function getLastInsertId(PDO $db, string $table): int {
    if (isPgsql()) {
        try {
            return (int)$db->lastInsertId("{$table}_id_seq");
        } catch (Exception $e) {
            return (int)$db->query("SELECT MAX(id) FROM {$table}")->fetchColumn();
        }
    }
    return (int)$db->lastInsertId();
}

// --------------------------------------------------------------------------
// --------------------------------------------------------------------------
// 3. BREVO EMAIL INTEGRATION (SMTP RELAY & REST API)
// --------------------------------------------------------------------------
define('BREVO_SMTP_HOST', 'smtp-relay.brevo.com');
define('BREVO_SMTP_PORT', 587);
define('BREVO_SMTP_USER', 'b8c4af001@smtp-brevo.com');
define('BREVO_SMTP_PASSWORD', getenv('BREVO_SMTP_PASSWORD') ?: 'DEIN_BREVO_SMTP_PASSWORT'); // Trage hier deinen Brevo SMTP-Key ein

define('BREVO_SENDER_EMAIL', 'noreply@mods.kiblox.at');
define('BREVO_SENDER_NAME', 'GAMERGRID Portal');
define('BREVO_API_KEY', getenv('BREVO_API_KEY') ?: 'xkeysib-your-brevo-api-key-here');

/**
 * Send Transactional Email via Brevo SMTP Relay (Port 587 TLS)
 */
function sendBrevoSmtpEmail(string $toEmail, string $toName, string $subject, string $htmlContent): array {
    if (empty(BREVO_SMTP_PASSWORD) || BREVO_SMTP_PASSWORD === 'DEIN_BREVO_SMTP_PASSWORT') {
        error_log("[BREVO MOCK] Kein Brevo SMTP-Passwort gesetzt. Simuliere Versand an {$toEmail}.");
        return [
            'success' => true,
            'mock' => true,
            'smtp_user' => BREVO_SMTP_USER,
            'message' => 'Simulierter Versand: Bitte trage BREVO_SMTP_PASSWORD in config.php ein.'
        ];
    }

    try {
        $timeout = 15;
        $socket = @fsockopen(BREVO_SMTP_HOST, BREVO_SMTP_PORT, $errno, $errstr, $timeout);
        if (!$socket) {
            throw new Exception("SMTP-Verbindung zu " . BREVO_SMTP_HOST . ":" . BREVO_SMTP_PORT . " fehlgeschlagen: $errstr ($errno)");
        }

        $getResponse = function() use ($socket) {
            $data = '';
            while ($str = fgets($socket, 515)) {
                $data .= $str;
                if (substr($str, 3, 1) === ' ') break;
            }
            return $data;
        };

        $sendCommand = function($cmd) use ($socket, $getResponse) {
            fputs($socket, $cmd . "\r\n");
            return $getResponse();
        };

        $resGreeting = $getResponse();
        $sendCommand("EHLO mods.kiblox.at");
        $resStart = $sendCommand("STARTTLS");

        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            throw new Exception("TLS-Verschlüsselung mit Brevo SMTP fehlgeschlagen.");
        }

        $sendCommand("EHLO mods.kiblox.at");

        // AUTH LOGIN
        $sendCommand("AUTH LOGIN");
        $sendCommand(base64_encode(BREVO_SMTP_USER));
        $authRes = $sendCommand(base64_encode(BREVO_SMTP_PASSWORD));

        if (substr($authRes, 0, 3) !== '235') {
            throw new Exception("Brevo Authentifizierung abgelehnt (" . trim($authRes) . "). Bitte prüfe das SMTP-Passwort.");
        }

        $sendCommand("MAIL FROM: <" . BREVO_SENDER_EMAIL . ">");
        $sendCommand("RCPT TO: <" . $toEmail . ">");
        $sendCommand("DATA");

        // MIME Headers & Body
        $headers  = "MIME-Version: 1.0\r\n";
        $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
        $headers .= "From: =?UTF-8?B?" . base64_encode(BREVO_SENDER_NAME) . "?= <" . BREVO_SENDER_EMAIL . ">\r\n";
        $headers .= "To: =?UTF-8?B?" . base64_encode($toName ?: 'GAMERGRID User') . "?= <" . $toEmail . ">\r\n";
        $headers .= "Subject: =?UTF-8?B?" . base64_encode($subject) . "?=\r\n";
        $headers .= "Date: " . date('r') . "\r\n";

        $mailData = $headers . "\r\n" . $htmlContent . "\r\n.\r\n";
        fputs($socket, $mailData);
        $dataRes = $getResponse();
        $sendCommand("QUIT");
        fclose($socket);

        return [
            'success' => true, 
            'smtp' => true, 
            'response' => trim($dataRes), 
            'message' => "E-Mail erfolgreich via Brevo SMTP an {$toEmail} gesendet!"
        ];
    } catch (Exception $e) {
        error_log("[BREVO SMTP ERROR] " . $e->getMessage());
        return [
            'success' => false,
            'smtp' => true,
            'error' => $e->getMessage(),
            'message' => 'Brevo SMTP-Fehler: ' . $e->getMessage()
        ];
    }
}

/**
 * Send Transactional Email (automatisch Brevo SMTP oder Fallback)
 */
function sendBrevoEmail(string $toEmail, string $toName, string $subject, string $htmlContent): array {
    // 1. Wenn Brevo SMTP Passwort vorhanden ist, immer direkt echtes SMTP nutzen
    if (!empty(BREVO_SMTP_PASSWORD) && BREVO_SMTP_PASSWORD !== 'DEIN_BREVO_SMTP_PASSWORT') {
        return sendBrevoSmtpEmail($toEmail, $toName, $subject, $htmlContent);
    }
    if (BREVO_API_KEY === 'xkeysib-your-brevo-api-key-here' || empty(BREVO_API_KEY)) {
        // Mock fallback mode for testing without real Brevo key
        error_log("[BREVO MOCK] Sending to {$toEmail} with subject '{$subject}' via " . BREVO_SMTP_USER);
        return [
            'success' => true,
            'mock' => true,
            'smtp_user' => BREVO_SMTP_USER,
            'message' => 'Simulated Brevo delivery (Credentials configured in .env / config.php)'
        ];
    }

    $url = 'https://api.brevo.com/v3/smtp/email';
    $payload = [
        'sender' => [
            'name' => BREVO_SENDER_NAME,
            'email' => BREVO_SENDER_EMAIL
        ],
        'to' => [
            [
                'email' => $toEmail,
                'name' => $toName ?: 'GAMERGRID User'
            ]
        ],
        'subject' => $subject,
        'htmlContent' => $htmlContent
    ];

    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'accept: application/json',
        'api-key: ' . BREVO_API_KEY,
        'content-type: application/json'
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);

    if ($curlError) {
        error_log("[BREVO ERROR] cURL failed: " . $curlError);
        return ['success' => false, 'error' => $curlError];
    }

    $result = json_decode($response, true);
    if ($httpCode >= 200 && $httpCode < 300) {
        return ['success' => true, 'messageId' => $result['messageId'] ?? null];
    }

    error_log("[BREVO ERROR] HTTP {$httpCode}: " . $response);
    return ['success' => false, 'error' => $result['message'] ?? 'Brevo API error (' . $httpCode . ')'];
}

// --------------------------------------------------------------------------
// 4. DISCORD WEBHOOK INTEGRATION (Instant Mod Announcement)
// --------------------------------------------------------------------------
define('DISCORD_WEBHOOK_URL', getenv('DISCORD_WEBHOOK_URL') ?: 'https://discord.com/api/webhooks/your/webhook/url');

/**
 * Dispatch an announcement embed to Discord Webhook
 *
 * @param string $title Title of the embed
 * @param string $description Description
 * @param string $modUrl Link to view mod
 * @param array $fields Key-value pairs for fields
 * @param string|null $imageUrl Thumbnail/banner image
 * @param int $color Decimal color (Default LS25 Green: 0x16a34a)
 * @return array
 */
function sendDiscordWebhook(
    string $title, 
    string $description, 
    string $modUrl, 
    array $fields = [], 
    ?string $imageUrl = null, 
    int $color = 0x16a34a
): array {
    if (strpos(DISCORD_WEBHOOK_URL, 'your/webhook/url') !== false || empty(DISCORD_WEBHOOK_URL)) {
        error_log("[DISCORD WEBHOOK MOCK] Would post '{$title}' to Discord channel");
        return ['success' => true, 'mock' => true];
    }

    $embed = [
        'title' => $title,
        'description' => $description,
        'url' => $modUrl,
        'color' => $color,
        'timestamp' => date('c'),
        'footer' => [
            'text' => 'GAMERGRID · LS25 Mods Portal',
            'icon_url' => APP_URL . '/favicon.ico'
        ]
    ];

    if (!empty($fields)) {
        $embed['fields'] = $fields;
    }

    if ($imageUrl) {
        $embed['image'] = ['url' => $imageUrl];
    }

    $payload = [
        'username' => 'GAMERGRID Bot',
        'avatar_url' => 'https://api.dicebear.com/7.x/bottts/svg?seed=GAMERGRID',
        'embeds' => [$embed]
    ];

    $ch = curl_init(DISCORD_WEBHOOK_URL);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
    curl_setopt($ch, CURLOPT_TIMEOUT, 6);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return [
        'success' => ($httpCode >= 200 && $httpCode < 300),
        'httpCode' => $httpCode,
        'response' => $response
    ];
}

// --------------------------------------------------------------------------
// 5. OAUTH CONFIGURATION (Discord & Google OAuth2)
// --------------------------------------------------------------------------
define('DISCORD_CLIENT_ID', getenv('DISCORD_CLIENT_ID') ?: '');
define('DISCORD_CLIENT_SECRET', getenv('DISCORD_CLIENT_SECRET') ?: '');
define('DISCORD_REDIRECT_URI', APP_URL . '/api.php?action=oauth_discord_callback');

define('GOOGLE_CLIENT_ID', getenv('GOOGLE_CLIENT_ID') ?: '');
define('GOOGLE_CLIENT_SECRET', getenv('GOOGLE_CLIENT_SECRET') ?: '');
define('GOOGLE_REDIRECT_URI', APP_URL . '/api.php?action=oauth_google_callback');

// --------------------------------------------------------------------------
// 6. HELPER & SECURITY FUNCTIONS
// --------------------------------------------------------------------------

/**
 * Output JSON Response and exit cleanly
 */
function jsonResponse(array $data, int $statusCode = 200): void {
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/**
 * Sanitize string input
 */
function sanitize(string $input): string {
    return htmlspecialchars(trim($input), ENT_QUOTES, 'UTF-8');
}

/**
 * Get currently authenticated session user or null
 */
function getCurrentUser(): ?array {
    if (!empty($_SESSION['user_id'])) {
        try {
            $db = getDB();
            $stmt = $db->prepare("SELECT id, username, email, is_admin, avatar_url, created_at FROM users WHERE id = ?");
            $stmt->execute([$_SESSION['user_id']]);
            $user = $stmt->fetch();
            if ($user) {
                $user['is_admin'] = (int)$user['is_admin'];
                return $user;
            }
        } catch (Exception $e) {
            error_log("[GAMERGRID AUTH] " . $e->getMessage());
        }
    }
    return null;
}

/**
 * Require logged-in user or abort with 401
 */
function requireAuth(): array {
    $user = getCurrentUser();
    if (!$user) {
        jsonResponse(['success' => false, 'error' => 'Authentifizierung erforderlich. Bitte einloggen.'], 401);
    }
    return $user;
}

/**
 * Require admin role or abort with 403
 */
function requireAdmin(): array {
    $user = requireAuth();
    if ($user['is_admin'] !== 1) {
        jsonResponse(['success' => false, 'error' => 'Zugriff verweigert: Admin-Rechte erforderlich.'], 403);
    }
    return $user;
}
