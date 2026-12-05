// Mobile navigation
(function () {
  var btn = document.querySelector('.nav-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
    });
  }

  // Label table cells so tables can stack on small screens
  document.querySelectorAll('table.stack').forEach(function (table) {
    var heads = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      Array.prototype.forEach.call(tr.children, function (td, i) {
        if (!td.hasAttribute('data-label') && heads[i]) td.setAttribute('data-label', heads[i]);
      });
    });
  });

  // Application deadline countdown (March 31, 2027, Beijing time)
  var deadline = new Date('2027-03-31T23:59:59+08:00');
  document.querySelectorAll('[data-countdown]').forEach(function (el) {
    var days = Math.ceil((deadline - new Date()) / 86400000);
    el.textContent = days > 1 ? days + ' days remaining' : days === 1 ? 'Last day to apply' : 'Applications are closed';
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
