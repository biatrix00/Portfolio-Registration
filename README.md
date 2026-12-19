# Web Programming Lab Assignment — Mission Control & Boarding-Pass Apps

Two web applications built strictly with **HTML5, CSS3, Vanilla JavaScript, jQuery (CDN), and PHP 8** (no frameworks or build tools).

---

## Folder Structure

```text
.
├── resume-site/                 # Project 1: Static Multi-Page Portfolio
│   ├── index.html               # Hero, boot sequence, role rotator, Ctrl+K palette
│   ├── resume.html              # Animated skill bars, timeline, 3D tilt cards, print CSS
│   ├── biodata.html             # Flippable 3D ID card + printable bio-data tables
│   ├── projects.html            # 6 projects with jQuery category filters
│   ├── contact.html             # jQuery-validated contact form
│   ├── style.css                # Shared Mission Control dark/light stylesheet
│   └── script.js                # Shared jQuery + constellation canvas + Ctrl+K logic
│
└── registration-app/            # Project 2: INNOVATRIUM '26 Registration
    ├── index.html               # 3-step form + live boarding-pass preview
    ├── submit.php               # PHP 8 server-side validation, QR pass & confetti
    ├── style.css                # Mission Control + boarding-pass + print CSS
    ├── script.js                # jQuery step validation, shake & live preview
    └── Dockerfile               # php:8.3-apache container for Render deployment
```

---

## How to Run Locally

### Project 1 (`resume-site/`)
Open `resume-site/index.html` directly in your browser, or serve it with PHP/VS Code Live Server:
```bash
cd resume-site
php -S localhost:8001
```
Visit `http://localhost:8001`.

### Project 2 (`registration-app/`)
PHP is required to process `submit.php`:
```bash
cd registration-app
php -S localhost:8000
```
Visit `http://localhost:8000`.

---

## Deployment Steps

### Project 1 (`resume-site/`) — Netlify / Vercel / GitHub Pages
1. Push `resume-site/` to a GitHub repository.
2. **Netlify / Vercel**: Connect the repo, set the publish/root directory to `resume-site`, leave build command empty, and deploy.
3. **GitHub Pages**: Go to **Settings > Pages**, select the branch and `/resume-site` (or root if pushed as its own repo), and save.

### Project 2 (`registration-app/`) — InfinityFree or Render
* **Option A: Render (Docker — Recommended)**
  1. Push `registration-app/` (including `Dockerfile` with `FROM php:8.3-apache`) to GitHub.
  2. On [Render](https://render.com), click **New > Web Service**, connect your repo, and choose **Docker** as the runtime.
  3. Set Root Directory to `registration-app` and deploy on the Free tier.
* **Option B: InfinityFree (Shared PHP Hosting)**
  1. Create a free account and hosting domain on InfinityFree.
  2. Open **File Manager** (or FTP) and upload the contents of `registration-app/` into `htdocs/`.
  3. Visit your domain to test the form and `submit.php`.

---

## College Lab Report Outline

### Experiment 1: Multi-Page Resume & Bio-Data Website (`resume-site/`)
1. **Aim**: To design and implement a responsive, multi-page personal resume and bio-data website using HTML5, CSS3, JavaScript, and jQuery featuring a theme toggle, command palette, interactive canvas, and print-ready formatting.
2. **Source Code**:
   * Structure: `index.html`, `resume.html`, `biodata.html`, `projects.html`, `contact.html`
   * Presentation: `style.css` (CSS Grid, Flexbox, glassmorphism, `@media print`)
   * Behavior: `script.js` (jQuery boot sequence, `Ctrl+K` palette, scroll-triggered skill bars, 3D tilt, constellation canvas)
3. **Screenshots**:
   * Boot-sequence terminal & Hero section (`index.html`)
   * `Ctrl+K` command palette open
   * Resume page with animated skill bars & timeline (`resume.html`)
   * Flippable 3D ID card & printable bio-data table (`biodata.html`)
   * Light Mode & Print Preview output
4. **Conclusion**: Successfully built an accessible, framework-free multi-page portfolio and formal bio-data site demonstrating DOM manipulation, persistent state (`localStorage`/`sessionStorage`), and responsive print CSS.

### Experiment 2: Online Tech Fest Registration Form (`registration-app/`)
1. **Aim**: To develop a multi-step online registration application using HTML5, CSS3, jQuery, and PHP 8 that validates user input on both client and server sides and generates a printable boarding-pass receipt with a QR code.
2. **Source Code**:
   * Form & Preview UI: `index.html`
   * Styling & Print CSS: `style.css`
   * Client Validation & Live Preview: `script.js`
   * Server Validation & Pass Generation: `submit.php`
3. **Screenshots**:
   * Multi-step form (Steps 1, 2, 3) with live boarding-pass preview
   * Inline jQuery validation errors with shake animation
   * Server-side validation error page (tested with JS disabled / bad input)
   * Confirmed boarding pass with QR code, confetti, and Print/Download view
4. **Conclusion**: Successfully implemented a progressive-enhancement registration workflow combining jQuery real-time validation with secure PHP 8 server-side sanitization (`htmlspecialchars`, `filter_var`) and dynamic receipt generation.
