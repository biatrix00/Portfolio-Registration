$(document).ready(function () {
  // 0. Smooth Page-Transition Cross-Fade
  $('body').addClass('page-ready');
  $('a[href$=".html"]').on('click', function (e) {
    const href = $(this).attr('href');
    if (!href || href.startsWith('#') || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    $('body').removeClass('page-ready').addClass('page-leaving');
    setTimeout(function () {
      window.location.href = href;
    }, 210);
  });

  // 1. Theme Initialization & Persistence
  const savedTheme = localStorage.getItem('editorial-theme') || 'light';
  $('html').attr('data-theme', savedTheme);
  updateToggleLabel(savedTheme);

  $('#themeToggle').on('click', function () {
    const current = $('html').attr('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    $('html').attr('data-theme', next);
    localStorage.setItem('editorial-theme', next);
    updateToggleLabel(next);
  });

  function updateToggleLabel(theme) {
    $('#themeToggle').text(theme === 'dark' ? 'Light' : 'Dark');
  }

  // 2. Minimalist Kinetic Preloader (plays once per session via sessionStorage)
  const $preloader = $('#preloader');
  if ($preloader.length && !sessionStorage.getItem('editorial-preloaded')) {
    const glyphSteps = ['·', ':', '-', '=', '+', '*', '#', '%', '@'];
    const states = ['INITIALIZING', 'LOADING ASSETS', 'CALIBRATING', 'READY'];
    let progress = 0;

    const tick = setInterval(function () {
      progress += Math.floor(Math.random() * 9) + 5;
      if (progress >= 100) progress = 100;

      $('#preloaderPercent').text(String(progress).padStart(3, '0'));
      $('#preloaderFill').css('width', progress + '%');

      const stateIdx = Math.min(states.length - 1, Math.floor((progress / 100) * states.length));
      $('#preloaderStatus').text(states[stateIdx]);

      const activeCount = Math.round((progress / 100) * 12);
      let glyphStr = '';
      for (let i = 0; i < 12; i++) {
        if (i < activeCount) {
          const g = glyphSteps[Math.min(glyphSteps.length - 1, Math.floor((progress / 100) * (glyphSteps.length - 1)))];
          glyphStr += g + ' ';
        } else {
          glyphStr += '· ';
        }
      }
      $('#preloaderGlyphs').text(glyphStr.trim());

      if (progress === 100) {
        clearInterval(tick);
        sessionStorage.setItem('editorial-preloaded', 'true');
        setTimeout(function () {
          $preloader.addClass('done');
          triggerReveals();
          setTimeout(function () {
            $preloader.remove();
          }, 800);
        }, 220);
      }
    }, 45);
  } else {
    $preloader.remove();
    triggerReveals();
  }

  // 3. Staggered Section Reveal
  function triggerReveals() {
    $('.reveal').each(function (index) {
      const el = $(this);
      setTimeout(function () {
        el.addClass('visible');
      }, index * 85);
    });
  }

  // 4. Apple Window Tab Switcher (Index Page) + Keyboard Arrow Support
  $('.apple-tab-btn').on('click', function () {
    const targetId = $(this).data('pane');
    $('.apple-tab-btn').removeClass('active').attr('aria-selected', 'false');
    $(this).addClass('active').attr('aria-selected', 'true');
    $('.apple-pane').removeClass('active');
    $('#' + targetId).addClass('active');
  }).on('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const $tabs = $('.apple-tab-btn');
      const idx = $tabs.index(this);
      const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % $tabs.length : (idx - 1 + $tabs.length) % $tabs.length;
      $tabs.eq(nextIdx).focus().click();
    }
  });

  // 4b. Scroll Reading Progress Hairline + Scroll-Spy Rail
  if ($('#scrollProgress').length || $('.spy-link').length) {
    $(window).on('scroll', function () {
      const scrollTop = $(window).scrollTop();
      const docHeight = $(document).height() - $(window).height();
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      $('#scrollProgress').css('width', pct.toFixed(1) + '%');

      if ($('.spy-link').length) {
        let activeId = '';
        $('section.section-row[id]').each(function () {
          if (scrollTop + 160 >= $(this).offset().top) {
            activeId = $(this).attr('id');
          }
        });
        if (activeId) {
          $('.spy-link').removeClass('active');
          $(`.spy-link[href="#${activeId}"]`).addClass('active');
        }
      }
    });
  }

  // 4c. Copy-to-Clipboard Inline Pills
  $('.copy-inline').on('click', function () {
    const val = $(this).data('copy');
    const $toast = $(this).next('.copy-toast');
    if (navigator.clipboard && val) {
      navigator.clipboard.writeText(val).then(function () {
        $toast.addClass('show');
        setTimeout(function () { $toast.removeClass('show'); }, 1600);
      });
    }
  });

  // 5. Print / Save PDF & Print Preview Toggle
  $('#printDoc').on('click', function () {
    window.print();
  });

  $('#printPreviewBtn').on('click', function () {
    $('body').toggleClass('print-preview-mode');
    const active = $('body').hasClass('print-preview-mode');
    $(this).text(active ? 'Exit Preview' : 'Print Preview');
  });

  // 5b. Resume Project Filter Pills
  $('.filter-pill').on('click', function () {
    $('.filter-pill').removeClass('active');
    $(this).addClass('active');
    const filter = $(this).data('filter');
    $('.project-entry').each(function () {
      const cat = $(this).data('category');
      if (filter === 'all' || cat === filter) {
        $(this).stop(true, true).fadeIn(180);
      } else {
        $(this).stop(true, true).fadeOut(140);
      }
    });
  });

  // 5d. Signature Ink-Stroke Replay (Bio-Data)
  $('#signatureTrigger').on('click', function () {
    const $sig = $('#signatureName');
    $sig.removeClass('ink-animate');
    void $sig[0].offsetWidth; // trigger reflow
    $sig.addClass('ink-animate');
  });

  // 5e. Magnetic CTA Buttons
  $('.magnetic-btn').on('mousemove', function (e) {
    const rect = this.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
    $(this).css('transform', `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`);
  }).on('mouseleave', function () {
    $(this).css('transform', '');
  });

  // 5f. Global Keyboard Shortcuts ([T] Theme, [1][2][3] Pages)
  $(document).on('keydown', function (e) {
    if ($(e.target).is('input, textarea, select')) return;
    const k = e.key.toLowerCase();
    if (k === 't') $('#themeToggle').click();
    else if (k === '1') window.location.href = 'index.html';
    else if (k === '2') window.location.href = 'resume.html';
    else if (k === '3') window.location.href = 'biodata.html';
  });

  // 6. Interactive Kinetic ASCII Canvas Field (Program 1 Hero)
  const canvas = document.getElementById('asciiField');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const chars = [' ', '.', ':', '-', '=', '+', '*', '#', '%', '@'];
    const studioColors = ['#1D4ED8', '#2563EB', '#EAB308', '#F59E0B', '#DC2626', '#10B981'];

    let paletteMode = 'studio';
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    const cellW = 11;
    const cellH = 15;

    const pointer = { x: -9999, y: -9999, active: false };
    const pulses = [];

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cellW);
      rows = Math.ceil(height / cellH);
    }

    resizeCanvas();
    $(window).on('resize', resizeCanvas);

    $(canvas).on('mousemove', function (e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      $('#cursorReadout').text(
        `CURSOR: [ ${String(Math.round(pointer.x)).padStart(3, '0')} , ${String(Math.round(pointer.y)).padStart(3, '0')} ]`
      );
    });

    $(canvas).on('mouseleave', function () {
      pointer.active = false;
      $('#cursorReadout').text('CURSOR: [ --- , --- ]');
    });

    $(canvas).on('click', function (e) {
      const rect = canvas.getBoundingClientRect();
      pulses.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        strength: 1
      });
    });

    $('#pulseBtn').on('click', function () {
      pulses.push({
        x: width * 0.5,
        y: height * 0.5,
        radius: 0,
        strength: 1.2
      });
    });

    $('.chip-btn[data-palette]').on('click', function () {
      $('.chip-btn[data-palette]').removeClass('active');
      $(this).addClass('active');
      paletteMode = $(this).data('palette');
    });

    let t = 0;
    function render() {
      t += 0.025;
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.clearRect(0, 0, width, height);
      ctx.font = '500 13px "JetBrains Mono", monospace';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';

      // Update expanding click pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        pulses[p].radius += 7;
        pulses[p].strength *= 0.965;
        if (pulses[p].strength < 0.04) pulses.splice(p, 1);
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = c * cellW + cellW * 0.5;
          const py = r * cellH + cellH * 0.5;

          // Layered organic wave field
          const wave1 = Math.sin(c * 0.085 + t) * Math.cos(r * 0.14 - t * 0.7);
          const wave2 = Math.sin((c + r) * 0.06 - t * 1.1) * 0.5;
          let energy = (wave1 + wave2 + 1.5) / 3; // normalized ~0..1

          // Cursor magnetic ripple
          let cursorBoost = 0;
          if (pointer.active) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) {
              cursorBoost = (1 - dist / 140);
              energy += cursorBoost * 0.65 * Math.sin(dist * 0.09 - t * 4) + cursorBoost * 0.45;
            }
          }

          // Click shockwaves
          for (let p = 0; p < pulses.length; p++) {
            const dx = px - pulses[p].x;
            const dy = py - pulses[p].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const ring = Math.exp(-Math.pow((dist - pulses[p].radius) / 28, 2));
            energy += ring * pulses[p].strength * 0.9;
            cursorBoost = Math.max(cursorBoost, ring * pulses[p].strength);
          }

          energy = Math.max(0, Math.min(1, energy));
          const charIndex = Math.floor(energy * (chars.length - 1));
          const ch = chars[charIndex];
          if (ch === ' ') continue;

          if (paletteMode === 'studio') {
            if (cursorBoost > 0.18 || energy > 0.64) {
              const colorIdx = Math.floor((Math.abs(Math.sin(c * 0.12 + r * 0.1 + t * 0.5))) * studioColors.length) % studioColors.length;
              ctx.fillStyle = studioColors[colorIdx];
            } else {
              ctx.fillStyle = isDark ? 'rgba(242, 240, 234, 0.35)' : 'rgba(20, 20, 19, 0.28)';
            }
          } else {
            const alpha = 0.2 + energy * 0.8;
            ctx.fillStyle = isDark
              ? `rgba(242, 240, 234, ${alpha.toFixed(2)})`
              : `rgba(20, 20, 19, ${alpha.toFixed(2)})`;
          }

          ctx.fillText(ch, px, py);
        }
      }

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  // 7. Apple Window Tab Visual Canvases (CV.DOC & BD.DOC)
  function initPaneCanvas(id, mode) {
    const c = document.getElementById(id);
    if (!c) return;
    const ctx = c.getContext('2d');
    const accent = ['#1D4ED8', '#EAB308', '#10B981', '#DC2626'];
    let w = 0, h = 190, t = 0;
    const ptr = { x: -999, y: -999, active: false };

    function resize() {
      const rect = c.parentElement.getBoundingClientRect();
      if (rect.width === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    $(window).on('resize', resize);
    $('.apple-tab-btn').on('click', function () {
      setTimeout(resize, 20);
    });

    $(c).on('mousemove', function (e) {
      const r = c.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.active = true;
    }).on('mouseleave', function () { ptr.active = false; });

    function draw() {
      if (w === 0) {
        requestAnimationFrame(draw);
        return;
      }
      t += 0.03;
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.clearRect(0, 0, w, h);

      if (mode === 'matrix') {
        const cols = 18;
        const rows = 9;
        const cw = w / cols;
        const ch = h / rows;
        for (let r = 0; r < rows; r++) {
          for (let col = 0; col < cols; col++) {
            const px = col * cw + cw * 0.5;
            const py = r * ch + ch * 0.5;
            let val = (Math.sin(col * 0.45 + t) * Math.cos(r * 0.6 - t * 0.8) + 1) * 0.5;
            let boost = 0;
            if (ptr.active) {
              const d = Math.hypot(px - ptr.x, py - ptr.y);
              if (d < 85) boost = 1 - d / 85;
            }
            const radius = 1.4 + val * 2.3 + boost * 2.5;
            ctx.beginPath();
            ctx.arc(px, py, radius, 0, Math.PI * 2);
            if (boost > 0.25 || val > 0.78) {
              ctx.fillStyle = accent[(col + r) % accent.length];
            } else {
              const a = 0.14 + val * 0.45;
              ctx.fillStyle = isDark ? `rgba(242,240,234,${a})` : `rgba(20,20,19,${a})`;
            }
            ctx.fill();
          }
        }
      } else {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rings = 5;
        for (let ring = 1; ring <= rings; ring++) {
          const rad = ring * 15;
          const dots = ring * 8;
          const dir = ring % 2 === 0 ? 1 : -1;
          for (let i = 0; i < dots; i++) {
            const ang = (i / dots) * Math.PI * 2 + t * 0.35 * dir;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            let boost = 0;
            if (ptr.active) {
              const d = Math.hypot(px - ptr.x, py - ptr.y);
              if (d < 75) boost = 1 - d / 75;
            }
            ctx.beginPath();
            ctx.arc(px, py, 1.5 + boost * 2.2, 0, Math.PI * 2);
            if (boost > 0.2 || (ring === rings && i % 4 === 0)) {
              ctx.fillStyle = accent[(ring + i) % accent.length];
            } else {
              const a = 0.18 + (ring / rings) * 0.45;
              ctx.fillStyle = isDark ? `rgba(242,240,234,${a})` : `rgba(20,20,19,${a})`;
            }
            ctx.fill();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  initPaneCanvas('cvPreviewCanvas', 'matrix');
  initPaneCanvas('bdPreviewCanvas', 'orbit');
});
