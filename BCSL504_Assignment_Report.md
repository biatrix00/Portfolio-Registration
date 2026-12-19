# VTU Web Technology Lab (BCSL504) — Programming Assignment Report

**Name:** Tharjun S  
**Institution:** Brindavan College of Engineering, Bengaluru (VTU)  
**Semester:** 5th Semester — B.Tech in Computer Science & Engineering  
**Course:** Web Technology Lab (`BCSL504`)  
**Submission Deadline:** 25/12/2026  

---

## Program 1: Multi-Page Resume & Bio-Data Website

### 1. Aim
To design, develop, and cloud-host a responsive, multi-page personal website containing a **Resume** and **Formal Bio-Data** using **HTML5**, **CSS3**, **JavaScript**, and **jQuery**, featuring interactive UI components, persistent dark/light theming, and print-ready PDF formatting.

### 2. Hosted URL
* **Live Website:** [https://tharjun-portfolio.onrender.com/index.html](https://tharjun-portfolio.onrender.com/index.html)

### 3. Technologies Used
* **HTML5:** Semantic multi-page structure (`index.html`, `resume.html`, `biodata.html`)
* **CSS3:** Custom properties (`:root`, `[data-theme="dark"]`), CSS Grid, Flexbox, responsive media queries, and `@media print` stylesheet (`style.css`)
* **JavaScript & jQuery (v3.7.1):** Minimalist preloader (`sessionStorage`), `localStorage` theme persistence, interactive HTML5 `<canvas>` animations (kinetic ASCII field & 3D halftone globe), Apple-style tab switcher, project category filtering, scroll-spy navigation, and copy-to-clipboard utilities (`script.js`)
* **Cloud Hosting:** Render Static Site

### 4. Source Code
*(Paste the contents of the following files from `program1-portfolio/` here when formatting your final PDF/Word document:)*
1. `program1-portfolio/index.html`
2. `program1-portfolio/resume.html`
3. `program1-portfolio/biodata.html`
4. `program1-portfolio/style.css`
5. `program1-portfolio/script.js`

### 5. Screenshots of Output
*(Insert screenshots captured from `https://tharjun-portfolio.onrender.com/` with the browser address bar visible:)*
* **Figure 1.1:** Home Page (`index.html`) — Editorial Hero, Kinetic ASCII Canvas, and Apple Window Tab Switcher.
* **Figure 1.2:** Resume Page (`resume.html`) — Education, Experience, Filterable Projects, Skills, and Scroll-Spy Rail.
* **Figure 1.3:** Bio-Data Page (`biodata.html`) — Interactive 3D Halftone Globe and Formal Particulars Table.
* **Figure 1.4:** Obsidian Dark Mode & Print Preview Output.

### 6. Conclusion
Successfully designed, implemented, and deployed a multi-page Resume and Bio-Data website on Render using HTML5, CSS3, JavaScript, and jQuery. The application demonstrates responsive grid layouts, DOM manipulation, client-side state persistence (`localStorage` and `sessionStorage`), interactive `<canvas>` graphics, and clean print styling.

---

## Program 2: Online Application / Registration Form (PHP)

### 1. Aim
To develop and cloud-host an interactive online application and registration web application using **HTML5**, **CSS3**, **JavaScript**, **jQuery**, and **PHP 8** that validates applicant details, submits data via HTTP `POST`, and displays a properly formatted registration dossier on the browser.

### 2. Hosted URL
* **Live Application:** [https://portfolio-registration.onrender.com/index.html](https://portfolio-registration.onrender.com/index.html)

### 3. Technologies Used
* **HTML5:** Accessible registration form with semantic fieldsets and `POST` submission (`index.html`)
* **CSS3:** Responsive two-column layout, focus rings, segmented completion bar, and print-ready receipt styling (`style.css`)
* **JavaScript & jQuery (v3.7.1):** Real-time client-side regex validation (email & 10-digit phone), 9-segment progress indicator, live dossier badge preview, and cursor-reactive `<canvas>` header
* **PHP 8 (`submit.php`):** Server-side validation, input sanitization (`htmlspecialchars`, `filter_var`), unique reference ID and SHA-256 checksum generation, IST timestamp formatting, and dynamic QR code (`qrcodejs`) + `.txt`/clipboard export
* **Cloud Hosting:** Render Web Service using `Dockerfile` (`php:8.2-apache`)

### 4. Source Code
*(Paste the contents of the following files from `program2-registration/` here when formatting your final PDF/Word document:)*
1. `program2-registration/index.html`
2. `program2-registration/submit.php`
3. `program2-registration/style.css`
4. `program2-registration/Dockerfile`

### 5. Screenshots of Output
*(Insert screenshots captured from `https://portfolio-registration.onrender.com/` with the browser address bar visible:)*
* **Figure 2.1:** Registration Form (`index.html`) — Filled Fields, 9-Segment Progress Bar, and Live Dossier Preview.
* **Figure 2.2:** Client-Side Validation — Inline error states on invalid/empty inputs.
* **Figure 2.3:** Server-Formatted Output (`submit.php`) — Confirmed Registration Dossier, Generative Waveform, and Verification QR Code.

### 6. Conclusion
Successfully built and deployed a full-stack PHP registration web application on Render using Docker. The system combines real-time jQuery client-side validation with secure PHP 8 server-side sanitization (`htmlspecialchars` and `filter_var`), displaying a structured, printable confirmation dossier with a unique reference ID and QR code upon submission.
