const REPO = 'https://github.com/wh2tedev/lunix';
const pages = [['index.html', 'Home'], ['guide.html', 'Guide'], ['project.html', 'Project']];
const palettes = { aurora: '#7fe7d0', violet: '#d3bbff', coral: '#ffb4a1', ocean: '#9fcaff' };

function saved() { try { return localStorage.getItem('palette'); } catch { return null; } }
function apply(name) {
  document.documentElement.dataset.palette = name;
  document.querySelectorAll('.dot').forEach(d => d.setAttribute('aria-pressed', d.dataset.name === name));
  try { localStorage.setItem('palette', name); } catch { /* storage is optional */ }
}

export function layout() {
  const here = location.pathname.split('/').pop().replace('.html', '') || 'index';
  const links = pages.map(([href, label]) =>
    `<a href="${href}" ${href.startsWith(here) ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  const dots = Object.entries(palettes).map(([name, color]) =>
    `<button class="dot" data-name="${name}" style="background:${color}" aria-label="${name} colors"></button>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<header><nav><strong>Lunix</strong>${links}<span class="dots">${dots}</span></nav></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer><p>Lunix is free software under GPL-3.0, with no warranty. Created by wh2tedev.<br><a href="${REPO}">Source code</a> | <a href="${REPO}/issues">Report a problem</a></p><p>Not affiliated with Canonical, Debian, Termux or Google. Ubuntu and Debian are trademarks of their owners.</p></footer>`);
  document.querySelectorAll('.dot').forEach(d => d.addEventListener('click', () => apply(d.dataset.name)));
  apply(Object.hasOwn(palettes, saved() ?? '') ? saved() : 'aurora');
}
