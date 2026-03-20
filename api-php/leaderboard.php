<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Method tidak diizinkan', 405);
}

$user = require_user($pdo);

$rankSql = '
    SELECT u.id,
           u.name,
           u.avatar,
           COALESCE(MAX(q.score), 0) AS points,
           DENSE_RANK() OVER (ORDER BY COALESCE(MAX(q.score), 0) DESC, u.id ASC) AS ranking
    FROM users u
    LEFT JOIN quiz_attempts q ON q.user_id = u.id
    GROUP BY u.id, u.name, u.avatar
    ORDER BY ranking ASC
';

$rows = $pdo->query($rankSql)->fetchAll();

$top = [];
foreach (array_slice($rows, 0, 3) as $row) {
    $top[] = [
        'rank' => (int)$row['ranking'],
        'name' => $row['name'],
        'avatar' => $row['avatar'],
        'points' => (int)$row['points'],
    ];
}

$myIndex = 0;
foreach ($rows as $idx => $row) {
    if ((int)$row['id'] === (int)$user['id']) {
        $myIndex = $idx;
        break;
    }
}

$start = max(0, $myIndex - 2);
$slice = array_slice($rows, $start, 5);
$aroundMe = [];
foreach ($slice as $row) {
    $aroundMe[] = [
        'rank' => (int)$row['ranking'],
        'name' => $row['name'],
        'avatar' => $row['avatar'],
        'points' => (int)$row['points'],
    ];
}

json_success([
    'top' => $top,
    'aroundMe' => $aroundMe,
]);
