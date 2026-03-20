<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/questions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Method tidak diizinkan', 405);
}

$user = require_user($pdo);
$completedIds = material_completion($pdo, (int)$user['id']);
$materialTotal = get_material_total($pdo);
$enabled = count($completedIds) >= $materialTotal;

$questions = array_map(
    static fn(array $q): array => [
        'id' => $q['id'],
        'question' => $q['question'],
        'options' => $q['options'],
    ],
    get_quiz_questions($pdo)
);

json_success([
    'quizEnabled' => $enabled,
    'questions' => $questions,
]);
