/* Older widgets were built for a wide window (internal min-width 700-1000px).
   Scale each one down to fit the content column so nothing is cut off or
   needs sideways scrolling. Floor of 0.6 keeps text readable; below that the
   widget falls back to its own horizontal scrollbar. */
(function () {
  function fit() {
    document.querySelectorAll('div.document [class$="-root"]').forEach(function (root) {
      root.style.zoom = '';
      var need = root.scrollWidth, have = root.clientWidth;
      if (have > 0 && need > have + 2) {
        root.style.zoom = Math.max(0.6, have / need).toFixed(3);
      }
    });
  }
  var t;
  function later() { clearTimeout(t); t = setTimeout(fit, 120); }
  window.addEventListener('load', fit);
  window.addEventListener('resize', later);
  document.addEventListener('DOMContentLoaded', fit);
})();
