/* Shared by the four sample pages that sit in a window on the main page */
(function () {
  if (self !== top) {
    /* In the window: show only the title block, and tell the main page where it is. Messages also work on file:// */
    var root = document.documentElement;
    root.classList.add('framed');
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
      if (e.source !== parent || !e.data) return;
      if (e.data.peek) root.classList.toggle('framed', e.data.peek === 'close');
    });
    addEventListener('load', measure);
    addEventListener('resize', measure);
    if (document.fonts) document.fonts.ready.then(measure);
    return;
  }
  /* On its own: tell the main page which window to shrink back into */
  try {
    var here = location.pathname.split('/').pop(), viaWindow = sessionStorage.peekTo === here;
    if (!viaWindow) sessionStorage.removeItem('peekTo');
    addEventListener('pagehide', function () { sessionStorage.peekFrom = here; sessionStorage.peekScroll = Math.round(scrollY); });
    addEventListener('pageswap', function (e) { if (e.viewTransition && e.activation && /index\.html(#samples)?$|\/$/.test(e.activation.entry.url)) e.viewTransition.skipTransition(); });
    /* going back keeps the main page as it was, so the zoom starts at once */
    document.addEventListener('click', function (e) {
      if (e.target.closest('.back') && viaWindow && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.button) { e.preventDefault(); history.back(); }
    });
  } catch (e) {}
})();
