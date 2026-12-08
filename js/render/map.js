/* 지도 그림 + 비행 연출
 *
 * 지도는 "보기용". 도시는 작은 점, 이름표는 선으로 빼서 겹치지 않는 자리에 둔다.
 * 이름표 위치(LABEL_POS)는 지도 상자 기준 퍼센트로 도시마다 직접 지정한 값이다.
 * 이름표·캐릭터는 HTML 요소라서 글자 크기가 화면 폭에 따라 줄지 않고, 터치 영역을 44px 이상으로 둘 수 있다.
 *
 * SP.mapView.create({ currentId, onTap(cityId) }) → { el, render(currentId), flyTo(from,to,done), bubble(cityId,text) }
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  var CORNER = { x: 88, y: 6 };               // 인천(지도 밖) 비행 출발·도착 지점 (오른쪽 위 구석)
  var LABEL_POS = {                           // 이름표 가운데 위치 (% of 지도 상자). 인천은 구석 고정
    galapagos: { x: 27, y: 11 },
    nazca:     { x: 14, y: 53 },
    cusco:     { x: 63, y: 42 },
    uyuni:     { x: 71, y: 58 },
    canaima:   { x: 62, y: 26 },
    // 2장 북중미 (지도 상자: 가로 66° × 세로 44°)
    cancun:     { x: 64, y: 86 },
    mexicocity: { x: 30, y: 86 },
    deathvalley:{ x: 22, y: 46 },
    wyoming:    { x: 60, y: 11 },
    florida:    { x: 84, y: 20 }
  };
  var SQ = { x: 0.61, y: 0.71 };              // 지도 상자 비율(가로°/100, 세로°/100) → 곡선을 "정사각형 단위"로 계산하기 위한 값. create()에서 장마다 다시 정한다
  var curChapter = 1;
  // 지도 상자 모양(가로/세로). 북중미는 실제 비율(1.5)보다 조금 덜 넓게 해서 이름표 자리를 확보한다
  var ASPECT = { 1: 61 / 71, 2: 66 / 50 };
  var FLIGHT_MS = 1500;

  function boxOf() { return SP.content.map(curChapter).box; }

  function setChapter(n) {
    curChapter = n;
    var b = boxOf();
    SQ = { x: (b.lonMax - b.lonMin) / 100, y: (b.latMax - b.latMin) / 100 };
  }

  function project(lon, lat) {
    var b = boxOf();
    return { x: (lon - b.lonMin) / (b.lonMax - b.lonMin) * 100, y: (b.latMax - lat) / (b.latMax - b.latMin) * 100 };
  }

  function cityPos(city) { return city.offMap ? CORNER : project(city.lon, city.lat); }

  // 두 점 사이 곡선의 제어점 (위쪽으로 휘게)
  function control(a, b) {
    var ax = a.x * SQ.x, ay = a.y * SQ.y, bx = b.x * SQ.x, by = b.y * SQ.y;
    var dx = bx - ax, dy = by - ay, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var px = -dy / len, py = dx / len;
    if (py > 0) { px = -px; py = -py; }
    var mx = (ax + bx) / 2 + px * len * 0.25, my = (ay + by) / 2 + py * len * 0.25;
    return { x: mx / SQ.x, y: my / SQ.y };
  }

  function bez(a, c, b, t) {
    var u = 1 - t;
    return {
      x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
      y: u * u * a.y + 2 * u * t * c.y + t * t * b.y
    };
  }

  function landSvg() {
    var m = SP.content.map(curChapter), b = m.box, S = 10;
    function pts(list) {
      return list.map(function (q) { return ((q[0] - b.lonMin) * S).toFixed(1) + ',' + ((b.latMax - q[1]) * S).toFixed(1); }).join(' ');
    }
    var W = (b.lonMax - b.lonMin) * S, H = (b.latMax - b.latMin) * S;
    var s = '<svg class="mapbg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect width="' + W + '" height="' + H + '" fill="#cfe8ff"/>' +
      '<polygon points="' + pts(m.mainland) + '" fill="#bfe3a0" stroke="#7fb36a" stroke-width="4" stroke-linejoin="round"/>';
    m.islands.forEach(function (isl) {
      s += '<polygon points="' + pts(isl) + '" fill="#bfe3a0" stroke="#7fb36a" stroke-width="4" stroke-linejoin="round"/>';
    });
    (m.labels || []).forEach(function (l) {
      var p = pts([[l.lon, l.lat]]).split(',');
      s += '<text x="' + p[0] + '" y="' + p[1] + '" text-anchor="middle" font-size="' + (l.small ? 20 : 26) +
        '" fill="#6b86a8" fill-opacity="0.8" font-family="sans-serif">' + l.text + '</text>';
    });
    return s + '</svg>';
  }

  function create(opts) {
    var current = opts.currentId;
    var chapter = opts.chapter || SP.content.chapterOf(current === 'incheon' ? 'nazca' : current);
    setChapter(chapter);
    var region = SP.content.region(SP.content.chapterInfo(chapter).region);
    var wrap = h('div', { class: 'mapview' });
    wrap.style.aspectRatio = String(ASPECT[chapter] || 61 / 71);
    wrap.style.setProperty('--arn', String(ASPECT[chapter] || 61 / 71));
    var layer = h('div', { class: 'layer' });
    var plane = h('div', { class: 'plane', hidden: true }, '✈️');
    var bg = h('div', { class: 'bgwrap' });
    bg.innerHTML = landSvg();
    wrap.appendChild(bg);
    wrap.appendChild(layer);
    wrap.appendChild(plane);

    function unlocked(id) {
      var p = SP.state.get();
      return !!(p && p.unlocked.indexOf(id) >= 0);
    }

    function stateOf(id) { return id === current ? 'cur' : (unlocked(id) ? 'done' : 'locked'); }

    function cityList() {
      return region.cities.filter(function (c) { return !c.ending; });   // 귀국 인천은 지도에 따로 없음
    }

    // 점선 경로 + 이름표 선 (겹쳐 그리는 SVG)
    function overlaySvg() {
      var s = '<svg class="overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">';
      cityList().forEach(function (c) {
        if (c.offMap) return;
        var a = cityPos(c), l = LABEL_POS[c.id];
        s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + l.x + '" y2="' + l.y + '" class="leader"/>';
      });
      var r = region.route;
      for (var i = 0; i < r.length - 1; i++) {
        var A = SP.content.getCity(r[i]), B = SP.content.getCity(r[i + 1]);
        if (!A || !B || B.ending || !unlocked(B.id)) continue;
        var pa = cityPos(A), pb = cityPos(B), c = control(pa, pb);
        s += '<path d="M' + pa.x + ' ' + pa.y + ' Q' + c.x + ' ' + c.y + ' ' + pb.x + ' ' + pb.y + '" class="route"/>';
      }
      s += '<path class="trail" id="sp-trail" d=""/></svg>';
      return s;
    }

    function stars(id) {
      var n = SP.progress.starCount(id);
      return '⭐'.repeat(n) + '☆'.repeat(3 - n);
    }

    function labelEl(c) {
      var st = stateOf(c.id);
      var sub = st === 'cur' ? '📍 여기!' : (st === 'done' ? (c.offMap ? c.flag + ' 출발!' : c.flag + ' ' + stars(c.id)) : '🔒');
      var kids = [];
      if (c.offMap && st === 'cur') {
        var p = SP.state.get();
        kids.push(SP.ui.art(SP.avatar.svg(p.avatar, { size: 36, crop: 'head', still: true }), 'label-face'));
      }
      kids.push(h('span', { class: 'label-text' }, [h('span', { class: 'label-name' }, c.name), h('small', null, sub)]));
      var attrs = {
        type: 'button',
        class: 'city-label ' + st + (c.offMap ? ' corner' : ''),
        'data-city': c.id,
        'aria-label': c.name + ' ' + (st === 'locked' ? '잠겨 있어요' : st === 'cur' ? '지금 있는 곳' : '다녀온 곳'),
        onclick: function () { opts.onTap(c.id); }
      };
      if (!c.offMap) attrs.style = 'left:' + LABEL_POS[c.id].x + '%;top:' + LABEL_POS[c.id].y + '%';
      return h('button', attrs, kids);
    }

    function render(currentId) {
      if (currentId !== undefined) current = currentId;
      layer.innerHTML = overlaySvg();
      cityList().forEach(function (c) {
        if (!c.offMap) {
          var a = cityPos(c);
          layer.appendChild(h('div', { class: 'city-dot ' + stateOf(c.id), style: 'left:' + a.x + '%;top:' + a.y + '%' }));
        }
      });
      cityList().forEach(function (c) { layer.appendChild(labelEl(c)); });
      // 내 캐릭터: 현재 도시의 점 위에 (인천은 이름표 안에 얼굴로 표시)
      var cc = SP.content.getCity(current);
      var p = SP.state.get();
      if (cc && !cc.offMap && p && SP.content.chapterOf(current) === chapter) {   // 다른 장의 도시는 이 지도에 그리지 않는다
        var a2 = cityPos(cc);
        var marker = h('div', { class: 'map-avatar', style: 'left:max(22px,' + a2.x + '%);top:' + a2.y + '%' });   // 갈라파고스처럼 가장자리 도시에서도 캐릭터가 안 잘리게
        marker.appendChild(SP.ui.art(SP.avatar.svg(p.avatar, { size: 40, pose: 'idle' })));
        layer.appendChild(marker);
      }
    }

    function reducedMotion() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // from → to 비행. 끝나면 done()
    function flyTo(fromId, toId, done) {
      var A = SP.content.getCity(fromId), B = SP.content.getCity(toId);
      var pa = cityPos(A), pb = cityPos(B), c = control(pa, pb);
      var trail = layer.querySelector('#sp-trail');
      var samples = [];
      wrap.classList.add('flying');
      plane.hidden = false;
      var dur = reducedMotion() ? 400 : FLIGHT_MS;
      var t0 = null;

      function frame(ts) {
        if (t0 === null) t0 = ts;
        var raw = Math.min(1, (ts - t0) / dur);
        var t = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;    // 천천히 출발 → 천천히 도착
        var q = bez(pa, c, pb, t);
        var q2 = bez(pa, c, pb, Math.min(1, t + 0.01));
        var ang = Math.atan2((q2.y - q.y) * SQ.y, (q2.x - q.x) * SQ.x) * 180 / Math.PI;
        plane.style.left = q.x + '%';
        plane.style.top = q.y + '%';
        plane.style.transform = 'translate(-50%,-50%) rotate(' + (ang + 45) + 'deg)';   // ✈️ 이모지는 오른쪽 위를 향함
        samples.push(q.x.toFixed(2) + ' ' + q.y.toFixed(2));
        if (trail) trail.setAttribute('d', 'M' + samples.join(' L'));
        if (raw < 1) { requestAnimationFrame(frame); return; }
        plane.hidden = true;
        wrap.classList.remove('flying');
        render(toId);
        if (done) done();
      }
      requestAnimationFrame(frame);
    }

    // 이름표 위에 말풍선
    function bubble(cityId, text) {
      var pos = LABEL_POS[cityId];
      var old = wrap.querySelector('.bubble');
      if (old) old.remove();
      var b = h('div', { class: 'bubble', style: 'left:' + (pos ? pos.x : 50) + '%;top:' + (pos ? pos.y : 50) + '%' }, text);
      wrap.appendChild(b);
      setTimeout(function () { b.remove(); }, 1800);
    }

    render();
    return { el: wrap, chapter: chapter, render: render, flyTo: flyTo, bubble: bubble };
  }

  SP.mapView = { create: create, LABEL_POS: LABEL_POS, CORNER: CORNER };
})(window.SP);
