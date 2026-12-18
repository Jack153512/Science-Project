/* Click-to-play YouTube with a clear fallback.
   YouTube refuses to play embeds on pages opened as a file (no origin/referrer),
   so on file:// we skip the player and send people to YouTube instead. */
(function () {
  'use strict';
  var isFile = location.protocol === 'file:';
  var apiState = 0, queue = [];

  function loadApi(cb) {
    if (window.YT && window.YT.Player) return cb(true);
    queue.push(cb);
    if (apiState) return;
    apiState = 1;
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () { if (prev) prev(); apiState = 2; queue.splice(0).forEach(function (f) { f(true); }); };
    var s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = function () { apiState = 0; queue.splice(0).forEach(function (f) { f(false); }); };
    document.head.appendChild(s);
    setTimeout(function () { if (apiState === 1) { apiState = 0; queue.splice(0).forEach(function (f) { f(false); }); } }, 8000);
  }

  function fail(box, why) {
    box.classList.remove('playing'); box.classList.add('failed');
    var slot = box.querySelector('.ytf-slot'); if (slot) slot.innerHTML = '<div class="ytf-slot"></div>';
    var frame = box.querySelector('iframe'); if (frame) frame.remove();
    var m = box.querySelector('.ytf-msg'); if (m) m.textContent = why;
  }

  function setup(box) {
    var id = box.getAttribute('data-id');
    var msg = box.querySelector('.ytf-msg');
    if (isFile) {
      box.classList.add('failed');
      msg.textContent = 'Videos can’t play in a page opened as a file. Click to watch on YouTube, or start the site with Open-site.bat.';
      return;
    }
    box.querySelector('.ytf-open').addEventListener('click', function (e) {
      if (box.classList.contains('failed')) return;
      e.preventDefault();
      box.classList.add('playing');
      loadApi(function (ok) {
        if (!ok) return fail(box, 'The player couldn’t load here. Click to watch on YouTube.');
        var host = box.querySelector('.ytf-slot');
        new YT.Player(host, {
          videoId: id,
          playerVars: { rel: 0, playsinline: 1, modestbranding: 1, autoplay: 1 },
          events: {
            onReady: function (ev) { try { ev.target.playVideo(); } catch (x) {} },
            onError: function () { fail(box, 'This video can’t be played here. Click to watch on YouTube.'); }
          }
        });
      });
    });
  }

  function boot() { Array.prototype.forEach.call(document.querySelectorAll('.ytf'), setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
