/* 캐릭터 SVG 생성 — 블록 장난감 스타일
 *
 * SP.avatar.svg(avatar, { size, pose, crop, still }) → SVG 문자열
 *   pose : 'idle'(기본) | 'cheer'(정답) | 'sad'(오답)
 *   crop : 'head' 이면 얼굴 부분만 (프로필 칸·여권 사진용)
 *   still: true 이면 위아래 흔들림 애니메이션 없음
 *
 * 좌표: viewBox "0 -8 100 168" (기술노트의 0 0 100 160에서 위쪽 8만 늘림 — 아프로·모자가 잘리지 않게)
 * 그리는 순서: back → legs → torso → body → arms → neck → head → face → face item → hair front → hat → hand
 * 이 파일은 DOM·state에 의존하지 않는다(rng만 호출 시점에 사용). 그래서 node와 미리보기 페이지에서도 돌려 볼 수 있음.
 */
(function (SP) {
  'use strict';

  var OL = '#2b2b2b';   // 외곽선

  var SKIN       = ['#FFE0C7', '#F5C9A0', '#E8B48A', '#D49A6A', '#B97A50', '#9A5E3A', '#7A4529', '#5A311D'];
  var HAIR_COLOR = ['#2B2B2B', '#5A3825', '#8B5A2B', '#E8C35A', '#C0462E', '#9E9E9E', '#3D6FD9', '#F07AB0'];
  var CLOTH      = ['#E5484D', '#F5A524', '#F7D13B', '#6CC24A', '#2FA66A', '#2BB5C9', '#2F80ED', '#7B5BE0', '#E56CB0', '#8A8F9E'];

  var EYES   = [{ id: 'round', name: '동그란 눈' }, { id: 'happy', name: '웃는 눈' }, { id: 'sparkle', name: '반짝 눈' }, { id: 'glasses', name: '안경' }];
  var MOUTHS = [{ id: 'smile', name: '미소' }, { id: 'grin', name: '활짝' }, { id: 'oh', name: '오' }, { id: 'tongue', name: '메롱' }];
  var SLOTS  = ['hat', 'face', 'neck', 'body', 'back', 'hand'];

  /* ---------- 그리기 도우미 ---------- */
  function R(x, y, w, h, rx) { return { x: x, y: y, w: w, h: h, rx: rx == null ? 3 : rx }; }
  function C(cx, cy, r) { return { c: 1, cx: cx, cy: cy, r: r }; }

  function shapeTag(s, fill, stroke, sw) {
    var a = ' fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"' : '');
    if (s.c) return '<circle cx="' + s.cx + '" cy="' + s.cy + '" r="' + s.r + '"' + a + '/>';
    return '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="' + s.rx + '"' + a + '/>';
  }

  // 하나의 외곽선 + 하나의 색으로 보이게 겹치기 (안쪽 겹치는 선이 안 보임)
  function union(list, fill) {
    var o = '', i;
    for (i = 0; i < list.length; i++) o += shapeTag(list[i], OL, OL, 4);
    for (i = 0; i < list.length; i++) o += shapeTag(list[i], fill);
    return o;
  }

  // 외곽선이 있는 단독 사각형
  function box(x, y, w, h, fill, rx) { return shapeTag(R(x, y, w, h, rx), fill, OL, 2); }

  /* ---------- 헤어 (앞/뒤 조각을 따로) ---------- */
  var BANGS = [R(28, 4, 44, 13, 4), R(28, 14, 12, 8, 2)];

  var HAIRS = {
    short: {
      name: '짧은 머리',
      back: function () { return ''; },
      front: function (c) { return union(BANGS.concat([R(28, 14, 5, 16, 2), R(67, 14, 5, 16, 2)]), c); }
    },
    sports: {
      name: '스포츠머리',
      back: function () { return ''; },
      front: function (c) { return union([R(31, 6, 38, 8, 3)], c); }
    },
    bob: {
      name: '단발',
      back: function (c) { return union([R(23, 8, 54, 38, 6)], c); },
      front: function (c) { return union(BANGS.concat([R(25, 14, 9, 28, 2), R(66, 14, 9, 28, 2)]), c); }
    },
    long: {
      name: '긴 생머리',
      back: function (c) { return union([R(22, 8, 56, 84, 6)], c); },
      front: function (c) { return union(BANGS.concat([R(25, 14, 9, 40, 2), R(66, 14, 9, 40, 2)]), c); }
    },
    ponytail: {
      name: '포니테일',
      back: function (c) { return union([R(68, 10, 13, 42, 5)], c) + box(66, 14, 16, 6, '#E5484D', 2); },
      front: function (c) { return union(BANGS.concat([R(28, 14, 5, 16, 2), R(67, 14, 5, 16, 2)]), c); }
    },
    pigtails: {
      name: '양갈래',
      back: function (c) { return union([R(15, 12, 13, 38, 5), R(72, 12, 13, 38, 5)], c) + box(14, 15, 15, 5, '#F5A524', 2) + box(71, 15, 15, 5, '#F5A524', 2); },
      front: function (c) { return union(BANGS.concat([R(26, 12, 6, 12, 2), R(68, 12, 6, 12, 2)]), c); }
    },
    curly: {
      name: '곱슬',
      back: function (c) { return union([C(34, 28, 10), C(66, 28, 10), C(50, 34, 14)], c); },
      front: function (c) { return union([C(34, 12, 9), C(50, 8, 10), C(66, 12, 9), C(27, 22, 7), C(73, 22, 7), C(42, 6, 8), C(58, 6, 8)], c); }
    },
    afro: {
      name: '아프로',
      back: function (c) { return union([C(50, 22, 28)], c); },
      front: function (c) { return union([R(31, 5, 38, 11, 4), R(29, 12, 5, 12, 2), R(66, 12, 5, 12, 2)], c); }
    },
    braid: {
      name: '땋은 머리',
      back: function (c) { return union([R(26, 8, 48, 30, 6)], c); },
      front: function (c) {
        return union(BANGS.concat([R(28, 14, 5, 16, 2), R(67, 14, 5, 16, 2)]), c) +
          box(24, 34, 10, 9, c, 3) + box(26, 42, 9, 9, c, 3) + box(24, 50, 10, 9, c, 3) + box(26, 58, 9, 9, c, 3) +
          box(25, 66, 9, 5, '#F5A524', 2);
      }
    },
    bald: {
      name: '민머리',
      back: function () { return ''; },
      front: function () { return ''; }
    }
  };
  var HAIR_LIST = ['short', 'sports', 'bob', 'long', 'ponytail', 'pigtails', 'curly', 'afro', 'braid', 'bald'].map(function (id) {
    return { id: id, name: HAIRS[id].name };
  });

  /* ---------- 눈·입 ---------- */
  var DARK = '#222';
  var MOUTH_COLOR = '#7a1f2b';
  var LINE = '#5a2a2a';

  function dot(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + DARK + '"/>'; }
  function shine(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff"/>'; }

  var EYE_ART = {
    round: function () {
      return dot(40, 24, 3.4) + dot(60, 24, 3.4) + shine(41, 23, 1) + shine(61, 23, 1);
    },
    happy: function () {
      var a = ' fill="none" stroke="' + DARK + '" stroke-width="2.6" stroke-linecap="round"';
      return '<path d="M35.5 26 Q40 20 44.5 26"' + a + '/><path d="M55.5 26 Q60 20 64.5 26"' + a + '/>';
    },
    sparkle: function () {
      return dot(40, 24, 4.8) + dot(60, 24, 4.8) + shine(41.8, 22, 1.7) + shine(61.8, 22, 1.7) + shine(38.4, 26, 0.9) + shine(58.4, 26, 0.9);
    },
    glasses: function () {
      var f = ' rx="3" fill="#ffffff" fill-opacity="0.35" stroke="' + OL + '" stroke-width="2"';
      return dot(40, 24, 3) + dot(60, 24, 3) + shine(41, 23, 0.9) + shine(61, 23, 0.9) +
        '<rect x="33.5" y="18" width="13" height="12"' + f + '/><rect x="53.5" y="18" width="13" height="12"' + f + '/>' +
        '<path d="M46.5 23 H53.5" stroke="' + OL + '" stroke-width="2" fill="none"/>';
    }
  };

  var MOUTH_ART = {
    smile: function () {
      return '<path d="M44 34 Q50 40 56 34" fill="none" stroke="' + LINE + '" stroke-width="2.4" stroke-linecap="round"/>';
    },
    grin: function () {
      return '<path d="M43 33 Q50 46 57 33 Z" fill="' + MOUTH_COLOR + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M45 33.5 H55 V36 H45 Z" fill="#fff"/>';
    },
    oh: function () {
      return '<ellipse cx="50" cy="37" rx="3.2" ry="4" fill="' + MOUTH_COLOR + '" stroke="' + LINE + '" stroke-width="1.8"/>';
    },
    tongue: function () {
      return '<path d="M44 34 Q50 40 56 34" fill="none" stroke="' + LINE + '" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M47 37 v4 q3 3 6 0 v-4 z" fill="#ff7a9a" stroke="' + LINE + '" stroke-width="1.6" stroke-linejoin="round"/>';
    }
  };

  /* ---------- 입력 정리 ---------- */
  function defaults() {
    return {
      skin: 2, hair: 'short', hairColor: 0, eyes: 'round', mouth: 'smile',
      top: 4, bottom: 7,
      equipped: { hat: null, face: null, neck: null, body: null, back: null, hand: null }
    };
  }

  function idx(v, n) {
    v = parseInt(v, 10);
    if (!(v >= 0)) v = 0;
    return v % n;
  }

  function normalize(av) {
    var d = defaults();
    av = av || {};
    var eq = Object.assign({}, d.equipped, av.equipped || {});
    return {
      skin: idx(av.skin, SKIN.length),
      hair: HAIRS[av.hair] ? av.hair : d.hair,
      hairColor: idx(av.hairColor, HAIR_COLOR.length),
      eyes: EYE_ART[av.eyes] ? av.eyes : d.eyes,
      mouth: MOUTH_ART[av.mouth] ? av.mouth : d.mouth,
      top: idx(av.top, CLOTH.length),
      bottom: idx(av.bottom, CLOTH.length),
      equipped: eq
    };
  }

  /* ---------- 본체 ---------- */
  function arm(x, angle, topColor, skin) {
    var g = '<g transform="rotate(' + angle + ' ' + (x + 7) + ' 54)">';
    return g + box(x, 50, 14, 36, topColor, 3) + box(x, 84, 14, 12, skin, 3) + '</g>';
  }

  function svg(avatar, opts) {
    opts = opts || {};
    var av = normalize(avatar);
    var pose = opts.pose === 'cheer' || opts.pose === 'sad' ? opts.pose : 'idle';
    var size = opts.size || 120;

    var skin = SKIN[av.skin], top = CLOTH[av.top], bottom = CLOTH[av.bottom], hc = HAIR_COLOR[av.hairColor];
    var hair = HAIRS[av.hair];

    // 아이템 그림은 M5에서 SP.avatar.itemArt[아이템id] = function(skin, topColor) → SVG 문자열 로 등록
    function item(slot) {
      var id = av.equipped[slot];
      var art = id && SP.avatar.itemArt[id];
      return art ? art(skin, top) : '';
    }

    var leftAngle = pose === 'cheer' ? 150 : 0;
    var rightAngle = pose === 'cheer' ? -150 : 0;
    var headShift = pose === 'sad' ? ' transform="translate(0 2.5) rotate(4 50 48)"' : '';

    var o = '';
    o += hair.back(hc) + item('back');                                         // 1 back
    o += box(30, 98, 19, 46, bottom, 3) + box(51, 98, 19, 46, bottom, 3);      // 2 legs
    o += box(29, 142, 21, 8, '#3b3b4f', 3) + box(50, 142, 21, 8, '#3b3b4f', 3);
    o += box(28, 50, 44, 48, top, 3);                                          // 3 torso
    o += item('body');                                                         // 4 body
    o += arm(14, leftAngle, top, skin) + arm(72, rightAngle, top, skin);       // 5 arms
    o += item('neck');                                                         // 6 neck
    o += '<g' + headShift + '>';
    o += box(43, 46, 14, 8, skin, 1);                                          //   목
    o += box(30, 8, 40, 40, skin, 4);                                          // 7 head
    o += '<circle cx="35" cy="31" r="3" fill="#ff7a7a" fill-opacity="0.35"/><circle cx="65" cy="31" r="3" fill="#ff7a7a" fill-opacity="0.35"/>';
    o += EYE_ART[av.eyes]() + MOUTH_ART[av.mouth]();                           // 8 face
    o += item('face');                                                         // 9 face item
    o += hair.front(hc);                                                       // 10 hair front
    o += item('hat');                                                          // 11 hat
    o += '</g>';
    o += item('hand');                                                         // 12 hand

    var vb, w, hgt;
    if (opts.crop === 'head') { vb = '6 -8 88 62'; w = size; hgt = Math.round(size * 62 / 88); }
    else { vb = '0 -8 100 168'; w = Math.round(size * 100 / 168); hgt = size; }   // size = 높이 기준

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" width="' + w + '" height="' + hgt + '"' +
      ' class="av ' + (opts.still ? 'av-still' : 'av-' + pose) + '" role="img" aria-label="캐릭터">' + o + '</svg>';
  }

  function random() {
    var rng = SP.rng;
    var av = defaults();
    av.skin = rng.randInt(SKIN.length);
    av.hair = rng.randomOf(HAIR_LIST).id;
    av.hairColor = rng.randInt(HAIR_COLOR.length);
    av.eyes = rng.randomOf(EYES).id;
    av.mouth = rng.randomOf(MOUTHS).id;
    av.top = rng.randInt(CLOTH.length);
    do { av.bottom = rng.randInt(CLOTH.length); } while (av.bottom === av.top);   // 위아래가 같은 색이면 어색
    return av;
  }

  SP.avatar = {
    svg: svg,
    random: random,
    defaults: defaults,
    normalize: normalize,
    SKIN: SKIN, HAIR_COLOR: HAIR_COLOR, CLOTH: CLOTH,
    EYES: EYES, MOUTHS: MOUTHS, HAIRS: HAIR_LIST, SLOTS: SLOTS,
    itemArt: {}
  };
})(window.SP);
