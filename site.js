'use strict';
const nav = document.querySelector('.nav');
const menu = document.querySelector('.menu');
const theme = document.querySelector('.theme');
const root = document.documentElement;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero-bg');
const motionButton = document.querySelector('.motion');

function updateNav() { nav.classList.toggle('solid', scrollY > innerHeight * 0.6); }
addEventListener('scroll', updateNav, {passive: true});
updateNav();
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
try { const t = localStorage.getItem('steeringrsi-theme'); if (t) root.dataset.theme = t; } catch {}
theme.addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('steeringrsi-theme', root.dataset.theme); } catch {}
});

let heroAllowed = !motion.matches;
function syncHero() {
  const visible = hero.getBoundingClientRect().bottom > 0 && !document.hidden;
  if (heroAllowed && visible) {
    if (!hero.getAttribute('src')) hero.src = hero.dataset.src;
    hero.play().catch(() => {});
  } else hero.pause();
  motionButton.textContent = heroAllowed ? 'Pause' : 'Play';
  motionButton.setAttribute('aria-label', motionButton.textContent + ' background video');
}
motionButton.addEventListener('click', () => { heroAllowed = !heroAllowed; syncHero(); });
new IntersectionObserver(syncHero).observe(hero);
document.addEventListener('visibilitychange', syncHero);
motion.addEventListener('change', () => { heroAllowed = !motion.matches; syncHero(); });
syncHero();
const view = document.querySelector('.viewer');
const mediaHost = document.querySelector('#viewer-media');
const caption = document.querySelector('#viewer-caption');
const previews = new IntersectionObserver(entries => {
  for (const e of entries) {
    const v = e.target;
    if (!e.isIntersecting || motion.matches || view.open) { v.pause(); continue; }
    if (!v.getAttribute('src')) v.src = v.dataset.src;
    v.play().catch(() => {});
  }
}, {threshold: 0.35});
document.querySelectorAll('video.lazy').forEach(v => previews.observe(v));
for (const link of document.querySelectorAll('a.zoom')) {
  link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const isVideo = new URL(link.href).pathname.endsWith('.mp4');
    const media = document.createElement(isVideo ? 'video' : 'img');
    caption.textContent = link.dataset.label;
    if (isVideo) {
      media.poster = link.href.replace('/videos/', '/posters/').replace(/\.mp4$/, '.jpg');
      media.controls = true; media.playsInline = true; media.muted = true;
      media.loop = true; media.setAttribute('aria-label', link.dataset.label);
    } else media.alt = link.dataset.label;
    media.src = link.href;
    mediaHost.replaceChildren(media);
    document.querySelectorAll('video.lazy').forEach(v => v.pause());
    view.showModal();
    if (isVideo) media.play().catch(() => {});
  });
}
view.querySelector('.lb-x').addEventListener('click', () => view.close());
view.addEventListener('click', e => { if (e.target === view) view.close(); });
view.addEventListener('close', () => {
  const v = mediaHost.querySelector('video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
  mediaHost.replaceChildren();
  document.querySelectorAll('video.lazy').forEach(v => { previews.unobserve(v); previews.observe(v); });
});
const copy = document.querySelector('.copy');
copy.addEventListener('click', async () => {
  const block = document.querySelector('#bibtex');
  try {
    await navigator.clipboard.writeText(block.innerText);
    copy.textContent = 'Copied';
  } catch {
    const selection = getSelection(); const range = document.createRange();
    range.selectNodeContents(block); selection.removeAllRanges(); selection.addRange(range);
    copy.textContent = 'Selected';
  }
  setTimeout(() => { copy.textContent = 'Copy'; }, 1800);
});
