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

    if (splashVideo) {
      const disableVideo = () => {
        splashVideo.classList.remove('is-playing');
        splashVideo.style.display = 'none';
      };

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktopViewport = document.documentElement.clientWidth > 640;

      if (!isDesktopViewport || prefersReducedMotion) {
        disableVideo();
        return;
      }

      const candidates = [];
      const webmSrc = splashVideo.dataset.webm;
      const mp4Src = splashVideo.dataset.mp4;

      if (webmSrc && splashVideo.canPlayType('video/webm; codecs="vp9"') !== '') {
        candidates.push(webmSrc);
      }
      if (mp4Src && splashVideo.canPlayType('video/mp4') !== '') {
        candidates.push(mp4Src);
      }
      if (candidates.length === 0 && mp4Src) {
        candidates.push(mp4Src);
      }

      if (candidates.length === 0) {
        disableVideo();
        return;
      }

      const markPlaying = () => {
        splashVideo.classList.add('is-playing');
      };

      splashVideo.addEventListener('playing', markPlaying);
      splashVideo.addEventListener('timeupdate', () => {
        if (splashVideo.currentTime > 0) {
          markPlaying();
        }
      });

      const tryCandidate = (index) => {
        if (index >= candidates.length) {
          disableVideo();
          return;
        }

        const handleFailure = () => {
          splashVideo.removeEventListener('error', handleFailure);
          tryCandidate(index + 1);
        };

        splashVideo.addEventListener('error', handleFailure, { once: true });
        splashVideo.defaultMuted = true;
        splashVideo.muted = true;
        splashVideo.playsInline = true;
        splashVideo.src = candidates[index];
        splashVideo.load();

        const playPromise = splashVideo.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            splashVideo.removeEventListener('error', handleFailure);
            if (err && err.name === 'NotAllowedError') {
              disableVideo();
            } else {
              tryCandidate(index + 1);
            }
          });
        }
      };

      tryCandidate(0);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
