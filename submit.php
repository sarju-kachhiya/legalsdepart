<?php
// submit.php - Handle form submissions from index and contact pages

// Database Credentials (using dummy values as requested)
define('DB_HOST', 'localhost');
define('DB_NAME', 'dummy_db');
define('DB_USER', 'dummy_user');
define('DB_PASS', 'dummy_password');

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Connect to the database
    try {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];
        $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
    } catch (\PDOException $e) {
        // In a real application, you might want to log this error and redirect or show a friendly message.
        // For debugging/development purposes, we can print it or just proceed to redirect.
        error_log("Database connection failed: " . $e->getMessage());
        // Still redirect to offers as requested
        header("Location: offers");
        exit();
    }

    // 1. Identify which form was submitted
    if (isset($_POST['first_name'])) {
        // --- INDEX (HERO) FORM ---
        $first_name   = isset($_POST['first_name']) ? trim($_POST['first_name']) : '';
        $last_name    = isset($_POST['last_name']) ? trim($_POST['last_name']) : '';
        $email        = isset($_POST['email']) ? trim($_POST['email']) : '';
        $country_code = isset($_POST['country_code']) ? trim($_POST['country_code']) : '';
        $phone        = isset($_POST['phone']) ? trim($_POST['phone']) : '';
        $category     = isset($_POST['category']) ? trim($_POST['category']) : '';

        // Simple validation check
        if (!empty($first_name) && !empty($last_name) && !empty($email) && !empty($phone) && !empty($category)) {
            try {
                $sql = "INSERT INTO submissions_hero (first_name, last_name, email, country_code, phone, category) 
                        VALUES (:first_name, :last_name, :email, :country_code, :phone, :category)";
                $stmt = $pdo->prepare($sql);
                $stmt->execute([
                    ':first_name'   => $first_name,
                    ':last_name'    => $last_name,
                    ':email'        => $email,
                    ':country_code' => $country_code,
                    ':phone'        => $phone,
                    ':category'     => $category
                ]);
            } catch (\PDOException $e) {
                error_log("Insert failed: " . $e->getMessage());
            }
        }

    } elseif (isset($_POST['full_name'])) {
        // --- CONTACT FORM ---
        $full_name  = isset($_POST['full_name']) ? trim($_POST['full_name']) : '';
        $email      = isset($_POST['email']) ? trim($_POST['email']) : '';
        $query_type = isset($_POST['query_type']) ? trim($_POST['query_type']) : '';
        $message    = isset($_POST['message']) ? trim($_POST['message']) : '';

        // Simple validation check
        if (!empty($full_name) && !empty($email) && !empty($query_type) && !empty($message)) {
            try {
                $sql = "INSERT INTO submissions_contact (full_name, email, query_type, message) 
                        VALUES (:full_name, :email, :query_type, :message)";
                $stmt = $pdo->prepare($sql);
                $stmt->execute([
                    ':full_name'  => $full_name,
                    ':email'      => $email,
                    ':query_type' => $query_type,
                    ':message'    => $message
                ]);
            } catch (\PDOException $e) {
                error_log("Insert failed: " . $e->getMessage());
            }
        }
    }

    // Redirect to 'offers' URL
    header("Location: offers");
    exit();
} else {
    // Redirect to home if accessed directly without POST
    header("Location: ./");
    exit();
}
?>
