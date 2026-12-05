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

// Schedule: expand / collapse all
(function () {
  document.querySelectorAll('[data-acc]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('data-acc') === 'open';
      document.querySelectorAll('details.acc').forEach(function (d) { d.open = open; });
    });
  });
})();

// Demo application form (nothing is sent anywhere)
(function () {
  var form = document.getElementById('apply-form');
  if (!form) return;
  var groups = form.querySelectorAll('.rep-group');
  var none = form.querySelector('[data-rep="none"]');

  function current() {
    var r = form.querySelector('input[name="instrument"]:checked');
    return r ? r.value : '';
  }
  function showRep() {
    var inst = current();
    if (none) none.hidden = !!inst;
    groups.forEach(function (g) {
      var on = g.getAttribute('data-rep') === inst;
      g.hidden = !on;
      g.querySelectorAll('[data-req]').forEach(function (el) { el.required = on; });
    });
  }
  form.querySelectorAll('input[name="instrument"]').forEach(function (r) { r.addEventListener('change', showRep); });
  form.addEventListener('input', function (e) { if (e.target.classList) e.target.classList.remove('invalid'); });
  form.addEventListener('change', function (e) { if (e.target.classList) e.target.classList.remove('invalid'); });
  showRep();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll('.invalid').forEach(function (el) { el.classList.remove('invalid'); });
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.willValidate && !el.checkValidity()) {
        ok = false;
        if (el.type !== 'radio' && el.type !== 'checkbox') el.classList.add('invalid');
      }
    });
    var err = document.getElementById('form-error');
    if (!ok) {
      err.hidden = false;
      var first = form.querySelector('.invalid') || form.querySelector(':invalid');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    err.hidden = true;
    try {
      sessionStorage.setItem('sop_name', form.first.value.trim());
      sessionStorage.setItem('sop_inst', current());
    } catch (x) {}
    window.location.href = 'submitted.html';
  });
})();

// Submitted page
(function () {
  var refEl = document.querySelector('[data-ref]');
  if (!refEl) return;
  var name = '', inst = '';
  try { name = sessionStorage.getItem('sop_name') || ''; inst = sessionStorage.getItem('sop_inst') || ''; } catch (x) {}
  var nameEl = document.querySelector('[data-name]');
  if (name && nameEl) nameEl.textContent = ', ' + name;
  var instEl = document.querySelector('[data-instrument]');
  if (inst && instEl) instEl.textContent = inst;
  refEl.textContent = 'SOP-2027-' + String(Math.floor(1000 + Math.random() * 9000));
})();
