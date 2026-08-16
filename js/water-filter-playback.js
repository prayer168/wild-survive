(() => {
  'use strict';

  const root = document.querySelector('.water-filter-deck');
  if (!root) return;

  const slides = [...root.querySelectorAll('.water-filter-slide')];
  const player = document.querySelector('#water-filter-player');
  const openButton = document.querySelector('#water-filter-fullscreen');
  const closeButton = document.querySelector('#water-filter-player-close');
  const previousButton = document.querySelector('#water-filter-player-prev');
  const nextButton = document.querySelector('#water-filter-player-next');
  const autoplayButton = document.querySelector('#water-filter-player-autoplay');
  const playerImage = document.querySelector('#water-filter-player-image');
  const playerCaption = document.querySelector('#water-filter-player-caption');
  const playerCount = document.querySelector('#water-filter-player-count');

  if (!slides.length || !player || !openButton || !closeButton || !previousButton || !nextButton || !autoplayButton || !playerImage || !playerCaption || !playerCount) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  function renderSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    const slide = slides[currentIndex];
    const sourceImage = slide.querySelector('img');
    const title = slide.querySelector('figcaption strong')?.textContent?.trim() || `第 ${currentIndex + 1} 張投影片`;

    playerImage.src = sourceImage.currentSrc || sourceImage.src;
    playerImage.alt = sourceImage.alt;
    playerCaption.textContent = title;
    playerCount.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${slides.length}`;
  }

  function stopAutoplay() {
    if (autoplayTimer) window.clearInterval(autoplayTimer);
    autoplayTimer = null;
    autoplayButton.setAttribute('aria-pressed', 'false');
    autoplayButton.textContent = '自動播放';
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = window.setInterval(() => renderSlide(currentIndex + 1), 4800);
    autoplayButton.setAttribute('aria-pressed', 'true');
    autoplayButton.textContent = '停止播放';
  }

  function closePlayer() {
    stopAutoplay();
    if (player.open) player.close();
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function openPlayer(index = 0) {
    renderSlide(index);
    if (!player.open) player.showModal();
    document.body.classList.add('water-filter-player-open');
    if (player.requestFullscreen) player.requestFullscreen().catch(() => {});
    nextButton.focus();
  }

  openButton.addEventListener('click', () => openPlayer(0));
  closeButton.addEventListener('click', closePlayer);
  previousButton.addEventListener('click', () => renderSlide(currentIndex - 1));
  nextButton.addEventListener('click', () => renderSlide(currentIndex + 1));
  autoplayButton.addEventListener('click', () => {
    if (autoplayTimer) stopAutoplay();
    else startAutoplay();
  });

  slides.forEach((slide, index) => {
    const image = slide.querySelector('img');
    if (!image) return;
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', `${image.alt}；開啟全螢幕播放`);
    image.addEventListener('click', () => openPlayer(index));
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPlayer(index);
      }
    });
  });

  player.addEventListener('cancel', (event) => {
    event.preventDefault();
    closePlayer();
  });
  player.addEventListener('close', () => {
    stopAutoplay();
    document.body.classList.remove('water-filter-player-open');
  });
  document.addEventListener('keydown', (event) => {
    if (!player.open) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderSlide(currentIndex + 1);
    } else if (event.key.toLowerCase() === 'f') {
      event.preventDefault();
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      else player.requestFullscreen?.().catch(() => {});
    }
  });
})();
