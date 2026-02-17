const title = document.querySelector('.title');

// Use Array.from() instead of split('') — correctly handles multi-codepoint
// emoji (e.g. 💜 is a 2-codepoint surrogate pair that split('') would mangle).
const text = Array.from('A LITTLE SOMETHING JUST FOR YOU 💜');

text.forEach((char, i) => {
  const span = document.createElement('span');

  if (char === ' ') {
    // Preserve word spacing without a visible glyph
    span.innerHTML = '&nbsp;';
    span.classList.add('space');
  } else {
    span.textContent = char;
  }

  // Stagger: 80ms per character + small random jitter for organic feel
  const delay = (i * 80 + Math.random() * 60).toFixed(0);
  span.style.setProperty('--delay', `${delay}ms`);

  title.appendChild(span);
});