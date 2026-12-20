/* Device-local reading preferences; no accounts or network requests. */
(function () {
  'use strict';
  var prefix = 'wd-denfire-v1:';
  function read(key, fallback) {
    try { var value = localStorage.getItem(prefix + key); return value === null ? fallback : JSON.parse(value); }
    catch (_) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(prefix + key, JSON.stringify(value)); return true; }
    catch (_) { return false; }
  }
  var raw = read('saved', []);
  var saved = new Set(Array.isArray(raw) ? raw.filter(function (v) { return typeof v === 'string'; }) : []);
  function toggleSave(slug, button, title) {
    var active = !saved.has(slug);
    if (active) saved.add(slug); else saved.delete(slug);
    if (!write('saved', Array.from(saved))) {
      if (active) saved.delete(slug); else saved.add(slug);
      button.textContent = 'Could not save';
      return;
    }
    updateSave(slug, button, title);
  }
  function updateSave(slug, button, title) {
    var active = saved.has(slug);
    button.setAttribute('aria-pressed', String(active));
    button.textContent = active ? 'Saved' : (title ? 'Save' : 'Save poem');
    if (title) button.setAttribute('aria-label', (active ? 'Remove saved poem: ' : 'Save ') + title);
  }
  var library = document.querySelector('.denfire-library');
  if (library) {
    var filters = library.querySelector('.denfire-filters');
    var entries = Array.from(library.querySelectorAll('.denfire-entry'));
    var active = 'all';
    function filter(value) {
      active = value;
      var count = 0;
      entries.forEach(function (entry) {
        var show = value === 'all' || (value === 'saved' ? saved.has(entry.dataset.poem) : entry.dataset.themes.split(' ').includes(value));
        entry.hidden = !show;
        if (show) count++;
      });
      filters.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === value)); });
      library.querySelector('.denfire-count').textContent = count + (count === 1 ? ' poem' : ' poems');
      var empty = library.querySelector('.denfire-empty');
      empty.hidden = count !== 0;
      empty.textContent = value === 'saved' ? 'No saved poems yet. Save a poem to find it here.' : 'No poems in this collection yet.';
    }
    entries.forEach(function (entry) {
      var button = entry.querySelector('.denfire-save');
      var title = entry.querySelector('h3').textContent;
      updateSave(entry.dataset.poem, button, title);
      button.hidden = false;
      button.addEventListener('click', function () { toggleSave(entry.dataset.poem, button, title); filter(active); });
    });
    filters.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { filter(b.dataset.filter); }); });
    filters.hidden = false;
    library.querySelector('.denfire-local-note').hidden = false;
  }
  var reader = document.querySelector('.denfire-reader');
  if (!reader) return;
  var slug = reader.dataset.poem, tools = reader.querySelector('.reader-tools'), body = reader.querySelector('.reader-text');
  function action(name) { return tools.querySelector('[data-action="' + name + '"]'); }
  var status = tools.querySelector('.reader-status');
  var scale = Number(read('scale', 1));
  if (!Number.isFinite(scale)) scale = 1;
  scale = Math.max(.85, Math.min(1.65, scale));
  function applyScale() {
    body.style.setProperty('--reading-scale', scale);
    action('smaller').disabled = scale <= .85;
    action('larger').disabled = scale >= 1.65;
  }
  ['smaller','larger'].forEach(function (name) {
    action(name).addEventListener('click', function () {
      scale = Math.max(.85, Math.min(1.65, Math.round((scale + (name === 'larger' ? .15 : -.15)) * 100) / 100));
      write('scale', scale);
      applyScale(); schedule();
    });
  });
  applyScale();
  var save = action('save');
  updateSave(slug, save);
  save.addEventListener('click', function () { toggleSave(slug, save); });
  var focus = action('focus');
  function quiet(value) {
    document.body.classList.toggle('denfire-quiet', value);
    focus.textContent = value ? 'Exit quiet mode' : 'Quiet mode';
    focus.setAttribute('aria-pressed', String(value));
    schedule();
  }
  focus.addEventListener('click', function () { quiet(!document.body.classList.contains('denfire-quiet')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') quiet(false); });
  var prior = Number(read('progress:' + slug, 0));
  if (!Number.isFinite(prior)) prior = 0;
  prior = Math.max(0, Math.min(100, prior));
  var bar = tools.querySelector('progress'), percent = tools.querySelector('.reader-progress span');
  var resume = action('resume');
  resume.hidden = !(prior > 0 && prior < 100);
  var highWater = prior, queued = false;
  function progress() {
    queued = false;
    var rect = body.getBoundingClientRect(), range = Math.max(rect.height, 1);
    var current = Math.max(0, Math.min(100, Math.round((window.innerHeight * .65 - rect.top) / range * 100)));
    if (rect.bottom <= window.innerHeight) current = 100;
    if (rect.top >= window.innerHeight) current = 0;
    bar.value = current; percent.textContent = current + '%';
    if (current > highWater) { highWater = current; write('progress:' + slug, highWater); }
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(progress); } }
  resume.addEventListener('click', function () {
    var target = body.getBoundingClientRect().top + window.scrollY + body.offsetHeight * prior / 100 - window.innerHeight * .65;
    window.scrollTo(0, Math.max(0, target));
    resume.hidden = true; schedule();
  });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  var listen = action('listen'), stop = action('stop');
  if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
    var generation = 0;
    var synth = window.speechSynthesis;
    function finish(message) {
      generation++; synth.cancel(); stop.hidden = true; listen.disabled = false; status.textContent = message || '';
    }
    listen.hidden = false;
    listen.addEventListener('click', function () {
      var chunks = [reader.querySelector('h1').textContent].concat(Array.from(body.querySelectorAll('h2,p')).map(function (p) { return p.innerText; }));
      var token = ++generation, index = 0;
      synth.cancel(); listen.disabled = true; stop.hidden = false;
      status.textContent = 'Reading aloud with your device’s voice.';
      function next() {
        if (token !== generation) return;
        if (index >= chunks.length) { finish('Reading complete.'); return; }
        var utterance = new SpeechSynthesisUtterance(chunks[index++]); utterance.lang = 'en-US'; utterance.rate = .9;
        utterance.onend = next;
        utterance.onerror = function () { if (token === generation) finish('Read-aloud is unavailable on this device.'); };
        synth.speak(utterance);
      }
      next();
    });
    stop.addEventListener('click', function () { finish('Read-aloud stopped.'); });
    window.addEventListener('pagehide', function () { generation++; synth.cancel(); });
  }
  tools.hidden = false;
  schedule();
})();
