// Galería con scroll-snap nativo; los botones solo desplazan una captura.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
for (const g of document.querySelectorAll<HTMLElement>('[data-gallery]')) {
  const track = g.querySelector<HTMLElement>('.gallery-track');
  if (!track) continue;
  for (const b of g.querySelectorAll<HTMLButtonElement>('button[data-dir]')) {
    b.addEventListener('click', () => {
      const item = track.querySelector<HTMLElement>('li');
      const step = item ? item.getBoundingClientRect().width + parseFloat(getComputedStyle(item.parentElement!).columnGap || '0') : track.clientWidth * 0.8;
      track.scrollBy({ left: Number(b.dataset.dir) * step, behavior: reduce.matches ? 'auto' : 'smooth' });
    });
  }
}
