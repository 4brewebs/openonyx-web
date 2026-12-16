// Scrollytelling: el paso visible decide qué escena real muestra el escenario fijo (solo escritorio).
// Las escenas inactivas van con inert para no duplicar contenido en el árbol de accesibilidad.
const stage = document.querySelector<HTMLElement>('.stage');
const now = document.querySelector<HTMLElement>('.stage-now');
const steps = [...document.querySelectorAll<HTMLElement>('.step')];
const shots = [...document.querySelectorAll<HTMLElement>('.stage-shot')];
if (stage && steps.length) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const i = (entry.target as HTMLElement).dataset.step || '0';
      if (stage.dataset.active === i) continue;
      stage.dataset.active = i;
      for (const s of steps) s.toggleAttribute('data-current', s === entry.target);
      for (const sh of shots) sh.inert = sh.dataset.for !== i;
      if (now) now.textContent = '0' + (Number(i) + 1);
      document.dispatchEvent(new Event('stage:change'));
    }
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => io.observe(s));
}
