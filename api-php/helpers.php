<?php

declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/questions.php';
require_once __DIR__ . '/content_defaults.php';

function read_json_body(): array
{
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }

    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function json_success(array $data, string $message = 'OK'): void
{
    echo json_encode([
        'success' => true,
        'message' => $message,
        'data' => $data,
    ]);
    exit;
}

function json_error(string $message, int $statusCode = 400): void
{
    http_response_code($statusCode);
    echo json_encode([
        'success' => false,
        'message' => $message,
    ]);
    exit;
}

function random_avatar(): string
{
    $avatars = ['🦕', '🦊', '🐼', '🦉', '🐨', '🐯', '🐰', '🦁', '🐻'];
    return $avatars[array_rand($avatars)];
}

function require_user(PDO $pdo): array
{
    $body = read_json_body();
    $token = trim((string)($body['token'] ?? ''));
    if ($token === '') {
        json_error('Token tidak ditemukan', 401);
    }

    $stmt = $pdo->prepare(
        'SELECT u.id, u.name, u.avatar, s.token
         FROM sessions s
         JOIN users u ON u.id = s.user_id
         WHERE s.token = :token
         LIMIT 1'
    );
    $stmt->execute(['token' => $token]);
    $user = $stmt->fetch();
    if (!$user) {
        json_error('Sesi tidak valid, silakan login ulang', 401);
    }

    return $user;
}

function material_completion(PDO $pdo, int $userId): array
{
    $stmt = $pdo->prepare('SELECT material_id FROM material_progress WHERE user_id = :uid');
    $stmt->execute(['uid' => $userId]);
    $rows = $stmt->fetchAll();

    return array_map(static fn(array $row): int => (int)$row['material_id'], $rows);
}

function user_points(PDO $pdo, int $userId): int
{
    $stmt = $pdo->prepare('SELECT COALESCE(MAX(score), 0) AS best_score FROM quiz_attempts WHERE user_id = :uid');
    $stmt->execute(['uid' => $userId]);
    $best = $stmt->fetch();
    return (int)($best['best_score'] ?? 0);
}

function get_content_json(PDO $pdo, string $key, array $fallback): array
{
    $stmt = $pdo->prepare('SELECT json_value FROM app_content WHERE content_key = :key LIMIT 1');
    $stmt->execute(['key' => $key]);
    $row = $stmt->fetch();
    if (!$row || !is_string($row['json_value'])) {
        return $fallback;
    }

    $decoded = json_decode($row['json_value'], true);
    return is_array($decoded) ? $decoded : $fallback;
}

function upsert_content_json(PDO $pdo, string $key, array $value): void
{
    $stmt = $pdo->prepare(
        'INSERT INTO app_content (content_key, json_value)
         VALUES (:key, :value)
         ON DUPLICATE KEY UPDATE json_value = VALUES(json_value), updated_at = CURRENT_TIMESTAMP'
    );
    $stmt->execute([
        'key' => $key,
        'value' => json_encode($value, JSON_UNESCAPED_UNICODE),
    ]);
}

function get_materials(PDO $pdo): array
{
    $materials = get_content_json($pdo, 'materials', default_materials());
    usort($materials, static fn(array $a, array $b): int => ((int)$a['id']) <=> ((int)$b['id']));
    return $materials;
}

function get_material_total(PDO $pdo): int
{
    return count(get_materials($pdo));
}

function get_quiz_questions(PDO $pdo): array
{
    return get_content_json($pdo, 'questions', quiz_questions());
}

function get_youtube_url(PDO $pdo): string
{
    $content = get_content_json($pdo, 'youtube', ['url' => default_youtube_url()]);
    $url = trim((string)($content['url'] ?? ''));
    return $url !== '' ? $url : default_youtube_url();
}

function require_admin(PDO $pdo): array
{
    $body = read_json_body();
    $token = trim((string)($body['admin_token'] ?? $body['token'] ?? ''));
    if ($token === '') {
        json_error('Admin token tidak ditemukan', 401);
    }

    $stmt = $pdo->prepare(
        'SELECT a.id, a.username
         FROM admin_sessions s
         JOIN admin_users a ON a.id = s.admin_id
         WHERE s.token = :token
         LIMIT 1'
    );
    $stmt->execute(['token' => $token]);
    $admin = $stmt->fetch();
    if (!$admin) {
        json_error('Sesi admin tidak valid', 401);
    }
    return $admin;
}

function ensure_default_admin(PDO $pdo): void
{
    $total = (int)$pdo->query('SELECT COUNT(*) AS total FROM admin_users')->fetch()['total'];
    if ($total > 0) {
        return;
    }

    $hash = password_hash('admin123', PASSWORD_DEFAULT);
    $stmt = $pdo->prepare('INSERT INTO admin_users (username, password_hash) VALUES (:username, :password_hash)');
    $stmt->execute([
        'username' => 'admin',
        'password_hash' => $hash,
    ]);
}
