const calm = matchMedia('(prefers-reduced-motion: reduce)');

// The title scene: each layer drifts by the scroll scale it has in the game's own art
const scene = document.getElementById('scene');
const layers = [...scene.querySelectorAll('.layers img')];
let aim = 0, x = 0, visible = true, running = false;
function draw(now) {
  running = visible && !calm.matches;
  if (!running) return;
  x += (aim - x) * 0.05;
  const down = Math.min(scrollY, scene.offsetHeight);
  for (const img of layers) {
    const d = +img.dataset.depth;
    const sway = img.classList.contains('tree') ? ` rotate(${Math.sin(now / 2600) * 0.35}deg)` : '';
    img.style.transform = `translate3d(${-x * d * 34}px, ${down * 0.28 * (1 - d)}px, 0)${sway}`;
  }
  requestAnimationFrame(draw);
}
function wake() { if (!running && visible && !calm.matches) { running = true; requestAnimationFrame(draw); } }
addEventListener('pointermove', e => { aim = e.clientX / innerWidth * 2 - 1; }, { passive: true });
new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(scene);
calm.addEventListener('change', () => { layers.forEach(i => i.style.transform = ''); wake(); });

// The Tactical Reload with the game's current numbers: 1.8 s, window opens halfway, stays open 0.3 s
const LENGTH = 1800, OPEN = 900, CLOSE = 1200;
const fire = document.getElementById('fire'), fill = document.getElementById('fill');
const bar = fill.parentElement, verdict = document.getElementById('verdict');
let start = 0, tried = null;
function tick(now) {
  const t = now - start;
  const end = tried === 'hit' ? CLOSE : LENGTH;
  if (t >= end) {
    fill.style.transform = 'scaleX(1)';
    verdict.textContent = tried === 'hit' ? 'Loaded early. You can move again.'
      : tried === 'miss' ? 'Loaded, the slow way.' : 'Loaded. You never tried for the window.';
    fire.textContent = 'Reload';
    start = 0;
    return;
  }
  fill.style.transform = `scaleX(${Math.max(0, t) / LENGTH})`;
  requestAnimationFrame(tick);
}
fire.addEventListener('pointerdown', e => { if (e.button === 0) press(); });
fire.addEventListener('click', e => { if (e.detail === 0) press(); });
function press() {
  const now = performance.now();
  if (!start) {
    start = now; tried = null; bar.className = 'bar';
    fire.textContent = 'Fire'; verdict.textContent = 'Reloading. You can’t move.';
    requestAnimationFrame(tick);
  } else if (!tried) {
    const t = now - start;
    tried = t >= OPEN && t <= CLOSE ? 'hit' : 'miss';
    bar.classList.add(tried);
    verdict.textContent = tried === 'hit' ? 'Got it.' : t < OPEN ? 'Too early. Now you wait.' : 'Too late. Now you wait.';
  }
}

const compare = document.getElementById('compare');
compare.querySelector('input').addEventListener('input', e => compare.style.setProperty('--at', e.target.value + '%'));
