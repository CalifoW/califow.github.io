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

// Project clips: a fullscreen button on each, and clicking the clip does the same.
// The clip restarts with controls so it can be scrubbed; controls go away on exit.
const enterFullscreen = (video) => {
  if (video.requestFullscreen) return video.requestFullscreen().catch(() => {});
  if (video.webkitRequestFullscreen) return video.webkitRequestFullscreen();
  if (video.webkitEnterFullscreen) return video.webkitEnterFullscreen(); // iPhone Safari
};
const leaveControls = (video) => { if (!reduceMotion) video.controls = false; };
document.querySelectorAll('.media video').forEach(video => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'media-full';
  btn.setAttribute('aria-label', 'Watch this clip fullscreen');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  video.closest('.media').append(btn);
  const open = () => {
    video.controls = true;
    video.currentTime = 0;
    video.play().catch(() => {});
    enterFullscreen(video);
  };
  btn.addEventListener('click', open);
  video.addEventListener('click', () => { if (!document.fullscreenElement) open(); });
  video.addEventListener('webkitendfullscreen', () => leaveControls(video));
});
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) document.querySelectorAll('.media video').forEach(leaveControls);
});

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
