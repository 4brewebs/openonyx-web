// Scrollspy del raíl: marca con aria-current la sección visible (la forma y el peso cambian, no solo el color).
const links = new Map<string, HTMLAnchorElement>();
for (const a of document.querySelectorAll<HTMLAnchorElement>('.rail a[data-spy]')) links.set(a.dataset.spy || '', a);
const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const id = (entry.target as HTMLElement).dataset.spySection || '';
    for (const [key, a] of links) {
      if (key === id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll<HTMLElement>('[data-spy-section]').forEach((s) => io.observe(s));
