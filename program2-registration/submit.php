<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

function clean($key, $default = 'Not Provided') {
    $val = isset($_POST[$key]) ? trim($_POST[$key]) : '';
    return $val !== '' ? htmlspecialchars($val, ENT_QUOTES, 'UTF-8') : $default;
}

$fullname   = clean('fullname');
$usn        = strtoupper(clean('usn'));
$emailRaw   = trim($_POST['email'] ?? '');
$email      = filter_var($emailRaw, FILTER_VALIDATE_EMAIL) ? htmlspecialchars($emailRaw, ENT_QUOTES, 'UTF-8') : '';
$phoneRaw   = trim($_POST['phone'] ?? '');
$phone      = clean('phone');
$dob        = clean('dob');
$department = clean('department');
$semester   = clean('semester');
$gender     = clean('gender');
$skills     = clean('skills', 'None specified');
$addressRaw = isset($_POST['address']) ? trim($_POST['address']) : '';
$address    = nl2br(clean('address'));

$errors = [];
if (strlen(trim($_POST['fullname'] ?? '')) < 2) $errors[] = 'Full Name must be at least 2 characters.';
if (strlen(trim($_POST['usn'] ?? '')) < 3)      $errors[] = 'USN / Roll Number is required.';
if ($email === '')                               $errors[] = 'A valid Email Address is required.';
if (!preg_match('/^[0-9]{10}$/', $phoneRaw))    $errors[] = 'Phone Number must be 10 digits.';
if (trim($_POST['dob'] ?? '') === '')            $errors[] = 'Date of Birth is required.';
if (trim($_POST['department'] ?? '') === '')     $errors[] = 'Department selection is required.';
if (trim($_POST['semester'] ?? '') === '')       $errors[] = 'Semester selection is required.';
if (trim($_POST['gender'] ?? '') === '')         $errors[] = 'Gender selection is required.';
if (strlen($addressRaw) < 5)                     $errors[] = 'Residential Address must be at least 5 characters.';

date_default_timezone_set('Asia/Kolkata');
$refId      = 'REG-' . date('Y') . '-' . strtoupper(substr(md5(uniqid('', true)), 0, 6));
$timestamp  = date('d M Y, h:i A \I\S\T');
$checksum   = strtoupper(substr(hash('sha256', $refId . $usn . $email), 0, 12));

$asciiReceipt = "+====================================================================+\n"
              . "|  REGISTRATION DOSSIER // SERVER VERIFIED                           |\n"
              . "+====================================================================+\n"
              . "|  REF ID     : " . str_pad($refId, 52) . " |\n"
              . "|  TIMESTAMP  : " . str_pad($timestamp, 52) . " |\n"
              . "|  CHECKSUM   : " . str_pad($checksum, 52) . " |\n"
              . "+--------------------------------------------------------------------+\n"
              . "|  FULL NAME  : " . str_pad(html_entity_decode($fullname, ENT_QUOTES, 'UTF-8'), 52) . " |\n"
              . "|  USN        : " . str_pad(html_entity_decode($usn, ENT_QUOTES, 'UTF-8'), 52) . " |\n"
              . "|  EMAIL      : " . str_pad(html_entity_decode($email, ENT_QUOTES, 'UTF-8'), 52) . " |\n"
              . "|  PHONE      : " . str_pad(html_entity_decode($phone, ENT_QUOTES, 'UTF-8'), 52) . " |\n"
              . "|  DOB        : " . str_pad(html_entity_decode($dob, ENT_QUOTES, 'UTF-8'), 52) . " |\n"
              . "|  GENDER     : " . str_pad(html_entity_decode($gender, ENT_QUOTES, 'UTF-8'), 52) . " |\n"
              . "|  DEPARTMENT : " . str_pad(html_entity_decode($department, ENT_QUOTES, 'UTF-8'), 52) . " |\n"
              . "|  SEMESTER   : " . str_pad(html_entity_decode($semester, ENT_QUOTES, 'UTF-8'), 52) . " |\n"
              . "|  SKILLS     : " . str_pad(html_entity_decode($skills, ENT_QUOTES, 'UTF-8'), 52) . " |\n"
              . "+====================================================================+";
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?php echo empty($errors) ? "Application Confirmed — $refId" : "Validation Error — Registration"; ?></title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="wrapper">
    <div class="top-bar">
      <span><?php echo empty($errors) ? "RECEIPT // $refId" : "VALIDATION // ERROR"; ?></span>
      <button id="themeToggle" class="theme-toggle" type="button">Dark</button>
    </div>

