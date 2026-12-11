(function () {
  var t = document.querySelector('.nav-toggle');
  var m = document.querySelector('.mobile-nav');
  if (t && m) {
    t.addEventListener('click', function () {
      var open = m.classList.toggle('open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    m.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        m.classList.remove('open');
        t.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var items = document.querySelectorAll('.reveal');
  if (location.search.indexOf('shot') > -1) {
    document.querySelectorAll('img[loading="lazy"]').forEach(function (im) {
      im.loading = 'eager';
      var s = im.getAttribute('src'); im.setAttribute('src', s);
    });
  }
  var shot = location.search.indexOf('shot') > -1;
  if (shot) {
    document.documentElement.classList.add('shot');
    items.forEach(function (el) { el.classList.add('in'); });
  } else if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var grid = document.getElementById('certGrid');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.cert-card'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var search = document.getElementById('certSearch');
  var countLine = document.getElementById('certCount');
  var empty = document.getElementById('certEmpty');
  var active = 'all';

  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/[\u0624\u0626]/g, '\u0621');
  }

  function apply() {
    var q = norm(search ? search.value.trim() : '');
    var shown = 0;
    cards.forEach(function (c) {
      var secOk = active === 'all' || c.dataset.section === active;
      var hay = norm(c.dataset.hay || c.textContent);
      var qOk = !q || hay.indexOf(q) > -1;
      var on = secOk && qOk;
      c.style.display = on ? '' : 'none';
      if (on) shown++;
    });
    if (countLine) countLine.textContent = shown + ' من ' + cards.length + ' شهادة ومستند';
    if (empty) empty.style.display = shown ? 'none' : '';
  }

  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      filters.forEach(function (x) { x.classList.remove('active'); });
      f.classList.add('active');
      active = f.dataset.section;
      apply();
    });
  });
  if (search) search.addEventListener('input', apply);
  apply();
})();

(function () {
  var grid = document.getElementById('modelGrid');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.model-card'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var empty = document.getElementById('modelEmpty');
  var active = 'all';
  function apply() {
    var shown = 0;
    cards.forEach(function (c) {
      var on = active === 'all' || c.dataset.cat === active;
      c.style.display = on ? '' : 'none';
      if (on) shown++;
    });
    if (empty) empty.style.display = shown ? 'none' : '';
  }
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      filters.forEach(function (x) { x.classList.remove('active'); });
      f.classList.add('active');
      active = f.dataset.cat;
      apply();
    });
  });
  apply();
})();

(function () {
  var grid = document.getElementById('workGrid');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.model-card'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var search = document.getElementById('workSearch');
  var countLine = document.getElementById('workCount');
  var empty = document.getElementById('workEmpty');
  var active = 'all';
  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/[\u0624\u0626]/g, '\u0621');
  }
  function apply() {
    var q = norm(search ? search.value.trim() : '');
    var shown = 0;
    cards.forEach(function (c) {
      var catOk = active === 'all' || c.dataset.cat === active;
      var hay = norm(c.dataset.hay || c.textContent);
      var qOk = !q || hay.indexOf(q) > -1;
      var on = catOk && qOk;
      c.style.display = on ? '' : 'none';
      if (on) shown++;
    });
    if (countLine) countLine.textContent = shown + ' من ' + cards.length + ' عمل';
    if (empty) empty.style.display = shown ? 'none' : '';
  }
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      filters.forEach(function (x) { x.classList.remove('active'); });
      f.classList.add('active');
      active = f.dataset.cat;
      apply();
    });
  });
  if (search) search.addEventListener('input', apply);
  apply();
})();
