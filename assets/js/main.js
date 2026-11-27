// Califo portfolio: small enhancements only, the page works without JS.

// Nav background once the page is scrolled
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Clips: play only while on screen (saves CPU and data), never with reduced motion
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clips = document.querySelectorAll('video[data-autoplay]');
if (reduceMotion) {
  clips.forEach(v => { v.controls = true; });
} else if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.play().catch(() => {});
      else entry.target.pause();
    }
  }, { threshold: 0.35 });
  clips.forEach(v => io.observe(v));
}

// Copy the Discord handle
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const label = btn.querySelector('[data-copy-label]');
    if (!label) return;
    label.textContent = 'Copied!';
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { label.textContent = 'Copy'; }, 1600);
  });
});

document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