<?php if (!empty($errors)): ?>
    <header class="form-header">
      <span class="eyebrow">Submission Rejected / Server Verified</span>
      <h1>Incomplete Dossier</h1>
      <p>Please correct the following fields and resubmit your application.</p>
    </header>

    <section class="server-error-card">
      <ul class="server-error-list">
        <?php foreach ($errors as $err): ?>
          <li><?php echo htmlspecialchars($err, ENT_QUOTES, 'UTF-8'); ?></li>
        <?php endforeach; ?>
      </ul>
      <a href="index.html" class="btn-primary">&lt;- Return to Registration</a>
    </section>
  </main>
<?php else: ?>
    <header class="form-header">
      <span class="eyebrow">Submission Receipt / Server Verified</span>
      <h1>Registration Dossier</h1>
      <p>Your application has been processed and formatted below for your records.</p>
    </header>

    <div class="ascii-strip-wrap" aria-label="Unique Verification Waveform">
      <div class="ascii-strip-head">
        <span>VERIFIED // <?php echo $refId; ?></span>
        <span>HASH: <?php echo $checksum; ?></span>
      </div>
      <canvas id="receiptVerifyCanvas" style="display:block;width:100%;height:96px;"></canvas>
    </div>

    <section class="card">
      <div class="status-banner">
        <span class="status-ok">Status: Recorded</span>
        <span>Ref: <?php echo $refId; ?></span>
        <span><?php echo $timestamp; ?></span>
      </div>

      <table class="dossier-table">
        <tr>
          <th>Full Name</th>
          <td><?php echo $fullname; ?></td>
        </tr>
        <tr>
          <th>USN / Roll Number</th>
          <td><?php echo $usn; ?></td>
        </tr>
        <tr>
          <th>Email Address</th>
          <td><?php echo $email; ?></td>
        </tr>
        <tr>
          <th>Phone Number</th>
          <td><?php echo $phone; ?></td>
        </tr>
        <tr>
          <th>Date of Birth</th>
          <td><?php echo $dob; ?></td>
        </tr>
        <tr>
          <th>Gender</th>
          <td><?php echo $gender; ?></td>
        </tr>
        <tr>
          <th>Department</th>
          <td><?php echo $department; ?></td>
        </tr>
        <tr>
          <th>Semester</th>
          <td><?php echo $semester; ?></td>
        </tr>
        <tr>
          <th>Technical Skills</th>
          <td><?php echo $skills; ?></td>
        </tr>
        <tr>
          <th>Residential Address</th>
          <td><?php echo $address; ?></td>
        </tr>
      </table>

      <div class="qr-receipt-row">
        <div>
          <div class="eyebrow" style="margin-bottom:0.25rem;">Verification QR</div>
          <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--muted);">
            <?php echo $refId . ' &middot; ' . $usn; ?>
          </div>
        </div>
        <div id="receiptQr" class="qr-box" aria-label="Registration QR Code"></div>
      </div>

      <pre id="asciiCopySource" style="display:none;"><?php echo htmlspecialchars($asciiReceipt, ENT_QUOTES, 'UTF-8'); ?></pre>
      <div id="copyFeedback" class="copy-feedback">[ COPIED ] Plain-text ASCII receipt copied to clipboard.</div>

      <div class="actions">
        <a href="index.html" class="btn-secondary">&lt;- New Registration</a>
        <div class="btn-group">
          <button type="button" class="btn-secondary" id="copyAsciiBtn">[ Copy ASCII ]</button>
          <button type="button" class="btn-secondary" id="downloadTxtBtn">[ Download .TXT ]</button>
          <button type="button" class="btn-primary" onclick="window.print()">Print Receipt</button>
        </div>
      </div>
    </section>
