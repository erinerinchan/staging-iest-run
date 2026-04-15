// Tap-to-flip on touch devices
if ('ontouchstart' in window) {
  document.querySelectorAll('.runners figure').forEach(function(figure) {
    figure.addEventListener('click', function(e) {
      // Don't interfere with link clicks inside figcaption
      if (e.target.closest('a')) return;
      this.classList.toggle('flipped');
    });
  });
}
