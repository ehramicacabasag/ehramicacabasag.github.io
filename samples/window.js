/* Shared by the five sample pages. The main page holds each of them in an iframe and opens it in place */
(function () {
  if (self === top) return;
  var root = document.documentElement, reels = document.querySelector('.watch');
  /* In a window: show only the title block, and tell the main page where it is. Messages also work on file:// */
  if (!reels) root.classList.add('framed');
  function measure() {
    var r = [].map.call(document.querySelectorAll('.top h1,.top .lede'), function (el) {
      var g = document.createRange(); g.selectNodeContents(el);
      return g.getBoundingClientRect();
    });
    var min = function (k) { return Math.min.apply(0, r.map(function (b) { return b[k]; })); };
    var max = function (k) { return Math.max.apply(0, r.map(function (b) { return b[k]; })); };
    parent.postMessage({ title: { l: min('left') + scrollX, t: min('top') + scrollY, r: max('right') + scrollX, b: max('bottom') + scrollY, w: document.querySelector('.top .hills').getBoundingClientRect().bottom + scrollY } }, '*');
  }
  addEventListener('message', function (e) {
    if (e.source !== parent || !e.data || !e.data.peek) return;
    var close = e.data.peek === 'close';
    if (reels) {
      if (close) document.querySelectorAll('video').forEach(function (v) { v.pause(); });
      else if (e.data.at) document.getElementById(e.data.at).scrollIntoView({ behavior: 'instant' });
      return;
    }
    root.classList.toggle('framed', close);
    if (close) {
      scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(measure, 500); /* the screen can have a new size */
    }
  });
  /* links to the main page close this page instead of loading the main page again */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="../index.html"]');
    if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    parent.postMessage({ leave: a.hash || '#top' }, '*');
  });
  addEventListener('load', measure);
  addEventListener('resize', measure);
  if (document.fonts) document.fonts.ready.then(measure);
})();