<?php endif; ?>
  </main>

  <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  <script>
    $(document).ready(function () {
      const savedTheme = localStorage.getItem('editorial-theme') || 'light';
      $('html').attr('data-theme', savedTheme);
      $('#themeToggle').text(savedTheme === 'dark' ? 'Light' : 'Dark');

      $('#themeToggle').on('click', function () {
        const current = $('html').attr('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        $('html').attr('data-theme', next);
        localStorage.setItem('editorial-theme', next);
        $(this).text(next === 'dark' ? 'Light' : 'Dark');
      });

      $('#copyAsciiBtn').on('click', function () {
        const text = $('#asciiCopySource').text();
        navigator.clipboard.writeText(text).then(function () {
          $('#copyFeedback').fadeIn(150).delay(2200).fadeOut(300);
        });
      });

      $('#downloadTxtBtn').on('click', function () {
        const text = $('#asciiCopySource').text();
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '<?php echo $refId; ?>.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });

      // Dynamic QR Code
      if (typeof QRCode !== 'undefined') {
        new QRCode(document.getElementById('receiptQr'), {
          text: '<?php echo $refId . " | " . $usn . " | " . $timestamp; ?>',
          width: 82,
          height: 82,
          colorDark: '#141413',
          colorLight: '#FFFFFF'
        });
      }

      // Generative Halftone Verification Wave seeded by checksum
      const vCanvas = document.getElementById('receiptVerifyCanvas');
      if (vCanvas) {
        const ctx = vCanvas.getContext('2d');
        const seedHex = '<?php echo $checksum; ?>';
        const seed = parseInt(seedHex.slice(0, 6), 16) || 42;
        const chars = [' ', '.', ':', '-', '=', '+', '*', '#', '%', '@'];
        const colors = ['#1F5E3B', '#1D4ED8', '#EAB308', '#10B981'];
        let w = 0, h = 96, cols = 0, rows = 0, t = (seed % 100) * 0.1;
        const cellW = 10, cellH = 14;
        const ptr = { x: -999, y: -999, active: false };

        function resizeV() {
          const rect = vCanvas.parentElement.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          w = rect.width;
          vCanvas.width = Math.floor(w * dpr);
          vCanvas.height = Math.floor(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          cols = Math.ceil(w / cellW);
          rows = Math.ceil(h / cellH);
        }
        resizeV();
        $(window).on('resize', resizeV);
        $(vCanvas).on('mousemove', function (e) {
          const r = vCanvas.getBoundingClientRect();
          ptr.x = e.clientX - r.left;
          ptr.y = e.clientY - r.top;
          ptr.active = true;
        }).on('mouseleave', function () { ptr.active = false; });

        function drawV() {
          t += 0.025;
          const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          ctx.clearRect(0, 0, w, h);
          ctx.font = '500 12px "JetBrains Mono", monospace';
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'center';

          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const px = c * cellW + cellW * 0.5;
              const py = r * cellH + cellH * 0.5;
              let energy = (Math.sin(c * 0.12 + t) * Math.cos(r * 0.25 - t * 0.8) + 1) * 0.45;
              let boost = 0;
              if (ptr.active) {
                const dist = Math.hypot(px - ptr.x, py - ptr.y);
                if (dist < 100) {
                  boost = 1 - dist / 100;
                  energy += boost * 0.7;
                }
              }
              energy = Math.max(0, Math.min(1, energy));
              const ch = chars[Math.floor(energy * (chars.length - 1))];
              if (ch === ' ') continue;
              if (boost > 0.2 || energy > 0.68) {
                ctx.fillStyle = colors[(c + r + seed) % colors.length];
              } else {
                ctx.fillStyle = isDark ? 'rgba(242,240,234,0.3)' : 'rgba(20,20,19,0.25)';
              }
              ctx.fillText(ch, px, py);
            }
          }
          requestAnimationFrame(drawV);
        }
        requestAnimationFrame(drawV);
      }
    });
  </script>
</body>
</html>
