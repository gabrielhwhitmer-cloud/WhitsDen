// Mobile menu toggle. The site works without JavaScript; this only collapses the menu on small screens.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  function set(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
})();

// Time-of-day lighting: the script in <head> picks day, dusk or night from the visitor's clock. This adds the Auto/Day/Dusk/Night buttons.
(function () {
  var root = document.documentElement, box = document.querySelector('.theme-pick');
  if (!box) return;
  var meta = document.querySelector('meta[name="theme-color"]');
  var colors = { day: '#0c0a09', dusk: '#1a110b', night: '#0c0a09' };
  function stored() { try { return localStorage.getItem('wd-theme') || 'auto'; } catch (e) { return 'auto'; } }
  function auto() {
    var n = new Date(), h = n.getHours() + n.getMinutes() / 60;
    var y = Math.floor((n - new Date(n.getFullYear(), 0, 0)) / 864e5), k = Math.cos(2 * Math.PI * (y - 172) / 365);
    var sr = 6.5 - 1.3 * k, ss = 18.5 + 1.5 * k;
    if (h >= sr + 1 && h < ss - 1.5) return 'day';
    if ((h >= sr - 1 && h < sr + 1) || (h >= ss - 1.5 && h < ss + 1.5)) return 'dusk';
    return 'night';
  }
  function apply(v) {
    var t = v === 'auto' ? auto() : v;
    root.setAttribute('data-theme', t);
    if (meta) meta.setAttribute('content', colors[t]);
    [].forEach.call(box.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-t') === v ? 'true' : 'false'); });
  }
  box.addEventListener('click', function (e) {
    var v = e.target.getAttribute && e.target.getAttribute('data-t');
    if (!v) return;
    try { if (v === 'auto') localStorage.removeItem('wd-theme'); else localStorage.setItem('wd-theme', v); } catch (err) {}
    apply(v);
  });
  apply(stored());
  function refreshAuto() { if (stored() === 'auto') apply('auto'); }
  window.setInterval(refreshAuto, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshAuto(); });
})();
