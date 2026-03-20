<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Method tidak diizinkan', 405);
}

$user = require_user($pdo);
$body = read_json_body();
$materialId = (int)($body['material_id'] ?? 0);
$materialTotal = get_material_total($pdo);

if ($materialId < 1 || $materialId > $materialTotal) {
    json_error('ID materi tidak valid');
}

$pdo->prepare(
    'INSERT INTO material_progress (user_id, material_id)
     VALUES (:uid, :mid)
     ON DUPLICATE KEY UPDATE completed_at = CURRENT_TIMESTAMP'
)->execute([
    'uid' => $user['id'],
    'mid' => $materialId,
]);

$completedIds = material_completion($pdo, (int)$user['id']);

json_success([
    'completedIds' => $completedIds,
    'availableQuiz' => count($completedIds) >= $materialTotal,
], 'Progress materi tersimpan');
