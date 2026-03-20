<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Method tidak diizinkan', 405);
}

$body = read_json_body();
$name = trim((string)($body['name'] ?? ''));
if ($name === '') {
    json_error('Nama wajib diisi');
}

$stmt = $pdo->prepare('SELECT id, name, avatar FROM users WHERE name = :name LIMIT 1');
$stmt->execute(['name' => $name]);
$user = $stmt->fetch();

if (!$user) {
    $avatar = random_avatar();
    $insert = $pdo->prepare('INSERT INTO users (name, avatar) VALUES (:name, :avatar)');
    $insert->execute([
        'name' => $name,
        'avatar' => $avatar,
    ]);

    $user = [
        'id' => (int)$pdo->lastInsertId(),
        'name' => $name,
        'avatar' => $avatar,
    ];
}

$token = bin2hex(random_bytes(24));
$pdo->prepare('INSERT INTO sessions (user_id, token) VALUES (:uid, :token)')->execute([
    'uid' => $user['id'],
    'token' => $token,
]);

json_success([
    'token' => $token,
    'user' => [
        'id' => (int)$user['id'],
        'name' => $user['name'],
        'avatar' => $user['avatar'],
    ],
], 'Login berhasil');
