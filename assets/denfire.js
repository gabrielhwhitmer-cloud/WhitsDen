/* Reading tools: nothing is stored or sent anywhere. */
(function () {
  'use strict';
  var library = document.querySelector('.denfire-library');
  if (library) {
    var filters = library.querySelector('.denfire-filters');
    var entries = Array.from(library.querySelectorAll('.denfire-entry'));
    var active = 'all';
    function filter(value) {
      active = value;
      var count = 0;
      entries.forEach(function (entry) {
        var show = value === 'all' || entry.dataset.themes.split(' ').includes(value);
        entry.hidden = !show;
        if (show) count++;
      });
      filters.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === value)); });
      library.querySelector('.denfire-count').textContent = count + (count === 1 ? ' poem' : ' poems');
      var empty = library.querySelector('.denfire-empty');
      empty.hidden = count !== 0;
    }
    filters.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { filter(b.dataset.filter); }); });
    filters.hidden = false;
  }
  var reader = document.querySelector('.denfire-reader');
  if (!reader) return;
  var slug = reader.dataset.poem, tools = reader.querySelector('.reader-tools'), body = reader.querySelector('.reader-text');
  function action(name) { return tools.querySelector('[data-action="' + name + '"]'); }
  var scale = 1;
  function applyScale() {
    body.style.setProperty('--reading-scale', scale);
    action('smaller').disabled = scale <= .85;
    action('larger').disabled = scale >= 1.65;
  }
  ['smaller','larger'].forEach(function (name) {
    action(name).addEventListener('click', function () {
      scale = Math.max(.85, Math.min(1.65, Math.round((scale + (name === 'larger' ? .15 : -.15)) * 100) / 100));
      applyScale(); schedule();
    });
  });
  applyScale();
  var focus = action('focus');
  function quiet(value) {
    document.body.classList.toggle('denfire-quiet', value);
    focus.textContent = value ? 'Exit quiet mode' : 'Quiet mode';
    focus.setAttribute('aria-pressed', String(value));
    schedule();
  }
  focus.addEventListener('click', function () { quiet(!document.body.classList.contains('denfire-quiet')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') quiet(false); });
  var bar = tools.querySelector('progress'), percent = tools.querySelector('.reader-progress span'), queued = false;
  function progress() {
    queued = false;
    var rect = body.getBoundingClientRect(), range = Math.max(rect.height, 1);
    var current = Math.max(0, Math.min(100, Math.round((window.innerHeight * .65 - rect.top) / range * 100)));
    if (rect.bottom <= window.innerHeight) current = 100;
    if (rect.top >= window.innerHeight) current = 0;
    bar.value = current; percent.textContent = current + '%';
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(progress); } }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  tools.hidden = false;
  schedule();
})();
