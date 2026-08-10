<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed.',
    ]);
    exit;
}

$configPath = __DIR__ . '/mail.config.php';
if (!is_file($configPath)) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Mail is not configured yet. Copy mail.config.example.php to mail.config.php.',
    ]);
    exit;
}

$config = require $configPath;

$raw = file_get_contents('php://input');
$data = [];

if (is_string($raw) && $raw !== '') {
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) {
        $data = $decoded;
    }
}

if ($data === []) {
    $data = $_POST;
}

$honeypot = trim((string) ($data['company'] ?? ''));
if ($honeypot !== '') {
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your message has been sent.',
    ]);
    exit;
}

$firstName = trim((string) ($data['firstName'] ?? ''));
$lastName = trim((string) ($data['lastName'] ?? ''));
$phone = trim((string) ($data['phone'] ?? ''));
$email = trim((string) ($data['email'] ?? ''));
$message = trim((string) ($data['message'] ?? ''));
$services = $data['services'] ?? [];

if (!is_array($services)) {
    $services = [];
}

$services = array_values(array_filter(array_map(
    static fn ($item): string => trim((string) $item),
    $services
), static fn (string $item): bool => $item !== ''));

$errors = [];

if ($firstName === '') {
    $errors[] = 'First name is required.';
}
if ($lastName === '') {
    $errors[] = 'Last name is required.';
}
if ($phone === '') {
    $errors[] = 'Phone number is required.';
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'A valid email is required.';
}
if ($message === '') {
    $errors[] = 'Message is required.';
}

if ($errors !== []) {
    http_response_code(422);
    echo json_encode([
        'success' => false,
        'message' => $errors[0],
        'errors' => $errors,
    ]);
    exit;
}

$allowedServices = [
    'complete-detail' => 'Complete Detail',
    'express-detail' => 'Express Detail',
    'interior-detail' => 'Interior Detail',
    'exterior-detail' => 'Exterior Detail',
    'paint-correction' => 'Paint Correction',
    'ceramic-coating' => 'Ceramic Coating',
];

$serviceLabels = [];
foreach ($services as $slug) {
    if (isset($allowedServices[$slug])) {
        $serviceLabels[] = $allowedServices[$slug];
    }
}

$safe = static function (string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
};

$servicesText = $serviceLabels === [] ? 'None selected' : implode(', ', $serviceLabels);
$subject = (string) ($config['subject_prefix'] ?? '[Contact]') . ' ' . $firstName . ' ' . $lastName;

$bodyText = implode("\n", [
    'New contact request from the website.',
    '',
    'First name: ' . $firstName,
    'Last name: ' . $lastName,
    'Phone: ' . $phone,
    'Email: ' . $email,
    'Services: ' . $servicesText,
    '',
    'Message:',
    $message,
]);

$bodyHtml = '<h2>New contact request</h2>'
    . '<p><strong>First name:</strong> ' . $safe($firstName) . '</p>'
    . '<p><strong>Last name:</strong> ' . $safe($lastName) . '</p>'
    . '<p><strong>Phone:</strong> ' . $safe($phone) . '</p>'
    . '<p><strong>Email:</strong> ' . $safe($email) . '</p>'
    . '<p><strong>Services:</strong> ' . $safe($servicesText) . '</p>'
    . '<p><strong>Message:</strong><br>' . nl2br($safe($message)) . '</p>';

$autoload = __DIR__ . '/vendor/autoload.php';

if (!is_file($autoload)) {
    http_response_code(503);
    echo json_encode([
        'success' => false,
        'message' => 'Mailer is not installed yet. Run composer require phpmailer/phpmailer in /api.',
    ]);
    exit;
}

require $autoload;

try {
    $mail = new PHPMailer\PHPMailer\PHPMailer(true);
    $mail->CharSet = 'UTF-8';
    $mail->isSMTP();
    $mail->Host = (string) $config['smtp_host'];
    $mail->SMTPAuth = true;
    $mail->Username = (string) $config['smtp_username'];
    $mail->Password = (string) $config['smtp_password'];
    $mail->SMTPSecure = (string) ($config['smtp_secure'] ?? PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS);
    $mail->Port = (int) ($config['smtp_port'] ?? 587);

    $mail->setFrom(
        (string) $config['from_email'],
        (string) ($config['from_name'] ?? 'Davidson Detail')
    );
    $mail->addAddress(
        (string) $config['to_email'],
        (string) ($config['to_name'] ?? 'Davidson Detail')
    );
    $mail->addReplyTo($email, trim($firstName . ' ' . $lastName));

    $mail->Subject = $subject;
    $mail->Body = $bodyHtml;
    $mail->AltBody = $bodyText;

    $mail->send();

    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your message has been sent.',
    ]);
} catch (PHPMailer\PHPMailer\Exception $exception) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Unable to send your message right now. Please try again later.',
    ]);
}
