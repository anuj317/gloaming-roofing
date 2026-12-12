/* Designed by Growigami.com */
/* This is a free template. For more amazing and personalized designs, visit Growigami.com. You are licensed to take these files and use them as you see fit. */
(function () {
  var d = document, w = window, root = d.documentElement;
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phoneQ = w.matchMedia('(max-width: 900px)');
  var fine = w.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var raf = w.requestAnimationFrame ? w.requestAnimationFrame.bind(w) : function (f) { return setTimeout(f, 16); };
  function all(sel, ctx) { return Array.prototype.slice.call((ctx || d).querySelectorAll(sel)); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  function splitLit(el) {
    if (el.getAttribute('data-split')) return;
    el.setAttribute('data-split', '1');
    var heading = /^H[1-6]$/.test(el.tagName);
    if (heading) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          var frag = d.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(function (tok) {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.appendChild(d.createTextNode(' ')); return; }
            var word = d.createElement('span');
            word.className = 'w';
            if (heading) word.setAttribute('aria-hidden', 'true');
            for (var i = 0; i < tok.length; i++) {
              var c = d.createElement('span');
              c.className = 'c';
              c.style.setProperty('--i', n++);
              c.textContent = tok.charAt(i);
              word.appendChild(c);
            }
            frag.appendChild(word);
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1) {
          walk(ch);
        }
      });
    })(el);
    el.style.setProperty('--st', clamp(1250 / Math.max(n, 1), 14, 40).toFixed(1) + 'ms');
  }

  function parseGlows(spec) {
    if (!spec) return [];
    return spec.split(';').map(function (s) {
      var p = s.split(',').map(Number);
      return { u: p[0], v: p[1], r: p[2], s: p[3] };
    });
  }

  function layoutGlows(fig) {
    var img = fig.querySelector('img');
    var holder = fig.querySelector('.glows');
    if (!img || !holder || !img.naturalWidth) return;
    var phone = phoneQ.matches;
    var spec = (phone && fig.getAttribute('data-glow-m')) || fig.getAttribute('data-glow') || '';
    var pos = ((phone && fig.getAttribute('data-pos-m')) || fig.getAttribute('data-pos') || '50 50').split(' ').map(Number);
    var bw = fig.clientWidth, bh = fig.clientHeight;
    if (!bw || !bh) return;
    if (fig._spec !== spec) {
      fig._spec = spec;
      holder.textContent = '';
      fig._blobs = parseGlows(spec).map(function (b, i) {
        var el = d.createElement('span');
        el.className = 'glow';
        el.style.setProperty('--k', i);
        el.style.setProperty('--gl', (0.5 + b.s * 0.55).toFixed(2));
        holder.appendChild(el);
        b.el = el;
        return b;
      });
    }
    var iw = img.naturalWidth, ih = img.naturalHeight;
    var sc = Math.max(bw / iw, bh / ih), dw = iw * sc, dh = ih * sc;
    var ox = (bw - dw) * pos[0] / 100, oy = (bh - dh) * pos[1] / 100;
    fig._blobs.forEach(function (b) {
      var size = Math.max(24, b.r * dw * 2);
      b.el.style.width = size + 'px';
      b.el.style.height = size + 'px';
      b.el.style.translate = (ox + b.u * dw - size / 2) + 'px ' + (oy + b.v * dh - size / 2) + 'px';
    });
  }

  function bindLantern(fig) {
    var host = fig.closest('.hero') || fig;
    var px = 0, py = 0, tick = false;
    host.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = fig.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      fig.classList.add('hot');
      if (!tick) {
        tick = true;
        raf(function () {
          tick = false;
          fig.style.setProperty('--lx', px + 'px');
          fig.style.setProperty('--ly', py + 'px');
        });
      }
    });
    host.addEventListener('pointerleave', function () { fig.classList.remove('hot'); });
  }

  var photos = all('.photo');
  photos.forEach(function (fig) {
    var img = fig.querySelector('img');
    var run = function () { layoutGlows(fig); };
    if (img) {
      if (img.complete) run();
      img.addEventListener('load', run);
    }
    if ('ResizeObserver' in w) new ResizeObserver(run).observe(fig);
    if (fine && !reduce) bindLantern(fig);
  });
  w.addEventListener('resize', function () { photos.forEach(layoutGlows); });

  var arm = [];
  if (!reduce) {
    all('[data-lit]').forEach(function (el) { splitLit(el); el.classList.add('arm'); arm.push(el); });
    all('.rv,.rule,.lamp,.lg,.photo:not([data-scrub]),.dot').forEach(function (el) { el.classList.add('arm'); arm.push(el); });
    all('.photo[data-scrub]').forEach(function (el) { el.classList.add('arm'); });
  } else {
    all('[data-lit]').forEach(function (el) { splitLit(el); });
  }
  root.classList.add('js');

  function light(el) { el.classList.add('on'); }
  if (!reduce) {
    if ('IntersectionObserver' in w) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { light(e.target); io.unobserve(e.target); }
        });
      }, { threshold: 0.16, rootMargin: '0px 0px -5% 0px' });
      var start = function () { arm.forEach(function (el) { io.observe(el); }); };
      var fired = false;
      var go = function () { if (!fired) { fired = true; start(); } };
      if (d.fonts && d.fonts.ready) { d.fonts.ready.then(go); setTimeout(go, 1100); } else { go(); }
    } else {
      arm.forEach(light);
    }
  }

  function relight(el) {
    el.classList.remove('on');
    void el.offsetWidth;
    el.classList.add('on');
  }

  var top = d.querySelector('.top');
  var dial = d.querySelector('.dial');
  var pq = all('.dial .pq');
  var scrubs = all('.photo[data-scrub]');
  var stepsEl = d.querySelector('.steps');
  var ticking = false;

  function onScroll() {
    ticking = false;
    var y = w.pageYOffset || root.scrollTop;
    var vh = w.innerHeight;
    var max = Math.max(1, root.scrollHeight - vh);
    var prog = clamp(y / max, 0, 1);
    if (top) {
      top.classList.toggle('solid', y > 24);
      top.style.setProperty('--sp', prog.toFixed(3));
    }
    if (dial) {
      dial.classList.toggle('show', y > vh * 0.55);
      pq.forEach(function (q, i) { q.classList.toggle('lit', prog > 0.1 + i * 0.26); });
    }
    scrubs.forEach(function (fig) {
      var r = fig.getBoundingClientRect();
      var lit = reduce ? 1 : clamp((vh * 0.98 - r.top) / (vh * 0.62), 0, 1);
      fig.style.setProperty('--lit', lit.toFixed(3));
    });
    if (stepsEl && phoneQ.matches) {
      var sr = stepsEl.getBoundingClientRect();
      stepsEl.style.setProperty('--fill', clamp((vh * 0.7 - sr.top) / Math.max(sr.height, 1), 0, 1).toFixed(3));
    }
  }
  function queue() { if (!ticking) { ticking = true; raf(onScroll); } }
  w.addEventListener('scroll', queue, { passive: true });
  w.addEventListener('resize', queue);
  onScroll();

  var burger = d.querySelector('.burger');
  var sheet = d.getElementById('sheet');
  var dock = d.querySelector('.dock');
  var lastFocus = null;
  function focusables() { return all('a[href],button', sheet).filter(function (e) { return e.offsetParent !== null || e === d.activeElement; }); }
  function setMenu(open) {
    if (!sheet || !burger) return;
    sheet.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    root.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastFocus = d.activeElement;
      all('[data-lit]', sheet).forEach(function (el) { if (!reduce) relight(el); });
      setTimeout(function () { var f = focusables(); if (f.length) f[0].focus(); }, 60);
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus();
    }
  }
  if (burger && sheet) {
    burger.addEventListener('click', function () { setMenu(!sheet.classList.contains('open')); });
    all('.sheet-x', sheet).forEach(function (b) { b.addEventListener('click', function () { setMenu(false); }); });
    all('a', sheet).forEach(function (a) { a.addEventListener('click', function () { if (a.getAttribute('href').charAt(0) === '#' || a.getAttribute('href').indexOf('#') > -1) setMenu(false); }); });
    d.addEventListener('keydown', function (e) {
      if (!sheet.classList.contains('open')) return;
      if (e.key === 'Escape') { setMenu(false); return; }
      if (e.key === 'Tab') {
        var f = focusables();
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    phoneQ.addEventListener('change', function (e) { if (!e.matches) setMenu(false); });
  }

  if (dock && 'IntersectionObserver' in w) {
    var hide = new Set();
    var heroBtn = d.querySelector('.hero .btn');
    var targets = all('#inquiry,.foot,.hero .btn,[data-dock-hide]');
    var upd = function () { dock.classList.toggle('show', hide.size === 0 && (w.pageYOffset || 0) > 40); };
    var dio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) hide.add(e.target); else hide.delete(e.target);
      });
      upd();
    }, { threshold: 0.05 });
    targets.forEach(function (t) { dio.observe(t); });
    w.addEventListener('scroll', function () { raf(upd); }, { passive: true });
    if (!heroBtn) dock.classList.add('show');
  }

  all('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    if (!q) return;
    var only = item.hasAttribute('data-mo');
    q.addEventListener('click', function () {
      if (only && !phoneQ.matches) return;
      var open = !item.classList.contains('open');
      item.classList.toggle('open', open);
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
      var lamp = item.querySelector('.lamp');
      if (lamp && open && !reduce) relight(lamp);
      var dot = item.querySelector('.dot');
      if (dot && open) dot.classList.add('on');
    });
  });
  function initFaq() {
    all('.faq').forEach(function (list) {
      var items = all('.faq-item', list);
      items.forEach(function (it, i) {
        var q = it.querySelector('.faq-q');
        var open = phoneQ.matches ? i === 0 : true;
        if (it.hasAttribute('data-mo') && !phoneQ.matches) open = true;
        it.classList.toggle('open', open);
        if (q) q.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }
  initFaq();
  phoneQ.addEventListener('change', initFaq);

  all('[data-tabs]').forEach(function (box) {
    var btns = all('.tabs button', box);
    var items = all('.aud-item', box);
    function pick(i) {
      btns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      items.forEach(function (it, k) { it.classList.toggle('act', k === i); });
    }
    btns.forEach(function (b, i) { b.addEventListener('click', function () { pick(i); }); });
    pick(0);
  });

  all('.grid4').forEach(function (g) {
    var bar = g.parentNode.querySelector('.cards-prog');
    if (!bar) return;
    g.addEventListener('scroll', function () {
      var m = g.scrollWidth - g.clientWidth;
      bar.style.setProperty('--cp', m > 0 ? (g.scrollLeft / m).toFixed(3) : 0);
    }, { passive: true });
  });

  var form = d.querySelector('.form');
  var topicBox = d.getElementById('iq');
  all('[data-topic]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (topicBox && !topicBox.value.trim()) topicBox.value = 'Topic: ' + a.getAttribute('data-topic') + '. ';
    });
  });
  if (form) {
    var nameF = form.querySelector('[name=name]');
    var mailF = form.querySelector('[name=email]');
    var phoneF = form.querySelector('[name=phone]');
    var status = form.querySelector('.status');
    function setErr(input, msg) {
      var holder = input.parentNode.querySelector('.err');
      if (holder) holder.textContent = msg;
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var hasMail = mailF.value.trim() !== '';
      var hasPhone = phoneF.value.trim() !== '';
      setErr(nameF, nameF.value.trim() ? '' : 'Please add your name.');
      if (!nameF.value.trim()) ok = false;
      if (!hasMail && !hasPhone) { setErr(mailF, 'Add an email address or a telephone number.'); ok = false; }
      else if (hasMail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailF.value.trim())) { setErr(mailF, 'That email address looks incomplete.'); ok = false; }
      else { setErr(mailF, ''); }
      if (!ok) {
        status.textContent = 'Please check the highlighted fields.';
        var bad = form.querySelector('[aria-invalid="true"]');
        if (bad) bad.focus();
        return;
      }
      status.textContent = 'Thank you, ' + nameF.value.trim() + '. This is a template demo, so no message was sent.';
      form.classList.add('sent');
    });
    all('input,textarea,select', form).forEach(function (f) {
      f.addEventListener('input', function () { if (f.getAttribute('aria-invalid') === 'true') setErr(f, ''); });
    });
  }

  all('.btn').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.setProperty('--bx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      b.style.setProperty('--by', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
  });

  if (!reduce) {
    all('.hero h1,.hero .rv').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < w.innerHeight && el.tagName === 'H1') { el.style.setProperty('--dl', '0.35s'); }
    });
  }
})();
