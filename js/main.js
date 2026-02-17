window.onload = () => {
  const DELAY_MS   = 1000;
  const CHAR_DELAY = 120;

  const timer = setTimeout(() => {
    // 1. Unfreeze all CSS animations
    document.body.classList.remove('not-loaded');

    // 2. Type out the title character by character
    const chars   = 'Happy Birthday Sakhra 💜'.split('');
    const titleEl = document.getElementById('title');
    let   i       = 0;

    function typeNext() {
      if (i < chars.length) {
        titleEl.textContent += chars[i++];
        setTimeout(typeNext, CHAR_DELAY);
      }
    }

    typeNext();
  }, DELAY_MS);

  // 3. Audio — autoplay if coming from the Open button, else wait for click
  const audio     = document.getElementById('bg-audio');
  const btn       = document.getElementById('audio-btn');
  const iconPlay  = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');

  // Check for ?autoplay=1 in the URL (set by the Open button link)
  const autoplay = new URLSearchParams(window.location.search).get('autoplay');
  if (autoplay === '1') {
    audio.play().then(() => {
      iconPlay.style.display  = 'none';
      iconPause.style.display = '';
    }).catch(() => {
      // Browser still blocked it — button remains in play state, user can tap manually
    });
  }

  btn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play();
      iconPlay.style.display  = 'none';
      iconPause.style.display = '';
    } else {
      audio.pause();
      iconPlay.style.display  = '';
      iconPause.style.display = 'none';
    }
  });
};