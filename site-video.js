(() => {
  // The consultation dialog manages its own playback in home.js.
  const videos = document.querySelectorAll('video[muted][loop]:not(.talk-video)');
  if (!videos.length) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();

  function sync(video) {
    if (motion.matches || document.hidden || !visible.has(video)) {
      video.pause();
    } else {
      video.play().catch(() => {
        // The poster remains visible when the browser blocks playback.
      });
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio >= 0.05) visible.add(target);
        else visible.delete(target);
        sync(target);
      }
    }, { threshold: 0.05 });
    videos.forEach(video => observer.observe(video));
  } else {
    videos.forEach(video => {
      if (!video.getClientRects().length) return;
      visible.add(video);
      sync(video);
    });
  }
  const syncVisible = () => visible.forEach(sync);
  motion.addEventListener('change', syncVisible);
  document.addEventListener('visibilitychange', syncVisible);
})();
