// Demo esquemática de /rewind: vuelve al último hito <= tick pedido y abre una rama.
for (const root of document.querySelectorAll<HTMLElement>('[data-rw]')) {
  const milestones = (root.dataset.milestones || '0').split(',').map(Number);
  const tpl = root.dataset.valuetext || '{n} {m}';
  const input = root.querySelector<HTMLInputElement>('input[type="range"]');
  const ticks = [...root.querySelectorAll<HTMLElement>('.rw-t')];
  const branch = root.querySelector<HTMLElement>('.rw-branch');
  const out = (k: string) => root.querySelector<HTMLElement>('[data-out="' + k + '"]');
  if (!input) continue;

  const update = () => {
    const n = Number(input.value);
    const m = Math.max(...milestones.filter((x) => x <= n));
    input.style.setProperty('--control-value', String(n));
    input.setAttribute('aria-valuetext', tpl.replace('{n}', String(n)).replace('{m}', String(m)));
    for (const t of ticks) {
      const i = Number(t.dataset.i);
      t.classList.toggle('is-after', i > m);
      t.classList.toggle('is-req', i === n);
      t.classList.toggle('is-restored', i === m);
    }
    branch?.style.setProperty('--m', String(m));
    const o1 = out('n'), o2 = out('m'), o3 = out('n2');
    if (o1) o1.textContent = String(n);
    if (o2) o2.textContent = String(m);
    if (o3) o3.textContent = String(n);
  };
  input.addEventListener('input', update);
  update();
}
