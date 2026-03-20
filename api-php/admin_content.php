<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Method tidak diizinkan', 405);
}

$admin = require_admin($pdo);

json_success([
    'admin' => [
        'id' => (int)$admin['id'],
        'username' => $admin['username'],
    ],
    'youtubeUrl' => get_youtube_url($pdo),
    'materials' => get_materials($pdo),
    'questions' => get_quiz_questions($pdo),
]);
