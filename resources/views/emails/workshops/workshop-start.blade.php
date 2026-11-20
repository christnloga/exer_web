<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>You're Officially Registered! {{ $workshop->title }}</title>
</head>
<body style="margin:0; padding:0; background-color:#f1f5f9; color:#0f172a; font-family:Arial, Helvetica, sans-serif;">
    <div style="display:none; max-height:0; overflow:hidden; opacity:0;">
        You're officially registered for {{ $workshop->title }}. See you this evening!
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;">
        <tr>
            <td align="center" style="padding:32px 16px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px; overflow:hidden; background-color:#ffffff; border:1px solid #e2e8f0; border-radius:16px;">
                    <tr>
                        <td align="center" style="padding:28px 32px; border-top:5px solid #00a99d; background-color:#0d3976;">
                            <img src="{{ $logoUrl }}" width="72" height="72" alt="EXER Healthtech Consulting" style="display:block; width:72px; height:72px; border:0; border-radius:12px; background-color:#ffffff;">
                            <p style="margin:12px 0 0; color:#ffffff; font-size:12px; font-weight:bold; letter-spacing:2px; text-transform:uppercase;">
                                EXER Healthtech Consulting
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:36px 32px 20px;">
                            <p style="margin:0 0 12px; color:#00a99d; font-size:12px; font-weight:bold; letter-spacing:1.5px; text-transform:uppercase;">
                                Registration Confirmed
                            </p>
                            <h1 style="margin:0 0 18px; color:#0d3976; font-size:26px; line-height:1.3;">
                                {{ $workshop->title }}
                            </h1>
                            <p style="margin:0 0 16px; color:#334155; font-size:16px; line-height:1.7;">
                                Dear {{ $applicant->full_name }},
                            </p>
                            <p style="margin:0 0 16px; color:#334155; font-size:16px; line-height:1.7;">
                                Congratulations! Your registration for the <strong>{{ $workshop->title }}</strong> is officially confirmed!
                            </p>
                            <p style="margin:0 0 16px; color:#334155; font-size:16px; line-height:1.7;">
                                We are excited to welcome you this evening, <strong>Friday, November 20, 2026</strong>, at <strong>6:00 PM WAT (GMT+1)</strong> for our first live practical session.
                            </p>

                            <p style="margin:0 0 10px; color:#0d3976; font-size:16px; font-weight:bold;">Here's what to expect over the four sessions:</p>
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px 8px;">
                                <tr><td style="padding:4px 0; color:#334155; font-size:15px; line-height:1.6;">• Understanding root-cause problems and mapping user workflows.</td></tr>
                                <tr><td style="padding:4px 0; color:#334155; font-size:15px; line-height:1.6;">• Exploring UX within real healthcare system workflows.</td></tr>
                                <tr><td style="padding:4px 0; color:#334155; font-size:15px; line-height:1.6;">• Understanding the role of AI in healthcare UX.</td></tr>
                                <tr><td style="padding:4px 0; color:#334155; font-size:15px; line-height:1.6;">• Applying UX principles to a real digital health product through hands-on exercises.</td></tr>
                            </table>

                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px; background-color:#f0fdfa; border-left:4px solid #00a99d;">
                                <tr>
                                    <td style="padding:16px 18px;">
                                        <p style="margin:0 0 5px; color:#0d3976; font-size:14px; font-weight:bold;">📌 Daily Deliverables</p>
                                        <p style="margin:0; color:#334155; font-size:14px; line-height:1.6;">
                                            This is a practical learning experience, not just a series of lectures. You will receive the learning materials, practical exercises and relevant deliverables progressively, each workshop day.
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px; background-color:#f0fdfa; border-left:4px solid #00a99d;">
                                <tr>
                                    <td style="padding:16px 18px;">
                                        <p style="margin:0 0 5px; color:#0d3976; font-size:14px; font-weight:bold;">🚀 Beyond the Workshop: Opportunities Await!</p>
                                        <p style="margin:0; color:#334155; font-size:14px; line-height:1.6;">
                                            We are also opening opportunities for interested participants to:
                                        </p>
                                        <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:8px 0 0 8px;">
                                            <tr><td style="padding:3px 0; color:#334155; font-size:14px; line-height:1.6;">• Volunteer or intern in ongoing projects through EXER and its innovation partners.</td></tr>
                                            <tr><td style="padding:3px 0; color:#334155; font-size:14px; line-height:1.6;">• Gain practical exposure and be introduced to Careers in Digital health.</td></tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin:0 0 10px; color:#0d3976; font-size:16px; font-weight:bold;">⏰ Session Details</p>
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px 8px;">
                                <tr><td style="padding:4px 0; color:#334155; font-size:15px; line-height:1.6;">• <strong>First session:</strong> Friday, November 20</td></tr>
                                <tr><td style="padding:4px 0; color:#334155; font-size:15px; line-height:1.6;">• <strong>Time:</strong> 6:00 PM – 8:00 PM WAT</td></tr>
                                <tr><td style="padding:4px 0; color:#334155; font-size:15px; line-height:1.6;">• <strong>Format:</strong> 100% Online – Google Meet</td></tr>
                                <tr><td style="padding:4px 0; color:#334155; font-size:15px; line-height:1.6;">• <strong>Total:</strong> 4 live practical sessions (November 20, 21, 27 & 28)</td></tr>
                            </table>

                            <p style="margin:0 0 16px; color:#334155; font-size:16px; line-height:1.7;">
                                Your access details will be shared ahead of the session through mail and in the WhatsApp group.
                            </p>
                            <p style="margin:0 0 16px; color:#334155; font-size:16px; line-height:1.7;">
                                If you aren't part of the WhatsApp group yet, kindly click on the button below to join 👇
                            </p>

                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 24px;">
                                <tr>
                                    <td align="center" style="border-radius:8px; background-color:#00a99d;">
                                        <a href="https://chat.whatsapp.com/CXEBPiqD4xM3rysL1xMWkb?s=cl&p=a&mlu=0" target="_blank" style="display:inline-block; padding:14px 28px; color:#ffffff; font-size:15px; font-weight:bold; text-decoration:none; border-radius:8px;">
                                            Join WhatsApp Group
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin:0 0 16px; color:#334155; font-size:16px; line-height:1.7;">
                                Come ready to participate, question existing solutions, challenge assumptions and learn by doing.
                            </p>
                            <p style="margin:0 0 16px; color:#334155; font-size:16px; line-height:1.7; font-style:italic;">
                                Let's move beyond building digital health products to building experiences people actually want to use!
                            </p>
                            <p style="margin:0; color:#334155; font-size:16px; line-height:1.7; font-weight:bold;">
                                See you this evening!
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:20px 32px 28px; border-top:1px solid #e2e8f0;">
                            <p style="margin:0 0 4px; color:#334155; font-size:14px;">Warm regards,</p>
                            <p style="margin:0 0 6px; color:#0d3976; font-size:14px; font-weight:bold;">EXER HealthTech Consulting</p>
                            <p style="margin:0 0 6px; color:#64748b; font-size:12px; line-height:1.6;">
                                In partnership with Cameroon Medical Students Association & OHSA
                            </p>
                            <p style="margin:0; color:#64748b; font-size:12px; line-height:1.6;">
                                Build for users, with users.<br>
                                <a href="https://exer-htc.com" style="color:#00a99d; text-decoration:none;">exer-htc.com</a>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>

