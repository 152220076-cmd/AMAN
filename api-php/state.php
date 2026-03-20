<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Method tidak diizinkan', 405);
}

$user = require_user($pdo);
$completedIds = material_completion($pdo, (int)$user['id']);
$materialTotal = get_material_total($pdo);

$attemptStmt = $pdo->prepare('SELECT COUNT(*) AS total, COALESCE(MAX(score), 0) AS latest FROM quiz_attempts WHERE user_id = :uid');
$attemptStmt->execute(['uid' => $user['id']]);
$attempt = $attemptStmt->fetch();

$point = user_points($pdo, (int)$user['id']);

$rankStmt = $pdo->prepare(
    'SELECT rank_pos FROM (
       SELECT user_id, DENSE_RANK() OVER (ORDER BY COALESCE(MAX(score), 0) DESC) AS rank_pos
       FROM users u
       LEFT JOIN quiz_attempts q ON q.user_id = u.id
       GROUP BY user_id
    ) ranked WHERE user_id = :uid'
);
$rankStmt->execute(['uid' => $user['id']]);
$rank = $rankStmt->fetch();

json_success([
    'user' => [
        'id' => (int)$user['id'],
        'name' => $user['name'],
        'avatar' => $user['avatar'],
        'points' => $point,
    ],
    'materials' => [
        'completedIds' => $completedIds,
        'total' => $materialTotal,
    ],
    'quiz' => [
        'available' => count($completedIds) >= $materialTotal,
        'attemptCount' => (int)$attempt['total'],
        'latestScore' => (int)$attempt['latest'],
    ],
    'leaderboardRank' => (int)($rank['rank_pos'] ?? 0),
]);
