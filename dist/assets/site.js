'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const mobile = matchMedia('(max-width:760px)');
const motion = matchMedia('(prefers-reduced-motion:reduce)');

// Toon het Belgische kalenderjaar, ook wanneer de pagina open blijft tijdens nieuwjaar.
const jaar = document.querySelector('time[data-jaar]');
if (jaar) {
  const brussel = new Intl.DateTimeFormat('nl-BE', { year: 'numeric', timeZone: 'Europe/Brussels' });
  function toonJaar() {
    const nu = new Date();
    const waarde = brussel.format(nu);
    jaar.textContent = waarde;
    jaar.dateTime = waarde;
    return nu;
  }
  let jaarTimer;
  function planJaar() {
    clearTimeout(jaarTimer);
    const nu = toonJaar();
    const volgendUur = 3600000 - nu.getTime() % 3600000;
    jaarTimer = setTimeout(planJaar, volgendUur + 25);
  }
  planJaar();
  window.addEventListener('pageshow', planJaar);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) planJaar(); });
}

// Hoofdnavigatie. Zowel toetsenbord, muis als aanraking worden ondersteund.
const hamburger = $('.hamburger');
const menu = $('#menu');
const dropdown = $('.dropdown');
const toggle = $('.services-btn');
const serviceLinks = $('#services-menu');
const expanded = el => el.getAttribute('aria-expanded') === 'true';
function services(open) {
  toggle.setAttribute('aria-expanded', String(open));
  serviceLinks.hidden = !open;
}
function navigation(open) {
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  if (!open) services(false);
}
hamburger.addEventListener('click', () => navigation(!expanded(hamburger)));
let viaHover = false;
toggle.addEventListener('click', () => {
  services(viaHover || !expanded(toggle));
  viaHover = false;
});
dropdown.addEventListener('pointerenter', event => {
  if (!mobile.matches && event.pointerType === 'mouse') {
    viaHover = !expanded(toggle);
    services(true);
  }
});
dropdown.addEventListener('pointerleave', () => {
  viaHover = false;
  if (!mobile.matches && !serviceLinks.contains(document.activeElement)) services(false);
});
toggle.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    services(true);
    $('a', serviceLinks).focus();
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (expanded(toggle)) {
    services(false);
    toggle.focus();
  } else if (expanded(hamburger)) {
    navigation(false);
    hamburger.focus();
  }
});
for (const name of ['focusin','pointerdown']) document.addEventListener(name, e => {
  if (!dropdown.contains(e.target)) services(false);
  if (!menu.contains(e.target) && !hamburger.contains(e.target)) navigation(false);
});
menu.addEventListener('click', e => { if (e.target.closest('a')) navigation(false); });
mobile.addEventListener('change', () => navigation(false));
window.addEventListener('pageshow', () => navigation(false));

// Video's blijven op hun stilstaande foto bij databesparing of verminderde beweging.
function initVideo(video) {
  const button = $('.pause', video.parentElement);
  const slow = navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || '');
  let manual = false, inView = false, stopped = false;
  function state(paused) {
    if (!button) return;
    button.classList.toggle('stopped', paused);
    button.setAttribute('aria-label', paused ? 'Video afspelen' : 'Video pauzeren');
    button.hidden = false;
  }
  function update() {
    const avoid = slow || motion.matches || (!button && mobile.matches);
    if (!inView || document.hidden || stopped || (avoid && !manual)) {
      video.pause();
      state(true);
      return;
    }
    if (!video.hasAttribute('src')) {
      video.muted = true;
      video.src = (mobile.matches && video.dataset.mobile) || video.dataset.src;
    }
    video.play().then(() => state(false)).catch(() => state(true));
  }
  video.addEventListener('playing', () => video.classList.add('ready'));
  video.addEventListener('error', () => { if (button) button.hidden = true; });
  button?.addEventListener('click', () => {
    manual = true;
    stopped = !video.paused;
    update();
  });
  const observer = new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    update();
  });
  observer.observe(video);
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
}
window.addEventListener('load', () => {
  if ('IntersectionObserver' in window) all('video[data-src]').forEach(initVideo);
});

