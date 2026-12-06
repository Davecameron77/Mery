(() => {
  const init = () => {
    const navToggle = document.querySelector('.nav-hamburger');
    const headerNav = document.querySelector('.header-nav');

    if (navToggle && headerNav) {
      const setMenuState = (isOpen) => {
        navToggle.classList.toggle('is-active', isOpen);
        headerNav.classList.toggle('is-active', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
      };

      navToggle.addEventListener('click', () => {
        const isOpen = !navToggle.classList.contains('is-active');
        setMenuState(isOpen);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navToggle.classList.contains('is-active')) {
          setMenuState(false);
          navToggle.focus();
        }
      });
    }

    const splashVideo = document.querySelector('.splash-bg');
    const splashPoster = document.querySelector('.splash-poster');

    if (splashVideo) {
      const showPosterFallback = () => {
        splashVideo.style.display = 'none';
        if (splashPoster) {
          splashPoster.classList.add('is-active');
        }
      };

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktopViewport = document.documentElement.clientWidth > 640;
      const videoSrc = splashVideo.dataset.src;

      if (isDesktopViewport && !prefersReducedMotion && videoSrc) {
        splashVideo.addEventListener('error', showPosterFallback, { once: true });
        splashVideo.muted = true;
        splashVideo.src = videoSrc;
        const playPromise = splashVideo.play();
        if (playPromise !== undefined) {
          playPromise.catch(showPosterFallback);
        }
      } else {
        showPosterFallback();
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
