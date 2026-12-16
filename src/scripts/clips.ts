// Clips: autoplay silencioso solo si el usuario no pide menos movimiento y el clip está a la vista.
// El botón siempre permite pausar o reanudar (WCAG 2.2.2: >5 s necesita mecanismo de pausa).
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

type State = { visible: boolean; userPaused: boolean; userPlayed: boolean };
const states = new Map<HTMLElement, State>();

function blocked(fig: HTMLElement) {
  const shot = fig.closest<HTMLElement>('.stage-shot');
  if (!shot) return false;
  const stage = shot.closest<HTMLElement>('.stage');
  return !!stage && stage.dataset.active !== shot.dataset.for;
}

function sync(fig: HTMLElement) {
  const video = fig.querySelector('video')!;
  const st = states.get(fig)!;
  const want = st.visible && !blocked(fig) && !st.userPaused && (st.userPlayed || !reduce.matches);
  if (want && video.paused) video.play().catch(() => {});
  if (!want && !video.paused) video.pause();
}

function label(fig: HTMLElement) {
  const video = fig.querySelector('video')!;
  const text = fig.querySelector('.clip-toggle-text')!;
  const playing = !video.paused;
  fig.toggleAttribute('data-playing', playing);
  text.textContent = playing ? fig.dataset.labelPause! : fig.dataset.labelPlay!;
}

const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const fig = e.target as HTMLElement;
    states.get(fig)!.visible = e.isIntersecting;
    sync(fig);
  }
}, { threshold: 0.25 });

document.querySelectorAll<HTMLElement>('[data-clip]').forEach((fig) => {
  const video = fig.querySelector('video')!;
  states.set(fig, { visible: false, userPaused: false, userPlayed: false });
  video.addEventListener('play', () => label(fig));
  video.addEventListener('pause', () => label(fig));
  fig.querySelector('.clip-toggle')!.addEventListener('click', () => {
    const st = states.get(fig)!;
    if (video.paused) { st.userPaused = false; st.userPlayed = true; video.play().catch(() => {}); }
    else { st.userPaused = true; st.userPlayed = false; video.pause(); }
  });
  io.observe(fig);
});

document.addEventListener('stage:change', () => states.forEach((_, fig) => sync(fig)));
reduce.addEventListener('change', () => states.forEach((_, fig) => sync(fig)));
