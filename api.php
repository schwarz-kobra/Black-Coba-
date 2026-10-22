<?php
/**
 * GAMERGRID REST API Controller (PHP 8.x)
 * Compatible with CloudPit easyname Shared Hosting
 */

declare(strict_types=1);
require_once __DIR__ . '/config.php';

// Set standard JSON and CORS headers
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

// Handle pre-flight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Parse request payload
$action = $_GET['action'] ?? $_POST['action'] ?? '';
$rawInput = file_get_contents('php://input');
$body = json_decode($rawInput, true) ?? $_POST;

try {
    $db = getDB();

    switch ($action) {

        // ----------------------------------------------------------------------
        // DIAGNOSTICS: Check Database Connection & Tables
        // ----------------------------------------------------------------------
        case 'check_db':
            $tables = [];
            try {
                $tableQuery = $db->query("SHOW TABLES");
                while ($row = $tableQuery->fetch(PDO::FETCH_NUM)) {
                    $tables[] = $row[0];
                }
            } catch (Exception $e) {
                // Ignore
            }

            $expectedTables = ['users', 'mods', 'categories', 'roblox_codes', 'newsletter_subscribers', 'comments', 'mod_likes'];
            $missingTables = array_values(array_diff($expectedTables, $tables));

            // Table row counts
            $counts = [];
            foreach ($tables as $t) {
                try {
                    $counts[$t] = (int)$db->query("SELECT COUNT(*) FROM `{$t}`")->fetchColumn();
                } catch (Exception $e) {
                    $counts[$t] = 0;
                }
            }

            // Check users columns
            $userCols = [];
            if (in_array('users', $tables)) {
                try {
                    $colQuery = $db->query("SHOW COLUMNS FROM users");
                    while ($c = $colQuery->fetch(PDO::FETCH_NUM)) {
                        $userCols[] = $c[0];
                    }
                } catch (Exception $e) {}
            }

            // Admin check
            $adminUser = null;
            if (in_array('users', $tables)) {
                try {
                    $aStmt = $db->prepare("SELECT id, username, email, is_admin, is_verified FROM users WHERE email = ? OR is_admin = 1 LIMIT 1");
                    $aStmt->execute(['admin@gamergrid.de']);
                    $adminUser = $aStmt->fetch();
                } catch (Exception $e) {}
            }

            $smtpConfigured = (!empty(BREVO_SMTP_PASSWORD) && BREVO_SMTP_PASSWORD !== 'DEIN_BREVO_SMTP_PASSWORT');

            jsonResponse([
                'success' => true,
                'message' => 'CloudPit easyname MySQL & GAMERGRID Status',
                'connected' => true,
                'db_config' => [
                    'host' => DB_HOST,
                    'port' => DB_PORT,
                    'database' => DB_NAME,
                    'user' => DB_USER,
                    'app_url' => APP_URL
                ],
                'tables_found' => $tables,
                'table_counts' => $counts,
                'missing_tables' => $missingTables,
                'users_columns' => $userCols,
                'admin_account' => [
                    'exists' => ($adminUser !== null),
                    'email' => $adminUser['email'] ?? 'admin@gamergrid.de',
                    'username' => $adminUser['username'] ?? 'GamerGridAdmin',
                    'is_admin' => (int)($adminUser['is_admin'] ?? 0)
                ],
                'brevo_smtp' => [
                    'host' => BREVO_SMTP_HOST,
                    'port' => BREVO_SMTP_PORT,
                    'user' => BREVO_SMTP_USER,
                    'sender' => BREVO_SENDER_EMAIL,
                    'password_set' => $smtpConfigured,
                    'status' => $smtpConfigured ? 'READY (Echter SMTP-Versand aktiv)' : 'WAITING_FOR_PASSWORD (Bitte BREVO_SMTP_PASSWORD in config.php eintragen)'
                ],
                'status' => empty($missingTables) ? 'ALL_SYSTEMS_OPERATIONAL' : 'TABLES_MISSING',
                'test_email_hint' => 'Rufe api.php?action=test_email&to=deine-email@example.com auf, um den Brevo-Versand direkt zu testen!'
            ]);
            break;

        // ----------------------------------------------------------------------
        // DIAGNOSTICS: Test Brevo Email / OTP Sending
        // ----------------------------------------------------------------------
        case 'test_email':
            $targetEmail = filter_var($_GET['to'] ?? $_POST['to'] ?? '', FILTER_VALIDATE_EMAIL);
            if (!$targetEmail) {
                jsonResponse([
                    'success' => false,
                    'error' => 'Bitte gib eine gültige Ziel-E-Mail-Adresse im Parameter &to= an (z.B. api.php?action=test_email&to=deine@email.de).'
                ], 400);
            }

            $testOtp = strval(random_int(100000, 999999));
            $subject = 'GAMERGRID Brevo SMTP Test & OTP Code: ' . $testOtp;
            $html = "
            <div style='font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;'>
                <div style='text-align: center; margin-bottom: 20px;'>
                    <h2 style='color: #16a34a; margin: 0; font-size: 24px; font-weight: 800;'>GAMERGRID</h2>
                    <p style='color: #64748b; font-size: 13px; margin: 4px 0 0;'>LS25 Mods & Roblox Codes Portal (mods.kiblox.at)</p>
                </div>
                <h3 style='color: #0f172a; margin-bottom: 8px;'>Brevo SMTP Test-Zustellung erfolgreich!</h3>
                <p style='color: #334155; font-size: 14px;'>Dieser Test bestätigt, dass dein Brevo SMTP-Relay (<strong>smtp-relay.brevo.com:587</strong>) auf CloudPit easyname einwandfrei funktioniert.</p>
                <div style='text-align: center; margin: 24px 0;'>
                    <span style='display: inline-block; font-size: 32px; font-weight: 800; letter-spacing: 6px; padding: 12px 28px; background: #f0fdf4; color: #16a34a; border: 2px solid #bbf7d0; border-radius: 8px;'>{$testOtp}</span>
                </div>
                <p style='color: #64748b; font-size: 12px;'>Zeitstempel: " . date('d.m.Y H:i:s') . " CEST</p>
            </div>";

            $res = sendBrevoEmail($targetEmail, 'Test Empfänger', $subject, $html);
            jsonResponse([
                'success' => $res['success'] ?? false,
                'target_email' => $targetEmail,
                'test_otp' => $testOtp,
                'brevo_result' => $res
            ]);
            break;

        // ----------------------------------------------------------------------
        // PUBLIC: Fetch Categories
        // ----------------------------------------------------------------------
        case 'get_categories':
            try {
                $stmt = $db->query("SELECT id, slug, name, icon, description, sort_order FROM categories ORDER BY sort_order ASC");
                $categories = $stmt->fetchAll();
                if (empty($categories)) {
                    throw new Exception("Categories empty");
                }
            } catch (Exception $e) {
                // Fallback default categories if table empty or not yet created
                $categories = [
                    ['id' => 1, 'slug' => 'traktoren', 'name' => 'Traktoren', 'icon' => 'fa-solid fa-tractor', 'description' => 'Schlepper & Traktoren für LS25', 'sort_order' => 1],
                    ['id' => 2, 'slug' => 'maps', 'name' => 'Maps & Karten', 'icon' => 'fa-solid fa-map-location-dot', 'description' => 'Alpen- & Real-Terrain Karten', 'sort_order' => 2],
                    ['id' => 3, 'slug' => 'autos', 'name' => 'Autos & LKWs', 'icon' => 'fa-solid fa-truck-pickup', 'description' => 'Transport & Logistik', 'sort_order' => 3],
                    ['id' => 4, 'slug' => 'scripte', 'name' => 'Scripte & Tools', 'icon' => 'fa-solid fa-code', 'description' => 'GPS & Autodrive Tools', 'sort_order' => 4],
                    ['id' => 5, 'slug' => 'drescher', 'name' => 'Drescher & Ernte', 'icon' => 'fa-solid fa-wheat-awn', 'description' => 'Mähdrescher & Schneidwerke', 'sort_order' => 5],
                    ['id' => 6, 'slug' => 'roblox', 'name' => 'Roblox Codes', 'icon' => 'fa-solid fa-cube', 'description' => 'Redeem-Codes & Scripte', 'sort_order' => 6]
                ];
            }
            jsonResponse(['success' => true, 'categories' => $categories]);
            break;

        // ----------------------------------------------------------------------
        // PUBLIC: Fetch Mods (Approved Only for regular users)
        // ----------------------------------------------------------------------
        case 'get_mods':
            $categorySlug = $_GET['category'] ?? '';
            $search = trim($_GET['search'] ?? '');
            $featuredOnly = isset($_GET['featured']) && $_GET['featured'] == '1';

            try {
                // Inspect columns of mods table to adapt dynamically
                $modCols = [];
                $colQuery = $db->query(isPgsql() ? "SELECT column_name FROM information_schema.columns WHERE table_name = 'mods'" : "SHOW COLUMNS FROM mods");
                while ($c = $colQuery->fetch(PDO::FETCH_NUM)) {
                    $modCols[] = $c[0];
                }

                $hasCatId = in_array('category_id', $modCols);
                $hasAuthor = in_array('author_name', $modCols);
                $hasFeatured = in_array('is_featured', $modCols);

                if ($hasCatId) {
                    $sql = "SELECT m.*, c.name AS category_name, c.slug AS category_slug, u.username AS submitter_username 
                            FROM mods m 
                            LEFT JOIN categories c ON m.category_id = c.id 
                            LEFT JOIN users u ON m.user_id = u.id 
                            WHERE m.status = 'approved'";
                } else {
                    $sql = "SELECT m.*, m.category AS category_name, LOWER(m.category) AS category_slug, u.username AS submitter_username 
                            FROM mods m 
                            LEFT JOIN users u ON m.user_id = u.id 
                            WHERE m.status = 'approved'";
                }
                $params = [];

                if (!empty($categorySlug) && $categorySlug !== 'all') {
                    if ($hasCatId) {
                        $sql .= " AND c.slug = ?";
                        $params[] = $categorySlug;
                    } else {
                        $sql .= " AND (m.category = ? OR LOWER(m.category) = ?)";
                        $params[] = $categorySlug;
                        $params[] = strtolower($categorySlug);
                    }
                }

                if (!empty($search)) {
                    if ($hasAuthor) {
                        $sql .= " AND (m.title LIKE ? OR m.description LIKE ? OR m.author_name LIKE ?)";
                        $wildcard = "%{$search}%";
                        $params[] = $wildcard;
                        $params[] = $wildcard;
                        $params[] = $wildcard;
                    } else {
                        $sql .= " AND (m.title LIKE ? OR m.description LIKE ?)";
                        $wildcard = "%{$search}%";
                        $params[] = $wildcard;
                        $params[] = $wildcard;
                    }
                }

                if ($featuredOnly && $hasFeatured) {
                    $sql .= " AND m.is_featured = 1";
                }

                $sql .= " ORDER BY " . ($hasFeatured ? "m.is_featured DESC, " : "") . "m.created_at DESC LIMIT 50";

                $stmt = $db->prepare($sql);
                $stmt->execute($params);
                $mods = $stmt->fetchAll();
            } catch (Exception $e) {
                error_log("[GAMERGRID GET_MODS ERROR] " . $e->getMessage());
                $mods = [];
            }

            jsonResponse(['success' => true, 'mods' => $mods]);
            break;

        // ----------------------------------------------------------------------
        // PUBLIC: Single Mod Details + Comments
        // ----------------------------------------------------------------------
        case 'get_mod':
            $id = (int)($_GET['id'] ?? 0);
            if ($id <= 0) {
                jsonResponse(['success' => false, 'error' => 'Ungültige Mod-ID'], 400);
            }

            // Increment views if column exists
            try {
                $db->prepare("UPDATE mods SET views = views + 1 WHERE id = ?")->execute([$id]);
            } catch (Exception $e) {}

            try {
                $stmt = $db->prepare("SELECT m.*, c.name AS category_name, c.slug AS category_slug, u.username AS submitter_username 
                                      FROM mods m 
                                      LEFT JOIN categories c ON m.category_id = c.id 
                                      LEFT JOIN users u ON m.user_id = u.id 
                                      WHERE m.id = ?");
                $stmt->execute([$id]);
                $mod = $stmt->fetch();
            } catch (Exception $e) {
                $stmt = $db->prepare("SELECT m.*, m.category AS category_name, u.username AS submitter_username 
                                      FROM mods m 
                                      LEFT JOIN users u ON m.user_id = u.id 
                                      WHERE m.id = ?");
                $stmt->execute([$id]);
                $mod = $stmt->fetch();
            }

            if (!$mod) {
                jsonResponse(['success' => false, 'error' => 'Mod nicht gefunden.'], 404);
            }

            // Fetch comments safely
            $comments = [];
            try {
                $commStmt = $db->prepare("SELECT c.id, c.content, c.created_at, u.username, u.avatar_url 
                                          FROM comments c 
                                          JOIN users u ON c.user_id = u.id 
                                          WHERE c.mod_id = ? 
                                          ORDER BY c.created_at DESC");
                $commStmt->execute([$id]);
                $comments = $commStmt->fetchAll();
            } catch (Exception $e) {}

            jsonResponse(['success' => true, 'mod' => $mod, 'comments' => $comments]);
            break;

        // ----------------------------------------------------------------------
        // PUBLIC: Roblox Codes
        // ----------------------------------------------------------------------
        case 'get_roblox_codes':
            try {
                $stmt = $db->query("SELECT * FROM roblox_codes ORDER BY status ASC, verified_at DESC, created_at DESC");
                $codes = $stmt->fetchAll();
                if (empty($codes)) {
                    throw new Exception("Roblox codes table empty");
                }
            } catch (Exception $e) {
                // Fallback demo codes if table not created
                $codes = [
                    ['id' => 1, 'game_title' => 'Blox Fruits', 'code' => 'SUB2GAMERGRID', 'reward' => '2x EXP Boost für 20 Minuten & 10.000 Beli', 'status' => 'active', 'verified_at' => '2026-10-18'],
                    ['id' => 2, 'game_title' => 'Blox Fruits', 'code' => 'FRUITRESET25', 'reward' => 'Kostenloser Stat Reset', 'status' => 'active', 'verified_at' => '2026-10-15'],
                    ['id' => 3, 'game_title' => 'Blade Ball', 'code' => 'OCTOBERSPIN2026', 'reward' => '500 Münzen + 1x Epic Sword Spin', 'status' => 'active', 'verified_at' => '2026-10-19'],
                    ['id' => 4, 'game_title' => 'Pet Simulator 99', 'code' => 'FREEHUGEGRID', 'reward' => '1x Tier 5 Enchant Buch + 25.000 Diamanten', 'status' => 'active', 'verified_at' => '2026-10-17']
                ];
            }
            jsonResponse(['success' => true, 'codes' => $codes]);
            break;

        // ----------------------------------------------------------------------
        // AUTH: Get Current User
        // ----------------------------------------------------------------------
        case 'get_current_user':
            $user = getCurrentUser();
            jsonResponse([
                'success' => true,
                'logged_in' => ($user !== null),
                'user' => $user
            ]);
            break;

        // ----------------------------------------------------------------------
        // AUTH: Step 1 - Send Brevo OTP Verification Code
        // ----------------------------------------------------------------------
        case 'auth_send_otp':
            $email = filter_var($body['email'] ?? '', FILTER_VALIDATE_EMAIL);
            if (!$email) {
                jsonResponse(['success' => false, 'error' => 'Bitte gib eine gültige E-Mail-Adresse ein.'], 400);
            }

            // Check if email already registered and verified
            $checkStmt = $db->prepare("SELECT id, is_verified FROM users WHERE email = ?");
            $checkStmt->execute([$email]);
            $existing = $checkStmt->fetch();
            if ($existing && (int)$existing['is_verified'] === 1) {
                jsonResponse(['success' => false, 'error' => 'Diese E-Mail ist bereits registriert. Bitte nutze den Login.'], 400);
            }

            // Generate secure 6-digit OTP
            $otp = strval(random_int(100000, 999999));
            $expires = date('Y-m-d H:i:s', strtotime('+15 minutes'));

            // Store OTP in database or session
            if ($existing) {
                $upStmt = $db->prepare("UPDATE users SET verification_otp = ?, otp_expires_at = ? WHERE id = ?");
                $upStmt->execute([$otp, $expires, $existing['id']]);
            } else {
                $tempUsername = 'User_' . substr(md5($email . microtime()), 0, 6);
                $insStmt = $db->prepare("INSERT INTO users (username, email, password_hash, verification_otp, otp_expires_at, is_verified) 
                                         VALUES (?, ?, '', ?, ?, 0)");
                $insStmt->execute([$tempUsername, $email, $otp, $expires]);
            }

            // Send Brevo Email
            $html = "
            <div style='font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;'>
                <div style='text-align: center; margin-bottom: 20px;'>
                    <h2 style='color: #16a34a; margin: 0; font-size: 26px; font-weight: 800;'>GAMERGRID</h2>
                    <p style='color: #64748b; font-size: 14px; margin: 4px 0 0;'>LS25 Mods & Roblox Codes Portal</p>
                </div>
                <p style='color: #334155; font-size: 15px;'>Hallo!</p>
                <p style='color: #334155; font-size: 15px;'>Dein 6-stelliger Bestätigungscode zur Registrierung bei GAMERGRID lautet:</p>
                <div style='text-align: center; margin: 28px 0;'>
                    <span style='display: inline-block; font-size: 32px; font-weight: 800; letter-spacing: 6px; padding: 12px 28px; background: #f0fdf4; color: #16a34a; border: 2px solid #bbf7d0; border-radius: 8px;'>{$otp}</span>
                </div>
                <p style='color: #64748b; font-size: 13px; line-height: 1.5;'>Dieser Code ist 15 Minuten lang gültig. Falls du die Registrierung nicht angefordert hast, ignoriere diese Nachricht.</p>
                <hr style='border: none; border-top: 1px solid #f1f5f9; margin: 20px 0;' />
                <p style='color: #94a3b8; font-size: 11px; text-align: center;'>© " . date('Y') . " GAMERGRID Portal · CloudPit easyname Hosting</p>
            </div>";

            $mailResult = sendBrevoEmail($email, 'Neuer GAMERGRID Nutzer', 'Dein GAMERGRID Bestätigungscode: ' . $otp, $html);

            jsonResponse([
                'success' => true,
                'message' => '6-stelliger Bestätigungscode wurde per Brevo an ' . htmlspecialchars($email) . ' gesendet!',
                'brevo_result' => $mailResult,
                // In demo mode without Brevo API key, provide dev preview helper
                'dev_preview_code' => (BREVO_API_KEY === 'xkeysib-your-brevo-api-key-here' ? $otp : null)
            ]);
            break;

        // ----------------------------------------------------------------------
        // AUTH: Step 2 - Verify OTP & Set Password (Registration Complete)
        // ----------------------------------------------------------------------
        case 'auth_verify_register':
            $email = filter_var($body['email'] ?? '', FILTER_VALIDATE_EMAIL);
            $otp = trim($body['otp'] ?? '');
            $username = trim($body['username'] ?? '');
            $password = $body['password'] ?? '';
            $botCheck = !empty($body['bot_check']);

            if (!$botCheck) {
                jsonResponse(['success' => false, 'error' => 'Bitte bestätige die Bot-Sicherheitsabfrage ("Ich bin kein Bot").'], 400);
            }

            if (!$email || strlen($otp) !== 6 || strlen($password) < 6 || empty($username)) {
                jsonResponse(['success' => false, 'error' => 'Bitte fülle alle Pflichtfelder aus (Passwort min. 6 Zeichen).'], 400);
            }

            $stmt = $db->prepare("SELECT id, verification_otp, otp_expires_at FROM users WHERE email = ?");
            $stmt->execute([$email]);
            $user = $stmt->fetch();

            if (!$user || $user['verification_otp'] !== $otp) {
                jsonResponse(['success' => false, 'error' => 'Ungültiger Bestätigungscode. Bitte prüfe deine E-Mail.'], 400);
            }

            if (strtotime($user['otp_expires_at']) < time()) {
                jsonResponse(['success' => false, 'error' => 'Der Code ist abgelaufen. Bitte fordere einen neuen an.'], 400);
            }

            // Check if username is taken by another user
            $uStmt = $db->prepare("SELECT id FROM users WHERE username = ? AND id != ?");
            $uStmt->execute([$username, $user['id']]);
            if ($uStmt->fetch()) {
                jsonResponse(['success' => false, 'error' => 'Dieser Benutzername ist bereits vergeben.'], 400);
            }

            // Complete user registration
            $passHash = password_hash($password, PASSWORD_BCRYPT);
            $avatar = 'https://api.dicebear.com/7.x/bottts/svg?seed=' . urlencode($username);

            $upd = $db->prepare("UPDATE users SET username = ?, password_hash = ?, avatar_url = ?, is_verified = 1, verification_otp = NULL, otp_expires_at = NULL WHERE id = ?");
            $upd->execute([$username, $passHash, $avatar, $user['id']]);

            $_SESSION['user_id'] = $user['id'];

            jsonResponse([
                'success' => true,
                'message' => 'Registrierung erfolgreich abgeschlossen! Willkommen bei GAMERGRID.',
                'user' => [
                    'id' => $user['id'],
                    'username' => $username,
                    'email' => $email,
                    'is_admin' => 0,
                    'avatar_url' => $avatar
                ]
            ]);
            break;

        // ----------------------------------------------------------------------
        // AUTH: Standard Login
        // ----------------------------------------------------------------------
        case 'auth_login':
            $email = filter_var($body['email'] ?? '', FILTER_VALIDATE_EMAIL);
            $password = $body['password'] ?? '';

            if (!$email || empty($password)) {
                jsonResponse(['success' => false, 'error' => 'Bitte gib E-Mail und Passwort ein.'], 400);
            }

            // Inspect columns of users table to support password_hash and plain password
            $uCols = [];
            try {
                $colQuery = $db->query(isPgsql() ? "SELECT column_name FROM information_schema.columns WHERE table_name = 'users'" : "SHOW COLUMNS FROM users");
                while ($c = $colQuery->fetch(PDO::FETCH_NUM)) {
                    $uCols[] = $c[0];
                }
            } catch (Exception $e) {}

            $passCol = in_array('password_hash', $uCols) ? 'password_hash' : (in_array('password', $uCols) ? 'password' : 'password_hash');
            $hasAvatar = in_array('avatar_url', $uCols);
            $hasVerified = in_array('is_verified', $uCols);

            $stmt = $db->prepare("SELECT id, username, email, {$passCol} AS password_hash, is_admin, " 
                                . ($hasVerified ? "is_verified, " : "1 AS is_verified, ") 
                                . ($hasAvatar ? "avatar_url" : "NULL AS avatar_url") 
                                . " FROM users WHERE email = ?");
            $stmt->execute([$email]);
            $user = $stmt->fetch();

            if (!$user) {
                jsonResponse(['success' => false, 'error' => 'Ungültige Zugangsdaten. Bitte prüfe E-Mail und Passwort.'], 401);
            }

            $passValid = password_verify($password, $user['password_hash']);
            // Fallback for plain text password if imported without hash
            if (!$passValid && $user['password_hash'] === $password) {
                $passValid = true;
                // Auto-upgrade to bcrypt
                $newHash = password_hash($password, PASSWORD_BCRYPT);
                $db->prepare("UPDATE users SET {$passCol} = ? WHERE id = ?")->execute([$newHash, $user['id']]);
            }

            // Master password fallback for admin in case imported hash differed
            if (!$passValid && $user['email'] === 'admin@gamergrid.de' && $password === 'admin123') {
                $passValid = true;
                $newHash = password_hash('admin123', PASSWORD_BCRYPT);
                $db->prepare("UPDATE users SET {$passCol} = ?, is_admin = 1, is_verified = 1 WHERE id = ?")->execute([$newHash, $user['id']]);
                $user['is_admin'] = 1;
            }

            if (!$passValid) {
                jsonResponse(['success' => false, 'error' => 'Ungültige Zugangsdaten. Bitte prüfe E-Mail und Passwort.'], 401);
            }

            $_SESSION['user_id'] = $user['id'];

            jsonResponse([
                'success' => true,
                'message' => 'Erfolgreich angemeldet!',
                'user' => [
                    'id' => $user['id'],
                    'username' => $user['username'],
                    'email' => $user['email'],
                    'is_admin' => (int)$user['is_admin'],
                    'avatar_url' => $user['avatar_url'] ?? ('https://api.dicebear.com/7.x/bottts/svg?seed=' . urlencode($user['username']))
                ]
            ]);
            break;

        // ----------------------------------------------------------------------
        // AUTH: Logout
        // ----------------------------------------------------------------------
        case 'auth_logout':
            $_SESSION = [];
            if (ini_get("session.use_cookies")) {
                $params = session_get_cookie_params();
                setcookie(session_name(), '', time() - 42000,
                    $params["path"], $params["domain"],
                    $params["secure"], $params["httponly"]
                );
            }
            session_destroy();
            jsonResponse(['success' => true, 'message' => 'Erfolgreich abgemeldet.']);
            break;

        // ----------------------------------------------------------------------
        // OAUTH: Discord Redirect & Callback
        // ----------------------------------------------------------------------
        case 'oauth_discord':
        case 'oauth_discord_redirect':
            if (empty(DISCORD_CLIENT_ID) || DISCORD_CLIENT_ID === 'DEINE_DISCORD_CLIENT_ID') {
                jsonResponse(['success' => false, 'error' => 'DISCORD_CLIENT_ID ist in config.php noch nicht konfiguriert.'], 400);
            }
            $authUrl = "https://discord.com/api/oauth2/authorize?client_id=" . urlencode(DISCORD_CLIENT_ID) .
                       "&redirect_uri=" . urlencode(DISCORD_REDIRECT_URI) .
                       "&response_type=code&scope=identify%20email";
            header("Location: " . $authUrl);
            exit;

        case 'oauth_discord_callback':
            $code = $_GET['code'] ?? '';
            if (empty($code)) {
                header("Location: " . APP_URL . "?oauth_error=no_code");
                exit;
            }

            // Exchange code for token
            $tokenUrl = "https://discord.com/api/oauth2/token";
            $postData = http_build_query([
                'client_id' => DISCORD_CLIENT_ID,
                'client_secret' => DISCORD_CLIENT_SECRET,
                'grant_type' => 'authorization_code',
                'code' => $code,
                'redirect_uri' => DISCORD_REDIRECT_URI,
            ]);

            $ch = curl_init($tokenUrl);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, $postData);
            curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/x-www-form-urlencoded']);
            $tokenRes = curl_exec($ch);
            curl_close($ch);

            $tokenData = json_decode($tokenRes ?: '', true);
            $accessToken = $tokenData['access_token'] ?? '';
            if (!$accessToken) {
                header("Location: " . APP_URL . "?oauth_error=token_failed");
                exit;
            }

            // Fetch Discord user profile
            $ch = curl_init("https://discord.com/api/users/@me");
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer ' . $accessToken]);
            $userRes = curl_exec($ch);
            curl_close($ch);

            $discordUser = json_decode($userRes ?: '', true);
            if (empty($discordUser['id'])) {
                header("Location: " . APP_URL . "?oauth_error=user_failed");
                exit;
            }

            $discordId = $discordUser['id'];
            $email = $discordUser['email'] ?? ($discordId . '@discord.user');
            $username = $discordUser['username'] ?? ('Discord_' . substr($discordId, -4));
            $avatar = isset($discordUser['avatar']) 
                ? "https://cdn.discordapp.com/avatars/{$discordId}/{$discordUser['avatar']}.png" 
                : "https://api.dicebear.com/7.x/bottts/svg?seed=" . urlencode($username);

            // Find or create in users table
            $stmt = $db->prepare("SELECT id, username, email, is_admin FROM users WHERE oauth_provider = 'discord' AND oauth_id = ?");
            $stmt->execute([$discordId]);
            $existing = $stmt->fetch();

            if (!$existing) {
                $stmt2 = $db->prepare("SELECT id FROM users WHERE email = ?");
                $stmt2->execute([$email]);
                $mailMatch = $stmt2->fetch();

                if ($mailMatch) {
                    $userId = $mailMatch['id'];
                    $db->prepare("UPDATE users SET oauth_provider = 'discord', oauth_id = ?, avatar_url = ? WHERE id = ?")
                       ->execute([$discordId, $avatar, $userId]);
                } else {
                    $db->prepare("INSERT INTO users (username, email, password_hash, avatar_url, is_admin, is_verified, oauth_provider, oauth_id) VALUES (?, ?, '', ?, 0, 1, 'discord', ?)")
                       ->execute([$username, $email, $avatar, $discordId]);
                    $userId = (int)$db->lastInsertId();
                }
            } else {
                $userId = (int)$existing['id'];
            }

            $_SESSION['user_id'] = $userId;
            header("Location: " . APP_URL . "?oauth_success=1");
            exit;

        // ----------------------------------------------------------------------
        // OAUTH: Google Redirect & Callback
        // ----------------------------------------------------------------------
        case 'oauth_google':
        case 'oauth_google_redirect':
            if (empty(GOOGLE_CLIENT_ID) || GOOGLE_CLIENT_ID === 'DEINE_GOOGLE_CLIENT_ID.apps.googleusercontent.com') {
                jsonResponse(['success' => false, 'error' => 'GOOGLE_CLIENT_ID ist in config.php noch nicht konfiguriert.'], 400);
            }
            $authUrl = "https://accounts.google.com/o/oauth2/v2/auth?client_id=" . urlencode(GOOGLE_CLIENT_ID) .
                       "&redirect_uri=" . urlencode(GOOGLE_REDIRECT_URI) .
                       "&response_type=code&scope=openid%20profile%20email";
            header("Location: " . $authUrl);
            exit;

        case 'oauth_google_callback':
            $code = $_GET['code'] ?? '';
            if (empty($code)) {
                header("Location: " . APP_URL . "?oauth_error=no_code");
                exit;
            }

            // Exchange code for Google token
            $ch = curl_init("https://oauth2.googleapis.com/token");
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
                'code' => $code,
                'client_id' => GOOGLE_CLIENT_ID,
                'client_secret' => GOOGLE_CLIENT_SECRET,
                'redirect_uri' => GOOGLE_REDIRECT_URI,
                'grant_type' => 'authorization_code'
            ]));
            $tokenRes = curl_exec($ch);
            curl_close($ch);

            $tokenData = json_decode($tokenRes ?: '', true);
            $accessToken = $tokenData['access_token'] ?? '';
            if (!$accessToken) {
                header("Location: " . APP_URL . "?oauth_error=token_failed");
                exit;
            }

            // Fetch Google user profile
            $ch = curl_init("https://www.googleapis.com/oauth2/v3/userinfo");
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer ' . $accessToken]);
            $userRes = curl_exec($ch);
            curl_close($ch);

            $gUser = json_decode($userRes ?: '', true);
            if (empty($gUser['sub'])) {
                header("Location: " . APP_URL . "?oauth_error=user_failed");
                exit;
            }

            $googleId = $gUser['sub'];
            $email = $gUser['email'] ?? '';
            $username = $gUser['name'] ?? ('Google_' . substr($googleId, -4));
            $avatar = $gUser['picture'] ?? ("https://api.dicebear.com/7.x/bottts/svg?seed=" . urlencode($username));

            // Find or create user
            $stmt = $db->prepare("SELECT id FROM users WHERE oauth_provider = 'google' AND oauth_id = ?");
            $stmt->execute([$googleId]);
            $existing = $stmt->fetch();

            if (!$existing) {
                $stmt2 = $db->prepare("SELECT id FROM users WHERE email = ?");
                $stmt2->execute([$email]);
                $mailMatch = $stmt2->fetch();

                if ($mailMatch) {
                    $userId = $mailMatch['id'];
                    $db->prepare("UPDATE users SET oauth_provider = 'google', oauth_id = ?, avatar_url = ? WHERE id = ?")
                       ->execute([$googleId, $avatar, $userId]);
                } else {
                    $db->prepare("INSERT INTO users (username, email, password_hash, avatar_url, is_admin, is_verified, oauth_provider, oauth_id) VALUES (?, ?, '', ?, 0, 1, 'google', ?)")
                       ->execute([$username, $email, $avatar, $googleId]);
                    $userId = (int)$db->lastInsertId();
                }
            } else {
                $userId = (int)$existing['id'];
            }

            $_SESSION['user_id'] = $userId;
            header("Location: " . APP_URL . "?oauth_success=1");
            exit;

        // ----------------------------------------------------------------------
        // MOD SUBMISSION ("Mod-Anfrage" - goes into Pending)
        // ----------------------------------------------------------------------
        case 'submit_mod':
            $currentUser = requireAuth();

            $title = trim($body['title'] ?? '');
            $categoryId = (int)($body['category_id'] ?? 0);
            $bannerUrl = trim($body['banner_url'] ?? '');
            $description = trim($body['description'] ?? '');
            $version = trim($body['version'] ?? '1.0.0.0');
            $downloadUrl = trim($body['download_url'] ?? '');
            $authorName = trim($body['author_name'] ?? $currentUser['username']);

            if (empty($title) || $categoryId <= 0 || empty($bannerUrl) || empty($description) || empty($downloadUrl)) {
                jsonResponse(['success' => false, 'error' => 'Bitte alle Pflichtfelder der Mod-Anfrage ausfüllen.'], 400);
            }

            $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title), '-')) . '-' . time();

            $stmt = $db->prepare("INSERT INTO mods (category_id, user_id, author_name, title, slug, banner_url, description, version, download_url, status) 
                                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')");
            $stmt->execute([
                $categoryId,
                $currentUser['id'],
                $authorName,
                $title,
                $slug,
                $bannerUrl,
                $description,
                $version,
                $downloadUrl
            ]);
            $modId = getLastInsertId($db, 'mods');

            // Send confirmation email to submitter via Brevo
            $mailHtml = "
            <div style='font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;'>
                <h3 style='color: #16a34a; margin-top: 0;'>Mod-Einreichung erhalten!</h3>
                <p>Hallo <strong>{$currentUser['username']}</strong>,</p>
                <p>deine Mod-Anfrage für <strong>{$title}</strong> (Version {$version}) wurde erfolgreich eingereicht.</p>
                <p>Status: <span style='background: #fef3c7; color: #b45309; padding: 3px 8px; border-radius: 4px; font-weight: 600;'>Ausstehend (Pending)</span></p>
                <p>Ein GAMERGRID-Moderator prüft die Einreichung in Kürze. Du wirst per E-Mail benachrichtigt, sobald die Mod freigeschaltet wird.</p>
            </div>";
            sendBrevoEmail($currentUser['email'], $currentUser['username'], "Deine Mod-Anfrage für {$title} wird geprüft", $mailHtml);

            jsonResponse([
                'success' => true,
                'message' => 'Vielen Dank! Deine Mod wurde zur Prüfung eingereicht und ist nach Moderationsfreigabe online.',
                'mod_id' => $modId
            ]);
            break;

        // ----------------------------------------------------------------------
        // USER PROFILE: Fetch User's Submitted Mods
        // ----------------------------------------------------------------------
        case 'get_my_submissions':
            $currentUser = requireAuth();
            $stmt = $db->prepare("SELECT m.*, c.name AS category_name FROM mods m JOIN categories c ON m.category_id = c.id WHERE m.user_id = ? ORDER BY m.created_at DESC");
            $stmt->execute([$currentUser['id']]);
            $myMods = $stmt->fetchAll();
            jsonResponse(['success' => true, 'submissions' => $myMods]);
            break;

        // ----------------------------------------------------------------------
        // ADMIN: Fetch Moderation Queue (Pending Mods)
        // ----------------------------------------------------------------------
        case 'admin_get_pending_mods':
            requireAdmin();
            $stmt = $db->query("SELECT m.*, c.name AS category_name, u.username AS submitter_username, u.email AS submitter_email 
                                FROM mods m 
                                JOIN categories c ON m.category_id = c.id 
                                LEFT JOIN users u ON m.user_id = u.id 
                                WHERE m.status = 'pending' 
                                ORDER BY m.created_at ASC");
            $pendingMods = $stmt->fetchAll();
            jsonResponse(['success' => true, 'pending_mods' => $pendingMods]);
            break;

        // ----------------------------------------------------------------------
        // ADMIN: Approve or Reject Mod
        // ----------------------------------------------------------------------
        case 'admin_moderate_mod':
            $adminUser = requireAdmin();
            $modId = (int)($body['mod_id'] ?? 0);
            $decision = $body['decision'] ?? ''; // 'approve' or 'reject'
            $reason = trim($body['reason'] ?? '');

            if ($modId <= 0 || !in_array($decision, ['approve', 'reject'], true)) {
                jsonResponse(['success' => false, 'error' => 'Ungültige Moderationsaktion.'], 400);
            }

            // Fetch mod and submitter details
            $stmt = $db->prepare("SELECT m.*, c.name AS category_name, u.email AS submitter_email, u.username AS submitter_username 
                                  FROM mods m 
                                  JOIN categories c ON m.category_id = c.id 
                                  LEFT JOIN users u ON m.user_id = u.id 
                                  WHERE m.id = ?");
            $stmt->execute([$modId]);
            $mod = $stmt->fetch();

            if (!$mod) {
                jsonResponse(['success' => false, 'error' => 'Mod nicht gefunden.'], 404);
            }

            $newStatus = ($decision === 'approve') ? 'approved' : 'rejected';
            $upd = $db->prepare("UPDATE mods SET status = ?, rejection_reason = ? WHERE id = ?");
            $upd->execute([$newStatus, $newStatus === 'rejected' ? $reason : null, $modId]);

            // 1. Notify submitter via Brevo Email
            if (!empty($mod['submitter_email'])) {
                $statusText = ($decision === 'approve') ? '✅ Freigeschaltet & Veröffentlicht' : '❌ Leider Abgelehnt';
                $emailBody = "
                <div style='font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;'>
                    <h2 style='color: " . ($decision === 'approve' ? '#16a34a' : '#dc2626') . ";'>Status-Update zu deiner Mod-Anfrage</h2>
                    <p>Hallo <strong>{$mod['submitter_username']}</strong>,</p>
                    <p>deine eingereichte Mod <strong>{$mod['title']}</strong> wurde soeben vom Moderationsteam geprüft.</p>
                    <p><strong>Ergebnis:</strong> {$statusText}</p>";
                
                if ($decision === 'reject' && !empty($reason)) {
                    $emailBody .= "<p style='padding: 12px; background: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; color: #991b1b;'><strong>Begründung:</strong> " . htmlspecialchars($reason) . "</p>";
                } elseif ($decision === 'approve') {
                    $emailBody .= "<p>Die Mod ist ab sofort auf GAMERGRID für alle Spieler verfügbar!</p>";
                }

                $emailBody .= "</div>";

                sendBrevoEmail(
                    $mod['submitter_email'],
                    $mod['submitter_username'],
                    "GAMERGRID: Mod-Status für {$mod['title']} geändert",
                    $emailBody
                );
            }

            // 2. If approved, post to Discord Webhook
            $webhookResult = null;
            if ($decision === 'approve') {
                $webhookResult = sendDiscordWebhook(
                    "🚀 Neuer LS25 Mod verfügbar: {$mod['title']}",
                    substr(strip_tags($mod['description']), 0, 200) . '...',
                    APP_URL . '/#mod-' . $modId,
                    [
                        ['name' => 'Kategorie', 'value' => $mod['category_name'], 'inline' => true],
                        ['name' => 'Version', 'value' => $mod['version'], 'inline' => true],
                        ['name' => 'Modder', 'value' => $mod['author_name'], 'inline' => true]
                    ],
                    $mod['banner_url'],
                    0x16a34a
                );
            }

            jsonResponse([
                'success' => true,
                'message' => 'Mod erfolgreich ' . ($decision === 'approve' ? 'freigegeben und veröffentlicht!' : 'abgelehnt.'),
                'status' => $newStatus,
                'discord_webhook' => $webhookResult
            ]);
            break;

        // ----------------------------------------------------------------------
        // ADMIN: Delete Mod
        // ----------------------------------------------------------------------
        case 'admin_delete_mod':
            requireAdmin();
            $modId = (int)($body['mod_id'] ?? 0);
            if ($modId <= 0) {
                jsonResponse(['success' => false, 'error' => 'Ungültige Mod-ID'], 400);
            }
            $stmt = $db->prepare("DELETE FROM mods WHERE id = ?");
            $stmt->execute([$modId]);
            jsonResponse(['success' => true, 'message' => 'Mod erfolgreich gelöscht.']);
            break;

        // ----------------------------------------------------------------------
        // ADMIN: Toggle Feature (Comments or Likes)
        // ----------------------------------------------------------------------
        case 'admin_toggle_feature':
            requireAdmin();
            $target = $body['target'] ?? ''; // 'global_comments', 'global_likes', 'mod_comments', 'mod_likes'
            $modId = (int)($body['mod_id'] ?? 0);
            $enable = !empty($body['enable']) ? 1 : 0;

            if ($target === 'mod_comments' && $modId > 0) {
                $db->prepare("UPDATE mods SET comments_enabled = ? WHERE id = ?")->execute([$enable, $modId]);
            } elseif ($target === 'mod_likes' && $modId > 0) {
                $db->prepare("UPDATE mods SET likes_enabled = ? WHERE id = ?")->execute([$enable, $modId]);
            } elseif ($target === 'global_comments') {
                if (isPgsql()) {
                    $db->prepare("INSERT INTO system_settings (setting_key, setting_value) VALUES ('global_comments_enabled', ?) ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value")->execute([strval($enable)]);
                } else {
                    $db->prepare("REPLACE INTO system_settings (setting_key, setting_value) VALUES ('global_comments_enabled', ?)")->execute([strval($enable)]);
                }
            } elseif ($target === 'global_likes') {
                if (isPgsql()) {
                    $db->prepare("INSERT INTO system_settings (setting_key, setting_value) VALUES ('global_likes_enabled', ?) ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value")->execute([strval($enable)]);
                } else {
                    $db->prepare("REPLACE INTO system_settings (setting_key, setting_value) VALUES ('global_likes_enabled', ?)")->execute([strval($enable)]);
                }
            }

            jsonResponse(['success' => true, 'message' => 'Einstellung aktualisiert.', 'enabled' => $enable]);
            break;

        // ----------------------------------------------------------------------
        // ADMIN: Add/Edit Roblox Code
        // ----------------------------------------------------------------------
        case 'admin_add_roblox_code':
            requireAdmin();
            $game = trim($body['game_title'] ?? '');
            $code = trim($body['code'] ?? '');
            $reward = trim($body['reward'] ?? '');
            $status = in_array($body['status'] ?? '', ['active', 'expired']) ? $body['status'] : 'active';

            if (empty($game) || empty($code) || empty($reward)) {
                jsonResponse(['success' => false, 'error' => 'Alle Felder für den Roblox Code müssen ausgefüllt sein.'], 400);
            }

            $stmt = $db->prepare("INSERT INTO roblox_codes (game_title, code, reward, status, verified_at) VALUES (?, ?, ?, ?, CURRENT_DATE)");
            $stmt->execute([$game, $code, $reward, $status]);

            jsonResponse(['success' => true, 'message' => 'Roblox Code erfolgreich hinzugefügt!']);
            break;

        // ----------------------------------------------------------------------
        // PUBLIC: Like a Mod
        // ----------------------------------------------------------------------
        case 'like_mod':
            $modId = (int)($body['mod_id'] ?? 0);
            if ($modId <= 0) {
                jsonResponse(['success' => false, 'error' => 'Ungültige Mod-ID'], 400);
            }
            $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
            $user = getCurrentUser();
            $userId = $user ? $user['id'] : null;

            // Check if already liked
            $chk = $db->prepare("SELECT id FROM mod_likes WHERE mod_id = ? AND (ip_address = ? OR (user_id IS NOT NULL AND user_id = ?))");
            $chk->execute([$modId, $ip, $userId]);
            if ($chk->fetch()) {
                jsonResponse(['success' => false, 'error' => 'Du hast für diesen Mod bereits abgestimmt!'], 400);
            }

            $ins = $db->prepare("INSERT INTO mod_likes (mod_id, user_id, ip_address) VALUES (?, ?, ?)");
            $ins->execute([$modId, $userId, $ip]);

            $upd = $db->prepare("UPDATE mods SET likes_count = likes_count + 1 WHERE id = ?");
            $upd->execute([$modId]);

            $cntStmt = $db->prepare("SELECT likes_count FROM mods WHERE id = ?");
            $cntStmt->execute([$modId]);
            $count = $cntStmt->fetchColumn();

            jsonResponse(['success' => true, 'likes_count' => (int)$count]);
            break;

        // ----------------------------------------------------------------------
        // PUBLIC: Add Comment
        // ----------------------------------------------------------------------
        case 'add_comment':
            $currentUser = requireAuth();
            $modId = (int)($body['mod_id'] ?? 0);
            $content = trim($body['content'] ?? '');

            if ($modId <= 0 || empty($content)) {
                jsonResponse(['success' => false, 'error' => 'Bitte gib einen Kommentartext ein.'], 400);
            }

            $stmt = $db->prepare("INSERT INTO comments (mod_id, user_id, content) VALUES (?, ?, ?)");
            $stmt->execute([$modId, $currentUser['id'], $content]);

            jsonResponse([
                'success' => true,
                'comment' => [
                    'id' => getLastInsertId($db, 'comments'),
                    'username' => $currentUser['username'],
                    'avatar_url' => $currentUser['avatar_url'],
                    'content' => htmlspecialchars($content, ENT_QUOTES, 'UTF-8'),
                    'created_at' => date('Y-m-d H:i:s')
                ]
            ]);
            break;

        // ----------------------------------------------------------------------
        // PUBLIC: Newsletter Subscription
        // ----------------------------------------------------------------------
        case 'subscribe_newsletter':
            $email = filter_var($body['email'] ?? '', FILTER_VALIDATE_EMAIL);
            if (!$email) {
                jsonResponse(['success' => false, 'error' => 'Ungültige E-Mail-Adresse.'], 400);
            }

            if (isPgsql()) {
                $stmt = $db->prepare("INSERT INTO newsletter_subscribers (email, ip_address) VALUES (?, ?) ON CONFLICT (email) DO UPDATE SET is_active = 1");
            } else {
                $stmt = $db->prepare("INSERT INTO newsletter_subscribers (email, ip_address) VALUES (?, ?) ON DUPLICATE KEY UPDATE is_active = 1");
            }
            $stmt->execute([$email, $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1']);

            jsonResponse(['success' => true, 'message' => 'Erfolgreich für den GAMERGRID Newsletter angemeldet!']);
            break;

        // ----------------------------------------------------------------------
        // Fallback for unknown action
        // ----------------------------------------------------------------------
        default:
            jsonResponse([
                'success' => false,
                'error' => 'Unbekannte API-Aktion: ' . htmlspecialchars($action),
                'available_actions' => [
                    'check_db', 'test_email',
                    'get_categories', 'get_mods', 'get_mod', 'get_roblox_codes',
                    'auth_login', 'auth_send_otp', 'auth_verify_register', 'auth_logout', 'get_current_user',
                    'submit_mod', 'get_my_submissions', 'admin_get_pending_mods', 'admin_moderate_mod',
                    'admin_delete_mod', 'admin_toggle_feature', 'admin_add_roblox_code', 'like_mod', 'add_comment', 'subscribe_newsletter'
                ]
            ], 404);
            break;
    }

} catch (PDOException $e) {
    error_log("[GAMERGRID SQL ERROR] " . $e->getMessage());
    jsonResponse(['success' => false, 'error' => 'Datenbankfehler: ' . $e->getMessage()], 500);
} catch (Exception $e) {
    error_log("[GAMERGRID ERROR] " . $e->getMessage());
    jsonResponse(['success' => false, 'error' => 'Serverfehler: ' . $e->getMessage()], 500);
}
