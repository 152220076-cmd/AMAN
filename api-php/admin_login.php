<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Method tidak diizinkan', 405);
}

ensure_default_admin($pdo);

$body = read_json_body();
$username = trim((string)($body['username'] ?? ''));
$password = (string)($body['password'] ?? '');

if ($username === '' || $password === '') {
    json_error('Username dan password wajib diisi');
}

$stmt = $pdo->prepare('SELECT id, username, password_hash FROM admin_users WHERE username = :username LIMIT 1');
$stmt->execute(['username' => $username]);
$admin = $stmt->fetch();

if (!$admin || !password_verify($password, (string)$admin['password_hash'])) {
    json_error('Login admin gagal', 401);
}

$token = bin2hex(random_bytes(24));
$pdo->prepare('INSERT INTO admin_sessions (admin_id, token) VALUES (:admin_id, :token)')
    ->execute([
        'admin_id' => $admin['id'],
        'token' => $token,
    ]);

json_success([
    'adminToken' => $token,
    'admin' => [
        'id' => (int)$admin['id'],
        'username' => $admin['username'],
    ],
], 'Login admin berhasil');
