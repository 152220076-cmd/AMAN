<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    json_error('Method tidak diizinkan', 405);
}

json_success([
    'youtubeUrl' => get_youtube_url($pdo),
    'materials' => get_materials($pdo),
]);
