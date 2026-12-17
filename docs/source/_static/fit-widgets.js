/* Older widgets were built for a wide window (internal min-width 700-1000px).
   Scale each one down to fit the content column so nothing is cut off or
   needs sideways scrolling. Floor of 0.6 keeps text readable on a normal window; on a phone-sized
   window the floor drops so the whole widget stays visible. */
(function () {
  function fit() {
    document.querySelectorAll('div.document [class$="-root"]').forEach(function (root) {
      root.style.zoom = '';
      var need = root.scrollWidth, have = root.clientWidth;
      if (have > 0 && need > have + 2) {
        var floor = window.innerWidth < 760 ? 0.3 : 0.6;
        root.style.zoom = Math.max(floor, have / need).toFixed(3);
      }
    });
  }
  var t;
  function later() { clearTimeout(t); t = setTimeout(fit, 120); }
  window.addEventListener('load', fit);
  window.addEventListener('resize', later);
  document.addEventListener('DOMContentLoaded', fit);
})();
