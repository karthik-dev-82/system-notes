/* Collapse the sidebar into sections. Only the section containing the
   current page starts open; click a section heading to open or close it. */
(function () {
  function init() {
    var menu = document.querySelector('.wy-menu-vertical');
    if (!menu) return;
    menu.querySelectorAll('p.caption').forEach(function (cap) {
      var ul = cap.nextElementSibling;
      if (!ul || ul.tagName !== 'UL') return;
      cap.classList.add('sn-cap');
      var open = !!ul.querySelector('li.current');
      cap.classList.toggle('sn-open', open);
      ul.classList.toggle('sn-collapsed', !open);
      cap.addEventListener('click', function () {
        var nowOpen = ul.classList.toggle('sn-collapsed') === false;
        cap.classList.toggle('sn-open', nowOpen);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
