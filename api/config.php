<?php
/**
 * =====================================================
 * FOODMAP - CONFIGURATION FILE
 * Database Connection & API Settings
 * =====================================================
 * Last Updated: 2025
 * Version: 1.0
 */

// =====================================================
// DATABASE CONFIGURATION
// =====================================================

define('DB_HOST', 'localhost');      // Host database
define('DB_USER', 'root');           // Username database
define('DB_PASS', '');               // Password database (kosong untuk localhost)
define('DB_NAME', 'foodmap');        // Nama database

// =====================================================
// API CONFIGURATION
// =====================================================

define('API_VERSION', '1.0');
define('API_BASE_URL', 'http://localhost/foodmap/api');
define('GOOGLE_MAPS_API_KEY', 'YOUR_GOOGLE_MAPS_API_KEY_HERE');

// =====================================================
// SECURITY CONFIGURATION
// =====================================================

// JWT Secret Key (ganti dengan key yang aman)
define('JWT_SECRET', 'your-secret-key-change-this-in-production');

// JWT Token Expiration (dalam jam)
define('JWT_EXPIRATION_HOURS', 24);

// Password Encryption
define('PASSWORD_ALGO', PASSWORD_BCRYPT);
define('PASSWORD_COST', 12);

// =====================================================
// CORS CONFIGURATION
// =====================================================

define('ALLOWED_ORIGINS', [
    'http://localhost',
    'http://localhost:3000',
    'http://localhost:8000',
    'https://foodmap.example.com'
]);

define('ALLOWED_METHODS', ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']);

define('ALLOWED_HEADERS', [
    'Content-Type',
    'Authorization',
    'X-Requested-With'
]);

// =====================================================
// RATE LIMITING
// =====================================================

define('RATE_LIMIT_ENABLED', true);
define('RATE_LIMIT_REQUESTS', 100);        // Jumlah request
define('RATE_LIMIT_WINDOW', 3600);         // Window dalam detik (1 jam)

// =====================================================
// PAGINATION
// =====================================================

define('DEFAULT_PER_PAGE', 20);
define('MAX_PER_PAGE', 100);

// =====================================================
// UPLOAD CONFIGURATION
// =====================================================

define('MAX_UPLOAD_SIZE', 5242880);        // 5MB dalam bytes
define('ALLOWED_IMAGE_TYPES', ['image/jpeg', 'image/png', 'image/gif', 'image/webp']);
define('UPLOAD_DIRECTORY', __DIR__ . '/../uploads/');

// =====================================================
// LOGGING
// =====================================================

define('LOG_ENABLED', true);
define('LOG_DIRECTORY', __DIR__ . '/../logs/');
define('LOG_LEVEL', 'DEBUG');              // DEBUG, INFO, WARNING, ERROR

// =====================================================
// DATABASE CONNECTION
// =====================================================

try {
    $mysqli = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    // Check connection
    if ($mysqli->connect_error) {
        die('Connect Error: ' . $mysqli->connect_error);
    }
    
    // Set charset to UTF8
    $mysqli->set_charset('utf8mb4');
    
    // Set timezone
    date_default_timezone_set('Asia/Jakarta');
    
} catch (Exception $e) {
    die('Database Connection Failed: ' . $e->getMessage());
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

/**
 * Koneksi PDO Alternative (jika menggunakan PDO)
 */
function getPDOConnection() {
    try {
        $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        $pdo = new PDO($dsn, DB_USER, DB_PASS);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        return $pdo;
    } catch (PDOException $e) {
        die('PDO Connection Error: ' . $e->getMessage());
    }
}

/**
 * Escape string untuk database
 */
function escapeString($string) {
    global $mysqli;
    return $mysqli->real_escape_string($string);
}

/**
 * Sanitize input
 */
function sanitizeInput($data) {
    return htmlspecialchars(trim($data), ENT_QUOTES, 'UTF-8');
}

/**
 * Validate email
 */
function isValidEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

/**
 * Generate JWT Token
 */
function generateJWT($data) {
    $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
    $payload = json_encode($data);
    $signature = hash_hmac(
        'sha256',
        base64_encode($header) . '.' . base64_encode($payload),
        JWT_SECRET,
        true
    );
    
    return base64_encode($header) . '.' . 
           base64_encode($payload) . '.' . 
           base64_encode($signature);
}

/**
 * Verify JWT Token
 */
function verifyJWT($token) {
    list($header, $payload, $signature) = explode('.', $token);
    
    $valid_signature = hash_hmac(
        'sha256',
        $header . '.' . $payload,
        JWT_SECRET,
        true
    );
    
    if (base64_encode($valid_signature) !== $signature) {
        return false;
    }
    
    $data = json_decode(base64_decode($payload), true);
    
    if ($data['exp'] < time()) {
        return false;
    }
    
    return $data;
}

/**
 * Hash password
 */
function hashPassword($password) {
    return password_hash($password, PASSWORD_ALGO, ['cost' => PASSWORD_COST]);
}

/**
 * Verify password
 */
function verifyPassword($password, $hash) {
    return password_verify($password, $hash);
}

/**
 * Send JSON response
 */
function sendJSON($data, $statusCode = 200) {
    header('Content-Type: application/json');
    header('HTTP/1.1 ' . $statusCode);
    echo json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    exit();
}

/**
 * Log activity
 */
function logActivity($userId, $action, $table, $dataId, $description = '', $ipAddress = '') {
    global $mysqli;
    
    if (!LOG_ENABLED) return;
    
    $ip = $ipAddress ?: $_SERVER['REMOTE_ADDR'];
    $stmt = $mysqli->prepare(
        "INSERT INTO tb_log_aktivitas (user_id, aksi, tabel_terkait, id_data, keterangan, ip_address) 
         VALUES (?, ?, ?, ?, ?, ?)"
    );
    $stmt->bind_param('ississ', $userId, $action, $table, $dataId, $description, $ip);
    $stmt->execute();
    $stmt->close();
}

/**
 * Get user IP address
 */
function getUserIpAddress() {
    if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        return $_SERVER['HTTP_CF_CONNECTING_IP'];
    } elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        return explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'])[0];
    }
    return $_SERVER['REMOTE_ADDR'];
}

// =====================================================
// CORS HEADERS
// =====================================================

function setCORSHeaders() {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    
    if (in_array($origin, ALLOWED_ORIGINS)) {
        header('Access-Control-Allow-Origin: ' . $origin);
    }
    
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Methods: ' . implode(', ', ALLOWED_METHODS));
    header('Access-Control-Allow-Headers: ' . implode(', ', ALLOWED_HEADERS));
    header('Access-Control-Max-Age: 3600');
    
    // Handle preflight requests
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit();
    }
}

// Set CORS headers
setCORSHeaders();

// =====================================================
// ERROR HANDLING
// =====================================================

error_reporting(E_ALL);
ini_set('display_errors', LOG_LEVEL === 'DEBUG' ? 1 : 0);
ini_set('log_errors', 1);
ini_set('error_log', LOG_DIRECTORY . 'error.log');

// =====================================================
// END OF CONFIGURATION
// =====================================================
?>