// Schuifbare fotoreeksen en de grote fotoweergave.
const dialog = $('#lightbox');
if (dialog) {
  let pictures = [], current = 0;
  function show(n) {
    current = (n + pictures.length) % pictures.length;
    const link = pictures[current];
    const image = $('img', dialog);
    const alt = $('img', link).alt;
    image.src = link.href;
    image.alt = alt;
    $('figcaption', dialog).textContent = (current+1) + ' / ' + pictures.length + '  ·  ' + alt;
  }
  $('.close',dialog).onclick = () => dialog.close();
  $('.back',dialog).onclick = () => show(current-1);
  $('.forward',dialog).onclick = () => show(current+1);
  dialog.addEventListener('keydown', event => {
    if (event.key==='ArrowLeft') show(current-1);
    if (event.key==='ArrowRight') show(current+1);
  });
  dialog.addEventListener('click', event => { if (event.target===dialog) dialog.close(); });
  let gesture;
  dialog.addEventListener('touchstart', event => {gesture = event.touches.length===1 ? event.touches[0].clientX : null;}, {passive:true});
  dialog.addEventListener('touchend', event => {
    if (gesture === null || event.touches.length) return;
    const delta = event.changedTouches[0].clientX-gesture;
    if (Math.abs(delta)>55) show(current+(delta<0?1:-1));
    gesture = null;
  }, {passive:true});
  all('.gallery').forEach(section => {
    const track = $('.gallery-scroll',section);
    const links = all('.zoom',track);
    const dots = all('.dots button',section);
    const controls = $('.gallery-buttons',section);
    let at = 0, last = 0, step = 0;
    const go = n => {
      const index = (n + last+1) % (last+1);
      track.scrollTo({left:Math.min(track.scrollWidth-track.clientWidth,index*step),behavior:motion.matches?'auto':'smooth'});
    };
    function sync() {
      const rightEdge = track.scrollWidth-track.clientWidth;
      at = rightEdge-track.scrollLeft < 3 ? last : Math.max(0, Math.min(last, Math.round(track.scrollLeft/step)));
      dots.forEach((b,i) => {
        if (at===i) b.setAttribute('aria-current','true');
        else b.removeAttribute('aria-current');
        links[i].classList.toggle('selected',i===at);
      });
    }
    function layout() {
      step = Math.max(1, links[1].offsetLeft-links[0].offsetLeft);
      last = Math.min(links.length-1,Math.ceil((track.scrollWidth-track.clientWidth-3)/step));
      last = Math.max(0,last);
      controls.hidden = !last;
      dots.forEach((b,i)=> b.hidden = i>last);
      sync();
    }
    $('.back',section).onclick = () => go(at-1);
    $('.forward',section).onclick = () => go(at+1);
    dots.forEach((b,i) => {b.onclick = () => go(i);});
    links.forEach((a,i) => a.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      pictures = links;
      show(i);
      dialog.showModal();
    }));
    track.addEventListener('scroll', sync, {passive:true});
    new ResizeObserver(layout).observe(track);
    layout();
  });
}

// De bezoeker bevestigt het versturen in zijn eigen mailapp.
const form = $('#contact-form');
if (form) {
  const feedback = $('.mail-result',form);
  const copy = $('.copy-mail',form);
  const plain = $('textarea',feedback);
  form.addEventListener('input', () => {feedback.hidden = true;});
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const details = [...data].map(([label,value]) => label + ': ' + (String(value).trim() || '—')).join('\r\n');
    plain.value = details;
    copy.textContent = 'Bericht kopiëren';
    feedback.hidden = false;
    location.href = form.getAttribute('action') + '?subject=' + encodeURIComponent('Aanvraag via KS-Cleaning') + '&body=' + encodeURIComponent(details);
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(plain.value);
      copy.textContent = 'Bericht gekopieerd';
    } catch {
      plain.hidden = false;
      plain.select();
      copy.textContent = 'Selecteer en kopieer de tekst hieronder';
    }
  });
}
