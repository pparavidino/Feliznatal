const openLetter = document.getElementById('openLetter');
const backToTop = document.getElementById('backToTop');

openLetter.addEventListener('click', () => {
  document.getElementById('carta').scrollIntoView({ behavior: 'smooth' });
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Neve delicada: poucos flocos por vez para manter o site leve.
const snowLayer = document.querySelector('.snow');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createSnowflake() {
  if (reduceMotion) return;
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.textContent = Math.random() > 0.5 ? '✦' : '•';
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${6 + Math.random() * 10}px`;
  flake.style.setProperty('--drift', `${-45 + Math.random() * 90}px`);
  flake.style.animationDuration = `${7 + Math.random() * 9}s`;
  snowLayer.appendChild(flake);
  setTimeout(() => flake.remove(), 17000);
}
if (!reduceMotion) setInterval(createSnowflake, 350);
