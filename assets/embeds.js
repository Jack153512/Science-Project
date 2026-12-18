(function () {
  'use strict';
  var INK = '#202923', GREEN = '#36644b', WARM = '#c8643c', BLUE = '#4a7c96', MUTED = '#69736b';
  var COL = { k: INK, g: GREEN, w: WARM, b: BLUE };
  var inits = {};

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function markers(p) {
    var s = '<defs>';
    for (var k in COL) {
      s += '<marker id="' + p + k + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
        '<path d="M1 1 L9 5 L1 9" fill="none" stroke="' + COL[k] + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker>';
    }
    return s + '</defs>';
  }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function btns(list, cls) {
    return '<div class="ctl ' + (cls || '') + '">' + list.map(function (b) {
      return '<button type="button" data-k="' + b[0] + '">' + b[1] + '</button>';
    }).join('') + '</div>';
  }
  function setActive(root, key) {
    $$('.ctl button', root).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-k') === key); b.setAttribute('aria-pressed', b.getAttribute('data-k') === key); });
  }

  /* ---------- carbon cycle ---------- */
  inits.carbon = function (m) {
    var P = {
      photo: ['Photosynthesis', 'Removes carbon dioxide from the atmosphere. Plants use it to produce glucose.'],
      feed: ['Feeding', 'Transfers carbon from one organism to another.'],
      resp: ['Respiration', 'Releases carbon dioxide into the atmosphere.'],
      decomp: ['Decomposition', 'Decomposers break down dead organisms and release carbon dioxide through respiration.'],
      comb: ['Combustion', 'Burning fuels or biomass releases carbon dioxide.']
    };
    function A(proc, d, c) {
      return '<path data-proc="' + proc + '" d="' + d + '" fill="none" stroke="' + COL[c] + '" stroke-width="3" stroke-linecap="round" marker-end="url(#cc' + c + ')"/>';
    }
    function T(proc, x, y, t, anchor) {
      return '<text class="hand" data-proc="' + proc + '" x="' + x + '" y="' + y + '" font-size="22" fill="' + INK + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + t + '</text>';
    }
    var svg = '<svg class="cc" viewBox="0 0 640 430" role="img" aria-label="Carbon cycle diagram">' + markers('cc') +
      '<g filter="url(#wobble)">' +
      '<ellipse cx="320" cy="46" rx="125" ry="30" fill="#eef2ee" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="100" y="272" width="16" height="72" fill="#8a6a45" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="108" cy="232" r="52" fill="#cfe3d5" stroke="' + INK + '" stroke-width="2"/>' +
      '<ellipse cx="505" cy="305" rx="62" ry="34" fill="#f3e6c8" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="572" cy="288" r="17" fill="#f3e6c8" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M470 335 v28 M495 338 v25 M520 338 v25 M545 332 v31" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M565 135 C538 115 548 88 563 62 C569 84 594 94 589 117 C587 127 578 135 565 135Z" fill="#f0a35e" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M0 388 L640 388 L640 430 L0 430Z" fill="#e7dcc6" stroke="' + INK + '" stroke-width="2"/>' +
      A('photo', 'M255 70 Q175 105 150 188', 'g') +
      A('resp', 'M68 195 Q40 100 200 54', 'w') + A('resp', 'M492 262 Q440 130 402 72', 'w') +
      A('comb', 'M538 88 Q470 72 436 58', 'w') +
      A('feed', 'M168 300 Q330 352 445 308', 'g') +
      A('decomp', 'M108 346 L108 382', 'k') + A('decomp', 'M505 342 L505 382', 'k') + A('decomp', 'M322 383 Q352 230 322 80', 'k') +
      '</g>' +
      '<text x="320" y="51" text-anchor="middle" font-size="15" font-weight="600" fill="' + INK + '">CO₂ in the air</text>' +
      '<text x="108" y="237" text-anchor="middle" font-size="14" font-weight="600" fill="' + INK + '">Plants</text>' +
      '<text x="502" y="310" text-anchor="middle" font-size="14" font-weight="600" fill="' + INK + '">Animals</text>' +
      '<text x="563" y="158" text-anchor="middle" font-size="13" fill="' + MUTED + '">burning fuels</text>' +
      '<text x="320" y="414" text-anchor="middle" font-size="13" fill="' + INK + '">decomposers in the soil, feeding on dead plants and animals</text>' +
      T('photo', 190, 150, 'photosynthesis') + T('resp', 22, 140, 'respiration') + T('resp', 478, 224, 'respiration') +
      T('comb', 470, 48, 'combustion') + T('feed', 212, 366, 'feeding') + T('decomp', 340, 240, 'decomposition') +
      '</svg>';
    m.innerHTML = svg + btns([['photo', 'Photosynthesis'], ['feed', 'Feeding'], ['resp', 'Respiration'], ['decomp', 'Decomposition'], ['comb', 'Combustion'], ['all', 'Show all']], 'center') +
      '<p class="readout" aria-live="polite">Tap a process to follow the carbon.</p>';
    var s = $('svg', m), out = $('.readout', m);
    m.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var k = b.getAttribute('data-k');
      $$('[data-proc]', s).forEach(function (n) { n.classList.toggle('on', k !== 'all' && n.getAttribute('data-proc') === k); });
      s.classList.toggle('has-on', k !== 'all');
      setActive(m, k);
      out.innerHTML = k === 'all' ? 'Every arrow is carbon on the move.' : '<strong>' + P[k][0] + ':</strong> ' + P[k][1];
    });
  };

    function boot() {
    $$('[data-embed]').forEach(function (f) {
      var k = f.getAttribute('data-embed'), mount = $('.mount', f);
      if (inits[k] && mount) { try { inits[k](mount); } catch (err) { console.error('embed ' + k, err); mount.textContent = 'This interactive could not load.'; } }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
