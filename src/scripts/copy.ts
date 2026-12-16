// Copiar comandos. Invoker Commands (command/commandfor) con respaldo por click donde no existen.
const done = document.body.dataset.copyDone || 'Copied';
const fail = document.body.dataset.copyFail || 'Copy failed';
const timers = new WeakMap<HTMLElement, number>();

function report(button: HTMLElement, ok: boolean) {
  const tip = button.parentElement?.querySelector<HTMLElement>('.tip');
  clearTimeout(timers.get(button));
  button.toggleAttribute('data-copied', ok);
  button.toggleAttribute('data-failed', !ok);
  if (tip) tip.textContent = ok ? done : fail;
  timers.set(button, window.setTimeout(() => {
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    if (tip) tip.textContent = '';
  }, 2400));
}

async function copy(button: HTMLElement, target: HTMLElement) {
  const text = target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    report(button, true);
  } catch {
    report(button, false);
  }
}

if ('command' in HTMLButtonElement.prototype) {
  document.addEventListener('command', (event) => {
    const e = event as Event & { command: string; source: HTMLElement };
    if (e.command === '--copy') copy(e.source, e.target as HTMLElement);
  }, true);
} else {
  for (const button of document.querySelectorAll<HTMLButtonElement>('button[command="--copy"]')) {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.getAttribute('commandfor') || '');
      if (target) copy(button, target);
    });
  }
}
