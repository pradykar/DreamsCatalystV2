/* Opens and closes the menu (the three-line button at the top left). */
(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('site-menu');
  if (!btn || !menu) return;
  function setOpen(open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  }
  btn.addEventListener('click', function () { setOpen(menu.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setOpen(false); });
})();
