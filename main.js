(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const videos = [...document.querySelectorAll('video[data-loop]')];
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !e.target.dataset.userPaused) e.target.play().catch(() => {});
        else if (!e.isIntersecting) e.target.pause();
      });
    }, { threshold: .5 });
    videos.forEach(v => {
      v.muted = true;
      v.addEventListener('pause', () => { if (!v.ended && v.getBoundingClientRect().top >= 0 && v.getBoundingClientRect().bottom <= window.innerHeight) v.dataset.userPaused = '1'; });
      v.addEventListener('play', () => { delete v.dataset.userPaused; });
      observer.observe(v);
    });
  }
})();
