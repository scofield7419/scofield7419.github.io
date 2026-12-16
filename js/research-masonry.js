(function () {
  var grids = [].slice.call(document.querySelectorAll('.research2-card-grid'));
  if (!grids.length) return;
  grids.forEach(function (g) { g._items = [].slice.call(g.querySelectorAll('.research2-card-col')); });
  var mq = window.matchMedia('(min-width: 768px)');

  function layout() {
    grids.forEach(function (g) {
      var items = g._items;
      [].slice.call(g.querySelectorAll('.research2-mcol')).forEach(function (c) { c.remove(); });
      if (!mq.matches) {
        g.classList.remove('is-masonry');
        items.forEach(function (it) { g.appendChild(it); });
        return;
      }
      g.classList.add('is-masonry');
      var cols = [document.createElement('div'), document.createElement('div')];
      cols.forEach(function (c) { c.className = 'research2-mcol'; g.appendChild(c); });
      items.forEach(function (it) {
        var target = cols[0].offsetHeight <= cols[1].offsetHeight ? cols[0] : cols[1];
        target.appendChild(it);
      });
    });
  }

  var t;
  function relayout() { clearTimeout(t); t = setTimeout(layout, 120); }
  layout();
  window.addEventListener('load', layout);
  window.addEventListener('resize', relayout);
  [].slice.call(document.querySelectorAll('.research2-card-grid img')).forEach(function (img) {
    if (!img.complete) img.addEventListener('load', relayout);
  });
})();
