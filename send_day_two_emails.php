<?php

require __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Services\MailtrapEmailSender;

// The exact 20 participants from conversation memory
$participants = [
    ['full_name' => 'BELLA KONA HAMASSELBE BILKISSOU', 'email' => 'bellabilkissou@gmail.com'],
    ['full_name' => 'Hawa koubouratou oumy Aboubakar garba', 'email' => 'hawakoubouratou31@gmail.com'],
    ['full_name' => 'Salihu Baman Suleiman', 'email' => 'Suleimansalihu2007@gmail.com'],
    ['full_name' => 'Nkenfou Kelvine', 'email' => 'kelvinenkenfou88@gmail.com'],
    ['full_name' => 'Auwal Abba Labaran', 'email' => 'auwalabbalabran@gmail.com'],
    ['full_name' => 'atieh mirkhani', 'email' => 'mirkhani.th@gmail.com'],
    ['full_name' => 'Tibamwenda Zainah', 'email' => 'tibamwendazainah@gmail.com'],
    ['full_name' => 'TCHUNKOUA ULRICH EMAMBOU', 'email' => 'ulrich.emambou@facsciences-uy1.cm'],
    ['full_name' => 'Nathan Ebete', 'email' => 'ebetenathan@gmail.com'],
    ['full_name' => 'NDEMBE Erwan', 'email' => 'ndembee88@gmail.com'],
    ['full_name' => 'NGO KAM ERNA HOSANNA', 'email' => 'kamerna41@gmail.com'],
    ['full_name' => 'SOUE EBOUMBOU VÉNUS RAÏSSA', 'email' => 'raissavenus68@gmail.com'],
    ['full_name' => 'ASAH COURAGE WENYEN', 'email' => 'asaah4115@gmail.com'],
    ['full_name' => 'AFANA EBANG STEVE LANDRY', 'email' => 'afanaebang1@gmail.com'],
    ['full_name' => 'Ngouedoh Nkemzi Helma Stacey', 'email' => 'nkemzistacey@gmail.com'],
    ['full_name' => 'RALPH RENE NETUE', 'email' => 'netueralphrene@gmail.com'],
    ['full_name' => 'Edith Laure Manuella DJIENANG', 'email' => 'manuelladjienang6@gmail.com'],
    ['full_name' => 'Mohamed Saphir Souaibou', 'email' => 'mohamedsaphir@gmail.com'],
    ['full_name' => 'Jordan-Kény Gnansounou DANSI', 'email' => 'jordandansi05@gmail.com'],
    ['full_name' => 'Raina-Braine Ngobesing', 'email' => 'rainabraine5@gmail.com'],
];

$attachmentPath = 'c:\Users\Christ\Documents\Dev\exer_web\public\content\attachments\Day 01 Presentation Slides.pptx';
if (!file_exists($attachmentPath)) {
    echo "ERROR: Attachment file does not exist at: {$attachmentPath}\n";
    exit(1);
}

$emailSender = app(MailtrapEmailSender::class);
$subject = "Digital Health UX Foundations Workshop – Session 2 Reminder & Day 01 Slides";

$attachments = [
    [
        'path' => $attachmentPath,
        'name' => 'Day 01 Presentation Slides.pptx',
        'contentType' => 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    ],
];

$total = count($participants);
echo "Starting dispatch to {$total} participants (from conversation memory)...\n";

$successCount = 0;
$failCount = 0;

foreach ($participants as $index => $participant) {
    $num = $index + 1;
    echo "[{$num}/{$total}] Sending to: {$participant['full_name']} <{$participant['email']}>...\n";

    $html = view('emails.workshops.workshop-day-two', [
        'fullName' => $participant['full_name'],
        'logoUrl' => config('services.mailtrap.logo_url'),
    ])->render();

    $text = <<<TEXT
Dear {$participant['full_name']},

This is a friendly reminder of our Session 2 of the Digital Health UX Foundations Workshop, taking place in just some minutes at 6:00pm WAT.

We look forward to another interactive session as we continue exploring User Experience principles and applying them to real-world digital health products.

Workshop Access Link: https://meet.google.com/mwh-jzjp-uuf

Session 1 Presentation: Attached to this email is yesterday's PowerPoint presentation for your reference. Kindly review it before or after today's session to reinforce the concepts covered.

We encourage everyone to join on time and come ready for another hands-on learning experience.

See you soon!

Best regards,
EXER HealthTech Consulting
Build for users, with users.
TEXT;

    try {
        $response = $emailSender->send(
            recipient: $participant['email'],
            subject: $subject,
            text: $text,
            category: 'Workshop Session 2 Reminder',
            html: $html,
            attachments: $attachments,
        );

        $status = $response->getStatusCode();
        echo "  ✓ Sent! Status: {$status}\n";
        $successCount++;
    } catch (\Throwable $e) {
        echo "  ✗ Error: " . $e->getMessage() . "\n";
        $failCount++;
    }

    usleep(350000); // 350ms delay between emails
}

echo "\nSummary: {$successCount} succeeded, {$failCount} failed out of {$total}.\n";
