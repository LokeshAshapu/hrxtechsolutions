<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed.']);
    exit;
}

// Honeypot anti-spam check
$website = trim((string)($_POST['website'] ?? ''));
if ($website !== '') {
    echo json_encode([
        'status' => 'success',
        'message' => 'Spam detected, but returning success.',
    ]);
    exit;
}

$role = isset($_POST['Role']) && trim((string)$_POST['Role']) !== '' ? trim((string)$_POST['Role']) : null;
$submissionType = $role !== null ? 'internship' : 'contact';
$name = trim((string)($_POST['Name'] ?? $_POST['name'] ?? ''));
$email = trim((string)($_POST['Email'] ?? $_POST['email'] ?? ''));
$phone = isset($_POST['phone']) && trim((string)$_POST['phone']) !== '' ? trim((string)$_POST['phone']) : null;
$subject = isset($_POST['subject']) && trim((string)$_POST['subject']) !== '' ? trim((string)$_POST['subject']) : null;
$message = trim((string)($_POST['Message'] ?? $_POST['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Name, email, and message are required.',
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Please enter a valid email address.',
    ]);
    exit;
}

$storageDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'submissions';
$resumesDir = $storageDir . DIRECTORY_SEPARATOR . 'resumes';

if (!is_dir($resumesDir)) {
    @mkdir($resumesDir, 0755, true);
}

$htaccessPath = $storageDir . DIRECTORY_SEPARATOR . '.htaccess';
if (!file_exists($htaccessPath)) {
    @file_put_contents($htaccessPath, "Require all denied\nDeny from all\n");
}

$resumeFilename = null;
if (isset($_FILES['Resume']) && is_array($_FILES['Resume']) && ($_FILES['Resume']['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_OK) {
    $originalName = (string)($_FILES['Resume']['name'] ?? '');
    $tmpPath = (string)($_FILES['Resume']['tmp_name'] ?? '');
    $fileSize = (int)($_FILES['Resume']['size'] ?? 0);
    $ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
    $allowedExts = ['pdf', 'doc', 'docx', 'txt'];

    if ($fileSize > 5 * 1024 * 1024) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Resume file must be 5MB or smaller.']);
        exit;
    }

    if (!in_array($ext, $allowedExts, true)) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Invalid resume file type. Allowed: PDF, DOC, DOCX, TXT.']);
        exit;
    }

    $safeFilename = date('Ymd_His') . '_' . bin2hex(random_bytes(6)) . '.' . $ext;
    if (@move_uploaded_file($tmpPath, $resumesDir . DIRECTORY_SEPARATOR . $safeFilename)) {
        $resumeFilename = $safeFilename;
    }
}

$record = [
    'submission_type' => $submissionType,
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'subject' => $subject,
    'role' => $role,
    'resume_filename' => $resumeFilename,
    'message' => $message,
    'created_at' => gmdate('c'),
];

$logFile = $storageDir . DIRECTORY_SEPARATOR . 'submissions.jsonl';
$written = @file_put_contents($logFile, json_encode($record, JSON_UNESCAPED_UNICODE) . PHP_EOL, FILE_APPEND | LOCK_EX);

if ($written === false) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Server error: Could not save submission. Please check folder permissions.',
    ]);
    exit;
}

// Optional email notification (set your email address below if you want email alerts)
$notifyEmail = '';
if ($notifyEmail !== '') {
    $mailSubject = '[HRX Portal] New ' . ucfirst($submissionType) . ' Submission from ' . $name;
    $mailBody = "Type: {$submissionType}\nName: {$name}\nEmail: {$email}\nPhone: " . ($phone ?? 'N/A') . "\nSubject: " . ($subject ?? 'N/A') . "\nRole: " . ($role ?? 'N/A') . "\n\nMessage:\n{$message}\n";
    $headers = "From: no-reply@" . ($_SERVER['HTTP_HOST'] ?? 'localhost') . "\r\nReply-To: {$email}\r\n";
    @mail($notifyEmail, $mailSubject, $mailBody, $headers);
}

echo json_encode([
    'status' => 'success',
    'message' => 'Application submitted successfully!',
]);
