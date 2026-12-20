// Efecto de chispitas (copos/estrellas) al hacer clic en links y botones
function hoshiBurst(x, y) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const glyphs = ['❄', '✦', '❅', '✨', '⭐'];
  const colors = ['#cdab6e', '#92a39e', '#ffffff', '#4c7a5b'];
  for (let i = 0; i < 7; i++) {
    const el = document.createElement('span');
    el.textContent = glyphs[(i + Math.floor(Math.random() * glyphs.length)) % glyphs.length];
    const angle = (Math.PI * 2 * i) / 7 + Math.random() * 0.4;
    const dist = 32 + Math.random() * 30;
    const hx = (Math.cos(angle) * dist).toFixed(1);
    const hy = (Math.sin(angle) * dist).toFixed(1);
    el.style.cssText = 'position:fixed;left:' + x + 'px;top:' + y + 'px;pointer-events:none;z-index:99999;' +
      'font-size:' + (13 + Math.random() * 9).toFixed(0) + 'px;color:' + colors[i % colors.length] + ';' +
      'transform:translate(-50%,-50%);--hx:' + hx + 'px;--hy:' + hy + 'px;animation:hoshiBurst 820ms ease-out forwards;';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 880);
  }
}

function bindHoshiFx() {
  if (typeof document === 'undefined' || document.body.dataset.hoshiFxBound) return;
  document.body.dataset.hoshiFxBound = '1';
  document.addEventListener('click', (e) => {
    const el = e.target && e.target.closest && e.target.closest('a, button');
    if (el) hoshiBurst(e.clientX, e.clientY);
  });
}

document.addEventListener('DOMContentLoaded', bindHoshiFx);
