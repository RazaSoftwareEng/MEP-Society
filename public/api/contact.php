<?php
// Form handler for mep.org.pk (contact, membership application, newsletter).
// Deployed to ~/mep.org.pk/api/contact.php. Sends each submission to
// info@mep.org.pk with the hosting server's own mail(); the forwarder on that
// mailbox (set up in the hosting panel) passes it on to the team.

const FORM_TO   = 'info@mep.org.pk';
const FORM_FROM = 'info@mep.org.pk';

// Allowed forms and their fields (name => label). Anything else is ignored.
const FORMS = [
    'contact' => [
        'title'  => 'Contact Form',
        'fields' => [
            'name' => 'Name', 'email' => 'Email', 'phone' => 'Phone',
            'subject' => 'Subject', 'message' => 'Message',
        ],
        'required' => ['name', 'email', 'message'],
    ],
    'membership' => [
        'title'  => 'Membership Application',
        'fields' => [
            'name' => 'Full Name', 'email' => 'Email', 'phone' => 'Phone',
            'tier' => 'Membership Type', 'org' => 'Organisation / University',
            'discipline' => 'Discipline', 'experience' => 'Years of Experience',
            'message' => 'Notes',
        ],
        'required' => ['name', 'email', 'phone'],
    ],
    'newsletter' => [
        'title'  => 'Newsletter Signup',
        'fields' => ['email' => 'Email'],
        'required' => ['email'],
    ],
];

header('Content-Type: application/json');

function respond($status, $body) {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['success' => false, 'error' => 'Method not allowed']);
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    $input = $_POST;
}

// Honeypot: real visitors never see or fill this field
if (!empty($input['website'])) {
    respond(200, ['success' => true]);
}

$formKey = (string)($input['form'] ?? 'contact');
if (!isset(FORMS[$formKey])) {
    respond(400, ['success' => false, 'error' => 'Unknown form']);
}
$form = FORMS[$formKey];

// Header-bound values must not contain line breaks (prevents header injection)
$oneLine = fn($s) => trim(preg_replace('/[\r\n]+/', ' ', (string)$s));

$values = [];
foreach ($form['fields'] as $key => $label) {
    $raw = $input[$key] ?? '';
    if (!is_string($raw)) {
        $raw = '';
    }
    $values[$key] = $key === 'message' ? trim($raw) : $oneLine($raw);
    if (strlen($values[$key]) > ($key === 'message' ? 10000 : 300)) {
        respond(400, ['success' => false, 'error' => 'A field is too long']);
    }
}
foreach ($form['required'] as $key) {
    if ($values[$key] === '') {
        respond(400, ['success' => false, 'error' => 'Please fill in all required fields']);
    }
}
$email = $values['email'];
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, ['success' => false, 'error' => 'Invalid email address']);
}

// Rate limit: 5 submissions per 15 minutes per IP
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/mep-form-' . md5($ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        (array)json_decode((string)file_get_contents($rateFile), true),
        fn($t) => $t > $now - 900
    );
}
if (count($hits) >= 5) {
    respond(429, ['success' => false, 'error' => 'Too many requests, please try again after 15 minutes']);
}
$hits[] = $now;
file_put_contents($rateFile, json_encode(array_values($hits)));

$h = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
$rows = '';
foreach ($form['fields'] as $key => $label) {
    if ($values[$key] === '' || $key === 'message') {
        continue;
    }
    $rows .= '<p><strong>' . $h($label) . ':</strong> ' . $h($values[$key]) . '</p>';
}
$messageBlock = '';
if (($values['message'] ?? '') !== '') {
    $messageBlock = '
  <div style="padding: 20px; border-left: 4px solid #1d6fd8; margin: 20px 0;">
    <h3 style="color: #0b1f3a; margin-top: 0;">Message:</h3>
    <p style="color: #4b5563; line-height: 1.6;">' . nl2br($h($values['message'])) . '</p>
  </div>';
}

$body = '
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #0b1f3a; border-bottom: 3px solid #1d6fd8; padding-bottom: 10px;">New ' . $h($form['title']) . ' Submission</h2>
  <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">' . $rows . '</div>' . $messageBlock . '
  <p style="text-align: center; color: #6b7280; font-size: 12px;">Sent from the mep.org.pk website · ' . date('Y-m-d H:i T') . '</p>
</div>';

$subjectText = $form['title'];
if (($values['subject'] ?? '') !== '') {
    $subjectText .= ': ' . $values['subject'];
} elseif (($values['name'] ?? '') !== '') {
    $subjectText .= ': ' . $values['name'];
}
$mailSubject = '=?UTF-8?B?' . base64_encode('[MEP Website] ' . $subjectText) . '?=';
$replyName = ($values['name'] ?? '') !== '' ? $values['name'] : $email;
$headers = [
    'From' => 'MEP Society Website <' . FORM_FROM . '>',
    'Reply-To' => '=?UTF-8?B?' . base64_encode($replyName) . '?= <' . $email . '>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/html; charset=UTF-8',
];

if (mail(FORM_TO, $mailSubject, $body, $headers, '-f' . FORM_FROM)) {
    respond(200, ['success' => true]);
}
error_log('MEP form: mail() failed');
respond(500, ['success' => false, 'error' => 'Failed to send. Please try again later.']);
