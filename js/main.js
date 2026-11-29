import { layout } from './layout.js';
import { moon } from './moon.js';
import { gestures } from './gestures.js';

layout();
const button = document.querySelector('.moon');
if (button) moon(button, document.querySelector('#state'));
const pad = document.querySelector('.pad');
if (pad) gestures(pad, document.querySelector('#controls'));

// Staggered entrance. Content is only hidden once this script is running.
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('in');
  observer.unobserve(entry.target);
  setTimeout(() => entry.target.classList.remove('reveal', 'in'), 1100);
}));
document.querySelectorAll('.card, details, h2').forEach((element, i) => {
  element.classList.add('reveal');
  element.style.transitionDelay = `${(i % 4) * 70}ms`;
  observer.observe(element);
});
