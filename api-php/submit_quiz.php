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
if (count($completedIds) < $materialTotal) {
    json_error('Kuis belum terbuka. Selesaikan 9 materi dulu.', 403);
}

$body = read_json_body();
$answers = $body['answers'] ?? null;
if (!is_array($answers)) {
    json_error('Format jawaban tidak valid');
}

$questionBank = get_quiz_questions($pdo);
$details = [];
$correctCount = 0;

foreach ($questionBank as $q) {
    $qid = (int)$q['id'];
    $chosen = (string)($answers[(string)$qid] ?? $answers[$qid] ?? '-');
    $correct = (string)$q['correct'];
    $isCorrect = $chosen === $correct;
    if ($isCorrect) {
        $correctCount++;
    }

    $details[] = [
        'id' => $qid,
        'question' => $q['question'],
        'chosen' => $chosen,
        'correct' => $correct,
        'explanation' => $q['explanation'],
        'isCorrect' => $isCorrect,
    ];
}

$total = count($questionBank);
$score = (int)round(($correctCount / max($total, 1)) * 100);

$pdo->prepare('INSERT INTO quiz_attempts (user_id, score, correct_count, total_questions) VALUES (:uid, :score, :correct, :total)')
    ->execute([
        'uid' => $user['id'],
        'score' => $score,
        'correct' => $correctCount,
        'total' => $total,
    ]);

json_success([
    'score' => $score,
    'correctCount' => $correctCount,
    'total' => $total,
    'details' => $details,
], 'Quiz berhasil dinilai');
