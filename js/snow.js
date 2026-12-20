// Genera los copos de nieve que caen, dentro de cualquier elemento con la clase .snow-layer
function initSnow(count, spacing) {
  spacing = spacing || 53;
  document.querySelectorAll('.snow-layer').forEach(function (layer) {
    for (let i = 0; i < count; i++) {
      const left = (i * spacing) % 100;
      const size = 3 + (i % 5) * 2;
      const blur = (i % 4 === 0) ? 1 : 0;
      const duration = 13 + (i % 7) * 3;
      const delay = -((i * 3) % 24);
      const opacity = 0.3 + (i % 5) * 0.09;
      const flake = document.createElement('div');
      flake.style.left = left + '%';
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.opacity = opacity;
      flake.style.filter = blur ? ('blur(' + blur + 'px)') : 'none';
      flake.style.animationDuration = duration + 's';
      flake.style.animationDelay = delay + 's';
      layer.appendChild(flake);
    }
  });
}
