<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Method tidak diizinkan', 405);
}

require_admin($pdo);

$totalUsers = (int)$pdo->query('SELECT COUNT(*) AS total FROM users')->fetch()['total'];
$totalAttempts = (int)$pdo->query('SELECT COUNT(*) AS total FROM quiz_attempts')->fetch()['total'];
$avgScore = (float)$pdo->query('SELECT COALESCE(AVG(score), 0) AS avg_score FROM quiz_attempts')->fetch()['avg_score'];

$completeUsers = (int)$pdo->query(
    'SELECT COUNT(*) AS total FROM (
      SELECT user_id, COUNT(*) AS completed
      FROM material_progress
      GROUP BY user_id
      HAVING completed >= 9
    ) t'
)->fetch()['total'];

$completionRate = $totalUsers > 0 ? round(($completeUsers / $totalUsers) * 100, 2) : 0;

$newestStmt = $pdo->query('SELECT name, DATE_FORMAT(created_at, "%d-%m-%Y %H:%i") AS created_at FROM users ORDER BY created_at DESC LIMIT 8');
$newest = $newestStmt->fetchAll();

json_success([
    'totalUsers' => $totalUsers,
    'totalAttempts' => $totalAttempts,
    'averageScore' => round($avgScore, 2),
    'completionRate' => $completionRate,
    'newestUsers' => $newest,
]);
