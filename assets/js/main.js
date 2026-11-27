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

// Showreel sound: browsers only autoplay muted, so sound is opt-in and restarts the reel from the top
const reel = document.querySelector('.reel-video');
const soundBtn = document.querySelector('.reel-sound');
if (reel && soundBtn) {
  const label = soundBtn.querySelector('.reel-sound-label');
  soundBtn.addEventListener('click', () => {
    const turnOn = reel.muted;
    reel.muted = !turnOn;
    if (turnOn) {
      reel.volume = 0.6;
      reel.currentTime = 0;
      reel.play().catch(() => {});
    }
    soundBtn.setAttribute('aria-pressed', String(turnOn));
    label.textContent = turnOn ? 'Sound off' : 'Sound on';
  });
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
