/* Ma solution — site script */
(function () {
  'use strict';

  /* ---------- Contact details: fill in once confirmed, empty values are not shown ---------- */
  var CONTACT = {
    instagram: 'ma.solution_design',
    phone: '',      // TODO-CONFIRM e.g. '079 000 00 00'
    email: '',      // TODO-CONFIRM e.g. 'contact@masolution.ch'
    whatsapp: ''    // TODO-CONFIRM digits only, e.g. '41790000000'
  };

  /* ---------- Reels from @ma.solution_design ---------- */
  var REELS = [
    ['DfMd-39Rcep', 'Cosapots, façonnés à la main', 'Fibre de verre, polyester, six teintes'],
    ['DfUk5_XRNp5', 'Conçu pour marquer les esprits', 'Cosapots pour les architectes et paysagistes'],
    ['DfhKCH2Rt16', 'Les seuls pots que l’on peut réparer', 'Ecopots et le papier de verre fin'],
    ['DfPH8eBR5hi', 'Ecopots Tokyo', 'Réservoir d’eau intégré'],
    ['DfJrYcGxgQB', 'Sofia, la jardinière murale', 'Pour l’intérieur comme l’extérieur'],
    ['DfRsreXRhFl', 'Ecopots Bruges au balcon', 'Préparer le printemps'],
    ['DfZzbq_IxyF', 'Le système d’auto-arrosage', 'Remplir le réservoir, c’est tout'],
    ['Dfrb8ijoJ9-', 'Repair Sponge', 'Rayures, taches et mousse effacées'],
    ['DfXXD2OoaaB', 'Mini Oslo', 'Des herbes fraîches en cuisine'],
    ['DfuKSnqMQE4', 'Morinda, pour les orchidées', 'Un fond surélevé qui laisse respirer'],
    ['DfelRcBIx1C', 'Le pied de sapin Ecopots', 'Des fêtes plus vertes'],
    ['DfmGfqJIFXc', 'Le stock Ecopots', 'Ecopots by Permapack AG']
  ];

  var doc = document.documentElement;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header ---------- */
  var hd = document.getElementById('hd');
  var burger = document.getElementById('burger');
  function onScroll() { hd.classList.toggle('is-scrolled', window.scrollY > 20); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', function () {
    var open = hd.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('#nav a').forEach(function (a) {
    a.addEventListener('click', function () { hd.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- direct contact lines ---------- */
  var direct = document.getElementById('direct');
  function line(href, k, v) {
    var a = document.createElement('a'); a.href = href;
    if (/^https/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
    a.innerHTML = '<span>' + k + '</span><span>' + v + '</span>';
    direct.insertBefore(a, direct.lastElementChild);
  }
  if (CONTACT.phone) line('tel:' + CONTACT.phone.replace(/\s/g, ''), 'Téléphone', CONTACT.phone);
  if (CONTACT.whatsapp) line('https://wa.me/' + CONTACT.whatsapp, 'WhatsApp', 'Écrire');
  if (CONTACT.email) line('mailto:' + CONTACT.email, 'E-mail', CONTACT.email);

  /* ---------- reels ---------- */
  var row = document.getElementById('reelRow');
  var ig = '<svg class="reel__ig" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>';
  REELS.forEach(function (r) {
    var a = document.createElement('a');
    a.className = 'reel';
    a.href = 'https://www.instagram.com/ma.solution_design/reel/' + r[0] + '/';
    a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<div class="reel__v"><img src="assets/reels/' + r[0] + '.webp" alt="" loading="lazy" width="540" height="960">' +
      '<video muted loop playsinline preload="none" poster="assets/reels/' + r[0] + '.webp" data-src="assets/reels/' + r[0] + '.mp4"></video>' + ig + '</div>' +
      '<h3>' + r[1] + '</h3><p>' + r[2] + '</p>';
    row.appendChild(a);
  });
  function step(dir) {
    var card = row.querySelector('.reel');
    var w = card ? card.getBoundingClientRect().width + 18 : 300;
    row.scrollBy({ left: dir * w * 2, behavior: reduced ? 'auto' : 'smooth' });
  }
  document.getElementById('reelPrev').addEventListener('click', function () { step(-1); });
  document.getElementById('reelNext').addEventListener('click', function () { step(1); });

  var vids = row.querySelectorAll('video');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v.src) { v.src = v.dataset.src; }
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else if (!v.paused) { v.pause(); }
      });
    }, { root: null, threshold: 0.35 });
    vids.forEach(function (v) { io.observe(v); });
  }

  /* ---------- collection view toggle ---------- */
  var coll = document.getElementById('coll');
  document.querySelectorAll('.view button').forEach(function (b) {
    b.addEventListener('click', function () {
      var scale = b.dataset.view === 'scale';
      coll.classList.toggle('show-scale', scale);
      document.querySelectorAll('.view button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
    });
  });

  /* ---------- brief -> Instagram DM ---------- */
  var form = document.getElementById('brief');
  var out = document.getElementById('briefOut');
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = new FormData(form);
    var lines = ['Bonjour Ma solution,', '', 'Je prépare un projet et je cherche des pots.'];
    function add(k, v) { v = (v || '').toString().trim(); if (v) lines.push('- ' + k + ' : ' + v); }
    add('Projet', f.get('type'));
    add('Gamme', f.get('gamme'));
    add('Quantité', f.get('qty'));
    add('Lieu', f.get('where'));
    add('Délai', f.get('when'));
    var msg = (f.get('msg') || '').toString().trim();
    if (msg) { lines.push('', msg); }
    var name = (f.get('name') || '').toString().trim();
    lines.push('', 'Merci' + (name ? ', ' + name : '') + '.');
    var text = lines.join('\n');

    var dm = 'https://ig.me/m/' + CONTACT.instagram;
    var done = function (copied) {
      out.innerHTML = (copied ? 'Message copié. Collez-le dans la conversation Instagram qui vient de s’ouvrir.' :
        'Copiez ce message, puis collez-le dans Instagram.') +
        ' <a class="link" href="' + dm + '" target="_blank" rel="noopener">Ouvrir Instagram</a>' +
        (CONTACT.email ? ' ou <a class="link" href="mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Projet de pots') + '&body=' + encodeURIComponent(text) + '">l’envoyer par e-mail</a>' : '') +
        '<pre></pre>';
      out.querySelector('pre').textContent = text;
      out.classList.add('is-on');
    };
    var win = window.open(dm, '_blank', 'noopener');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    } else { done(false); }
    if (!win) { /* popup blocked: the link in the message still works */ }
  });

  document.getElementById('yr').textContent = new Date().getFullYear();

  /* ---------- motion ---------- */
  function clearIntro() { doc.classList.remove('pre-intro'); }
  if (reduced || !window.gsap || !window.ScrollTrigger) { clearIntro(); return; }

  var gsap = window.gsap; var ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  var late = performance.now() > 2300; // the CSS failsafe already showed the hero

  // hero intro
  var heroEls = document.querySelectorAll('[data-hero]');
  var heroImg = document.getElementById('heroImg');
  if (!late) {
    gsap.set(heroEls, { opacity: 0, y: 24 });
    gsap.set(heroImg, { scale: 1.08 });
    clearIntro();
    gsap.to(heroEls, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.09, delay: 0.05 });
    gsap.to(heroImg, { scale: 1, duration: 2.2, ease: 'power2.out' });
  } else { clearIntro(); }
  gsap.to(heroImg, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero__media', start: 'top top', end: 'bottom top', scrub: true } });

  // tones
  gsap.from('.tone i', { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'power3.out', stagger: 0.06,
    scrollTrigger: { trigger: '.tones', start: 'top 92%', once: true } });

  // generic reveals (skip anything already on screen at load)
  var vh = window.innerHeight;
  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    if (el.getBoundingClientRect().top < vh * 0.92) return;
    gsap.set(el, { opacity: 0, y: 30 });
    ST.create({ trigger: el, start: 'top 90%', once: true,
      onEnter: function () { gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }); } });
  });

  // image veils: a paper panel slides off, the image itself is never clipped
  document.querySelectorAll('[data-veil]').forEach(function (fig) {
    if (fig.getBoundingClientRect().top < vh * 0.9) return;
    var v = document.createElement('span'); v.className = 'veil'; fig.appendChild(v);
    var bg = getComputedStyle(fig.closest('section')).backgroundColor;
    if (bg && bg !== 'rgba(0, 0, 0, 0)') v.style.background = bg;
    ST.create({ trigger: fig, start: 'top 85%', once: true,
      onEnter: function () { gsap.to(v, { scaleY: 0, duration: 1.2, ease: 'power3.inOut', onComplete: function () { v.remove(); } }); } });
  });

  // parallax inside frames
  document.querySelectorAll('[data-parallax]').forEach(function (img) {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // range ladder line draws across
  var fill = document.getElementById('ladderFill');
  if (fill) {
    gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: '.ladder', start: 'top 80%', end: 'top 30%', scrub: true } });
  }

  // collection images: slow settle
  gsap.utils.toArray('.model__img').forEach(function (m) {
    gsap.fromTo(m.querySelectorAll('img'), { scale: 1.06 }, { scale: 1, ease: 'none',
      scrollTrigger: { trigger: m, start: 'top bottom', end: 'center center', scrub: true } });
  });

  // craft: horizontal track pinned on wide screens, native swipe on small ones
  var pin = document.getElementById('craftPin');
  var track = document.getElementById('craftTrack');
  ST.matchMedia({
    '(min-width: 901px)': function () {
      pin.classList.add('is-pinned');
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      var tw = gsap.to(track, { x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: { trigger: pin, start: 'center center', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
      return function () { pin.classList.remove('is-pinned'); tw.kill(); gsap.set(track, { x: 0 }); };
    }
  });

  window.addEventListener('load', function () { ST.refresh(); });
})();
