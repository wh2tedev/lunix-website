// A browser illustration of the app's gestures; it does not run Linux.
export function gestures(pad, controls) {
  const cursor = pad.querySelector('.cursor');
  const output = pad.querySelector('output');
  let x = 60, y = 90, timers = [];
  const move = (nx, ny) => {
    x = Math.max(0, Math.min(pad.clientWidth - 28, nx));
    y = Math.max(0, Math.min(pad.clientHeight - 44, ny));
    cursor.style.translate = `${x}px ${y}px`;
  };
  const ripple = (dx = 0) => {
    const ring = Object.assign(document.createElement('span'), { className: 'ripple' });
    ring.style.left = `${x + dx}px`;
    ring.style.top = `${y}px`;
    pad.append(ring);
    setTimeout(() => ring.remove(), 700);
  };
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));
  const actions = {
    move: () => { move(200, 60); later(600, () => move(90, 160)); },
    click: () => ripple(),
    double: () => { ripple(); later(180, ripple); },
    right: () => { ripple(-14); ripple(26); },
    scroll: () => [0, 150, 300].forEach(t => later(t, () => { ripple(); ripple(30); move(x, y + 24); })),
    drag: () => { ripple(); later(450, () => move(x + 140, y + 50)); later(1100, () => ripple()); },
  };
  controls.addEventListener('click', event => {
    const name = event.target.dataset.gesture;
    if (!name) return;
    timers.forEach(clearTimeout);
    timers = [];
    output.textContent = event.target.textContent;
    actions[name]();
  });
  let last = null, travelled = 0;
  pad.addEventListener('pointerdown', e => { last = e; travelled = 0; pad.setPointerCapture(e.pointerId); pad.classList.add('live'); });
  pad.addEventListener('pointermove', e => {
    if (!last) return;
    const dx = e.clientX - last.clientX, dy = e.clientY - last.clientY;
    travelled += Math.abs(dx) + Math.abs(dy);
    move(x + dx * 1.3, y + dy * 1.3);
    last = e;
  });
  const end = () => { if (last && travelled < 8) ripple(); last = null; pad.classList.remove('live'); };
  pad.addEventListener('pointerup', end);
  pad.addEventListener('pointercancel', end);
  move(x, y);
}
