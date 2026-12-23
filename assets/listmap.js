/* 一覧の「地図」：今の一覧（エリア・キーワードで絞った結果）を地図の上にピンで並べる。宿と食べるのページで共通に使う
   同じ場所に何件もあるときは、1本のピンに件数を出す。ピンを押すと、下にその場所の宿・お店が出る */
(function () {
  'use strict';
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var T = (window.I18N && window.I18N.T) || function (s, v) { return v ? String(s).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : s; };
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">' + T('地理院タイル') + '</a>';
  var dlg = null, map = null, layer = null, opener = null, picked = null, cur = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) { return '<svg class="' + (cls || 'icon') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function telHref(t) { return 'tel:' + String(t).replace(/[^0-9+]/g, ''); }

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'lm-dialog';
    dlg.id = 'lm-dialog';
    dlg.setAttribute('aria-labelledby', 'lm-title');
    dlg.innerHTML =
      '<div class="lm-head">' +
        '<h2 class="lm-title" id="lm-title">' + icon('map') + '<span id="lm-title-t">' + T('地図') + '</span></h2>' +
        '<button type="button" class="lm-close" data-lm-close>' + icon('x') + '<span>' + T('一覧に戻る') + '</span></button>' +
      '</div>' +
      '<p class="lm-note" id="lm-note"></p>' +
      '<div class="lm-body">' +
        '<div class="lm-map" id="lm-map" role="region" aria-label="' + T('地図') + '"></div>' +
        '<div class="lm-panel" id="lm-panel" hidden></div>' +
      '</div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-lm-close]')) { dlg.close(); return; }
      if (e.target.closest('[data-lm-pclose]')) { hidePanel(); return; }
      var a = e.target.closest('a[href^="#"]');
      if (a) dlg.close(); // 詳細へ進むときは地図を閉じてから
    });
    dlg.addEventListener('close', function () {
      document.documentElement.classList.remove('sheet-open');
      if (opener && document.contains(opener) && !location.hash.match(/^#\/(stay|eat)\//)) opener.focus();
    });
  }

  function hidePanel() {
    var p = document.getElementById('lm-panel');
    p.hidden = true; p.innerHTML = '';
    if (picked) { picked.getElement() && picked.getElement().classList.remove('is-picked'); picked = null; }
  }

  function showGroup(g, marker) {
    if (picked && picked.getElement()) picked.getElement().classList.remove('is-picked');
    picked = marker;
    if (marker.getElement()) marker.getElement().classList.add('is-picked');
    var p = document.getElementById('lm-panel');
    p.innerHTML =
      '<div class="lm-ph">' +
        '<p class="lm-pt">' + icon('pin') + '<span>' + T('{p}・{n}件', { p: esc(g.place), n: g.items.length }) + '</span></p>' +
        '<button type="button" class="lm-pclose" data-lm-pclose aria-label="' + T('この一覧を閉じる') + '">' + icon('x') + '</button>' +
      '</div>' +
      '<ul class="lm-items">' + g.items.map(function (it) {
        return '<li class="lm-item">' +
          '<a class="lm-ph-img" href="' + esc(it.href) + '" tabindex="-1" aria-hidden="true">' +
            (it.photo ? '<img src="' + esc(it.photo) + '" alt="" loading="lazy" decoding="async">' : icon(cur.emptyIcon || 'pin', 'icon lm-noimg')) +
          '</a>' +
          '<div class="lm-info">' +
            '<a class="lm-name" href="' + esc(it.href) + '">' + esc(it.name) + '</a>' +
            (it.sub ? '<p class="lm-sub">' + esc(it.sub) + '</p>' : '') +
            (it.price ? '<p class="lm-price"><b>' + esc(it.price) + '</b>' + (it.priceNote ? '<span>' + esc(it.priceNote) + '</span>' : '') + '</p>' : '') +
            '<div class="lm-acts">' +
              '<a class="btn sm lm-go" href="' + esc(it.href) + '">' + T('詳細') + icon('right') + '</a>' +
              (it.tel ? '<a class="btn sm lm-tel" href="' + esc(telHref(it.tel)) + '" aria-label="' + T('{name}に電話する（{tel}）', { name: esc(it.name), tel: esc(T(it.tel)) }) + '">' + icon('tel') + '<span>' + T('電話') + '</span></a>' : '') +
            '</div>' +
          '</div></li>';
      }).join('') + '</ul>';
    p.hidden = false;
    p.scrollTop = 0;
    keepVisible(marker, p);
    var first = p.querySelector('.lm-name');
    if (first) first.focus({ preventScroll: true });
  }
  // 押したピンが下の一覧に隠れるときは、見えるところまで地図をずらす
  function keepVisible(marker, p) {
    var mr = document.getElementById('lm-map').getBoundingClientRect(), pr = p.getBoundingClientRect();
    var pt = map.latLngToContainerPoint(marker.getLatLng());
    var top = pr.top - mr.top, right = pr.right - mr.left;
    var hidden = pt.y > top - 24 && pt.x < right + 24;
    if (!hidden) return;
    if (mr.width - right > 220) map.panBy([pt.x - (right + (mr.width - right) / 2), 0]); // 横に空きがある（パソコン）
    else map.panBy([0, pt.y - top / 2]);
  }

  // 同じ場所（座標がほぼ同じ）をまとめる
  function group(items) {
    var m = new Map();
    items.forEach(function (it) {
      if (it.lat == null || it.lng == null) return;
      var k = it.lat.toFixed(4) + ',' + it.lng.toFixed(4);
      if (!m.has(k)) m.set(k, { lat: it.lat, lng: it.lng, items: [] });
      m.get(k).items.push(it);
    });
    return Array.from(m.values());
  }
  // 今の縮尺で、ピンどうしが重なる場所をひとつにまとめる（拡大すると分かれる）
  // まとめたあとの丸どうしがまだ重なるなら、もう一度まとめる（数字の丸が重ならないように）
  var R = 30;
  function pinSize(c) { return c.items.length > 1 ? 34 : 22; }
  function cluster(groups) {
    var z = map.getZoom(), out = [];
    function center(c) {
      var la = 0, ln = 0, n = 0;
      c.members.forEach(function (g) { la += g.lat * g.items.length; ln += g.lng * g.items.length; n += g.items.length; });
      c.lat = la / n; c.lng = ln / n; c.px = map.project([c.lat, c.lng], z);
    }
    groups.forEach(function (g) {
      var pt = map.project([g.lat, g.lng], z), hit = null;
      for (var i = 0; i < out.length; i++) {
        if (Math.abs(out[i].px.x - pt.x) < R && Math.abs(out[i].px.y - pt.y) < R) { hit = out[i]; break; }
      }
      if (hit) { hit.members.push(g); hit.items = hit.items.concat(g.items); }
      else out.push({ px: pt, members: [g], items: g.items.slice() });
    });
    out.forEach(center);
    for (var merged = true; merged;) {
      merged = false;
      for (var i = 0; i < out.length && !merged; i++) {
        for (var j = i + 1; j < out.length; j++) {
          var need = (pinSize(out[i]) + pinSize(out[j])) / 2 + 4;
          if (out[i].px.distanceTo(out[j].px) < need) {
            out[i].members = out[i].members.concat(out[j].members); out[i].items = out[i].items.concat(out[j].items);
            out.splice(j, 1); center(out[i]); merged = true; break;
          }
        }
      }
    }
    out.forEach(function (c) {
      c.items.sort(function (a, b) { return a._i - b._i; }); // 一覧と同じ順に
      var places = new Set(c.items.map(function (it) { return it.place; }));
      c.place = places.size === 1 ? c.items[0].place : T('この付近');
    });
    return out;
  }

  var groups = [], hereMk = null;
  function drawPins() {
    if (layer) layer.remove();
    layer = L.layerGroup().addTo(map);
    picked = null;
    cluster(groups).forEach(function (g) {
      var n = g.items.length;
      var names = g.items.map(function (it) { return it.name; });
      var label = n > 1 ? T('{p}の{n}件（{names}）', { p: g.place, n: n, names: names.slice(0, 3).join(T('、')) + (n > 3 ? T('ほか') : '') }) : names[0];
      var mk = L.marker([g.lat, g.lng], {
        icon: L.divIcon({ className: 'lm-pin' + (n > 1 ? ' is-many' : ''), html: '<span>' + (n > 1 ? n : '') + '</span>', iconSize: n > 1 ? [34, 34] : [22, 22] }),
        title: label, alt: label, riseOnHover: true
      });
      mk.on('click', function () { showGroup(g, mk); });
      mk.addTo(layer);
    });
    if (cur.here) {
      L.marker(cur.here, { icon: L.divIcon({ className: 'lm-here', html: '<span></span>', iconSize: [18, 18] }), title: T('現在地'), alt: T('現在地'), keyboard: false, interactive: false, zIndexOffset: 2000 }).addTo(layer);
    }
  }
  function fit() {
    var pts = groups.map(function (g) { return [g.lat, g.lng]; });
    if (pts.length === 1) map.setView(pts[0], 14, { animate: false });
    else if (pts.length) map.fitBounds(L.latLngBounds(pts), { padding: [28, 28], maxZoom: 15, animate: false });
    else map.setView([28.32, 129.45], 9, { animate: false });
  }

  function draw() {
    if (!map) {
      map = L.map('lm-map', { zoomSnap: 0.5 });
      L.tileLayer(TILE_URL, { maxZoom: 18, attribution: TILE_ATTR }).addTo(map);
      map.on('zoomend', function () { if (cur) drawPins(); });
    }
    cur.items.forEach(function (it, i) { it._i = i; });
    groups = group(cur.items);
    hidePanel();
    map.invalidateSize();
    fit();
    drawPins();
  }

  // o: { title, note, items:[{name, href, lat, lng, place, sub, price, priceNote, photo, tel}], here:[lat,lng]|null, opener, emptyIcon }
  function open(o) {
    if (typeof window.L === 'undefined') { return false; }
    if (!dlg) build();
    cur = o; opener = o.opener || document.activeElement;
    document.getElementById('lm-title-t').textContent = o.title;
    document.getElementById('lm-note').textContent = o.note || '';
    document.documentElement.classList.add('sheet-open');
    dlg.showModal();
    draw();
    // 地図の大きさが決まってから、もう一度ぴったり収め直す（開いた直後は大きさが決まっていないことがある）
    requestAnimationFrame(function () { map.invalidateSize(); fit(); });
    var cl = dlg.querySelector('.lm-close');
    if (cl) cl.focus();
    return true;
  }

  window.AmamiListMap = { open: open, close: function () { if (dlg && dlg.open) dlg.close(); }, _map: function () { return map; } };
})();
