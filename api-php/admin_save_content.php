<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Method tidak diizinkan', 405);
}

require_admin($pdo);
$body = read_json_body();

$youtubeUrl = trim((string)($body['youtubeUrl'] ?? ''));
$materials = $body['materials'] ?? null;
$questions = $body['questions'] ?? null;

if ($youtubeUrl === '' || filter_var($youtubeUrl, FILTER_VALIDATE_URL) === false) {
    json_error('Link YouTube tidak valid');
}

if (!is_array($materials) || count($materials) < 1) {
    json_error('Materi harus berupa array dan tidak boleh kosong');
}

if (!is_array($questions) || count($questions) < 1) {
    json_error('Soal harus berupa array dan tidak boleh kosong');
}

foreach ($materials as $index => $material) {
    if (!is_array($material)) {
        json_error('Format materi ke-' . ($index + 1) . ' tidak valid');
    }

    $id = (int)($material['id'] ?? 0);
    $title = trim((string)($material['title'] ?? ''));
    $summary = trim((string)($material['summary'] ?? ''));
    $bodyLines = $material['body'] ?? null;

    if ($id < 1 || $title === '' || $summary === '' || !is_array($bodyLines) || count($bodyLines) < 1) {
        json_error('Materi ke-' . ($index + 1) . ' belum lengkap');
    }
}

foreach ($questions as $index => $question) {
    if (!is_array($question)) {
        json_error('Format soal ke-' . ($index + 1) . ' tidak valid');
    }

    $id = (int)($question['id'] ?? 0);
    $text = trim((string)($question['question'] ?? ''));
    $options = $question['options'] ?? null;
    $correct = trim((string)($question['correct'] ?? ''));
    $explanation = trim((string)($question['explanation'] ?? ''));

    if ($id < 1 || $text === '' || !is_array($options) || count($options) < 2 || $correct === '' || $explanation === '') {
        json_error('Soal ke-' . ($index + 1) . ' belum lengkap');
    }
}

upsert_content_json($pdo, 'youtube', ['url' => $youtubeUrl]);
upsert_content_json($pdo, 'materials', array_values($materials));
upsert_content_json($pdo, 'questions', array_values($questions));

json_success([
    'youtubeUrl' => get_youtube_url($pdo),
    'materials' => get_materials($pdo),
    'questions' => get_quiz_questions($pdo),
], 'Konten berhasil disimpan');
