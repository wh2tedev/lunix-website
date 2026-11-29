// The app's home-screen moon, with the same proportions (180 unit box, radius 54).
const states = [['Not installed', 0], ['Ready to start', 0.55], ['Session running', 2]];

export function moon(button, label) {
  const stars = [[22, 36], [155, 25], [162, 130], [29, 148]];
  button.innerHTML = `<svg viewBox="0 0 180 180" aria-hidden="true">
    <g fill="var(--accent)">${stars.map(([x, y]) => `<circle class="star" cx="${x}" cy="${y}" r="2"/>`).join('')}</g>
    <g class="body" fill="var(--accent)">
      <circle class="halo" cx="90" cy="90" r="84"/><circle cx="90" cy="90" r="68" opacity=".1"/>
      <mask id="m"><rect width="180" height="180" fill="#fff"/><circle class="shade" fill="#000" cx="120" cy="75" r="54"/></mask>
      <circle class="disc" cx="90" cy="90" r="54" stroke="var(--accent)" stroke-width="3"/>
      <circle class="crater" cx="74" cy="79" r="11" fill="var(--back)"/>
    </g></svg>`;
  const q = s => button.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let state = 1, phase = 0.55, speed = 0, auto = true;
  function draw(time = 0) {
    const [, target] = states[state];
    if (still) phase = target;
    else { speed = (speed + (target - phase) * 0.012) * 0.88; phase += speed; }
    const twinkle = still ? 0.5 : (Math.sin(time / 570) + 1) / 2;
    const outline = state === 0;
    q('.body').setAttribute('transform', `translate(0 ${still ? 0 : Math.sin(time / 1019) * 5})`);
    q('.halo').setAttribute('opacity', 0.07 + 0.04 * twinkle);
    q('.shade').setAttribute('cx', 90 + 54 * phase);
    q('.shade').setAttribute('cy', 90 - 27 * phase);
    q('.disc').style.fill = outline ? 'none' : '';
    if (outline) q('.disc').removeAttribute('mask'); else q('.disc').setAttribute('mask', 'url(#m)');
    q('.disc').style.strokeOpacity = outline ? 1 : 0;
    q('.crater').setAttribute('opacity', Math.max(0, Math.min(1, phase - 1)) * 0.14);
    button.querySelectorAll('.star').forEach((s, i) => {
      const glow = i % 2 ? 1 - twinkle : twinkle;
      s.setAttribute('r', 1.5 + 2 * glow);
      s.setAttribute('opacity', 0.25 + 0.65 * glow);
    });
  }
  const show = () => { label.textContent = states[state][0]; if (still) draw(); };
  const next = () => { state = (state + 1) % 3; show(); };
  button.addEventListener('click', () => { auto = false; next(); });
  show();
  if (still) return;
  setInterval(() => { if (auto) next(); }, 3500);
  const loop = time => { draw(time); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
