/* 착용 아이템 그림 (블록 장난감 스타일, 직접 그린 SVG)
 * SP.avatar.itemArt[아이템id] = function (skinColor, topColor) → SVG 조각 문자열
 * 좌표는 avatar.js와 같은 viewBox(0 -8 100 168). 그리는 층은 avatar.js 순서를 따른다.
 */
(function (SP) {
  'use strict';

  var OL = '#2b2b2b';
  function rect(x, y, w, h, fill, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 2 : rx) +
      '" fill="' + fill + '" stroke="' + OL + '" stroke-width="2" stroke-linejoin="round"/>';
  }
  function flat(x, y, w, h, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"/>'; }
  function circle(cx, cy, r, fill, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (sw ? ' stroke="' + OL + '" stroke-width="' + sw + '"' : '') + '/>';
  }

  function poly(points, fill, sw) {
    return '<polygon points="' + points + '" fill="' + fill + '" stroke="' + OL + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>';
  }
  function path(d, fill, sw) {
    return '<path d="' + d + '" fill="' + fill + '"' + (sw === 0 ? '' : ' stroke="' + OL + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round" stroke-linecap="round"') + '/>';
  }
  function line(d, color, sw) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function star(cx, cy, r, fill) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      pts.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1));
    }
    return poly(pts.join(' '), fill, 1.8);
  }
  function cord() {      // 목걸이 줄 (바깥 테두리 + 안쪽 줄)
    return line('M35 50 Q50 64 65 50', OL, 4.5) + line('M35 50 Q50 64 65 50', '#e8e0cc', 2);
  }

  var ART = {
    drone: function () {
      return '<path d="M89 76 L79 87" stroke="' + OL + '" stroke-width="1.6" fill="none"/>' +
        rect(77, 65, 11, 4, '#cbd5e0', 1) + rect(90, 65, 9, 4, '#cbd5e0', 1) +
        rect(82, 68, 14, 8, '#4a5568', 2) + flat(85, 76, 2, 4, OL) + flat(91, 76, 2, 4, OL) + circle(89, 72, 1.6, '#e5484d');
    },
    palette: function () {
      return '<ellipse cx="88" cy="95" rx="11" ry="8" fill="#f4d9a8" stroke="' + OL + '" stroke-width="2"/>' +
        circle(83, 93, 2.4, '#e5484d') + circle(89, 90, 2.4, '#f7d13b') + circle(94, 95, 2.4, '#2f80ed') + circle(86, 99, 2.4, '#6cc24a');
    },
    explorer_hat: function () {
      return rect(31, -7, 38, 11, '#d9b57a', 3) + flat(32, -1, 36, 3.5, '#7a5230') + rect(22, 2, 56, 7, '#c8a165', 3);
    },
    alpaca_hat: function () {
      return rect(26, 8, 9, 18, '#e9d3b5', 3) + rect(65, 8, 9, 18, '#e9d3b5', 3) +
        rect(28, 0, 44, 14, '#e9d3b5', 4) + flat(30, 6, 40, 3, '#c0462e') + circle(50, -2, 5, '#c0462e', 2);
    },
    poncho: function () {
      return rect(19, 54, 62, 32, '#c8503c', 4) + flat(21, 62, 58, 4, '#f7d13b') + flat(21, 70, 58, 3, '#2f80ed') +
        flat(21, 77, 58, 3, '#f7d13b') + rect(38, 51, 24, 7, '#a33c2b', 2);
    },
    sunglasses: function () {
      return rect(31, 17, 16, 13, '#1b1b1b', 3) + rect(53, 17, 16, 13, '#1b1b1b', 3) + flat(46, 21, 8, 3, '#1b1b1b') +
        flat(34, 20, 5, 2, '#9aa5b8') + flat(56, 20, 5, 2, '#9aa5b8');
    },
    salt_necklace: function () {
      return '<path d="M35 50 Q50 64 65 50" fill="none" stroke="' + OL + '" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M35 50 Q50 64 65 50" fill="none" stroke="#dbe9f7" stroke-width="2" stroke-linecap="round"/>' +
        rect(44, 58, 12, 12, '#e8f6ff', 2) + flat(47, 61, 4, 3, '#ffffff');
    },
    raincoat: function () {
      return rect(25, 50, 50, 54, '#f5c518', 3) + flat(49, 53, 2, 48, '#c79a00') +
        rect(30, 84, 13, 9, '#e3b300', 2) + rect(57, 84, 13, 9, '#e3b300', 2) + rect(37, 47, 26, 7, '#d9a900', 2);
    },
    toad_badge: function () {
      return circle(60, 64, 7, '#4caf50', 2) + circle(57, 59, 2.6, '#fff', 1.4) + circle(63, 59, 2.6, '#fff', 1.4) +
        circle(57, 59, 1, OL) + circle(63, 59, 1, OL) + '<path d="M56 66 Q60 69 64 66" fill="none" stroke="' + OL + '" stroke-width="1.6" stroke-linecap="round"/>';
    },
    snorkel: function () {
      return '<path d="M70 20 L79 20 L79 -3" fill="none" stroke="' + OL + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M70 20 L79 20 L79 -3" fill="none" stroke="#f5a524" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        flat(28, 21, 3, 4, OL) + rect(30, 15, 40, 18, '#9fdcff', 5) + flat(34, 18, 8, 3, '#ffffff');
    },
    /* ---------------- v1.2: 남미 추가 ---------------- */
    monkey_tshirt: function () {
      return rect(28, 50, 44, 48, '#f2c14e', 3) + circle(41, 65, 4.5, '#8b5a2b', 2) + circle(59, 65, 4.5, '#8b5a2b', 2) +
        circle(50, 73, 10, '#8b5a2b', 2) + circle(50, 76, 6, '#f1d3a5') + circle(46, 71, 1.5, OL) + circle(54, 71, 1.5, OL) +
        path('M47 77 Q50 80 53 77', 'none', 1.6);
    },
    hummingbird_necklace: function () {
      return cord() + rect(43, 58, 12, 8, '#2f9e8f', 3) + flat(55, 60, 7, 1.8, '#f5a524') + rect(40, 55, 8, 4, '#6cc24a', 2) + circle(49, 61, 1.2, OL);
    },
    sand_goggles: function () {
      return flat(26, 21, 6, 3, '#8a6a3a') + flat(68, 21, 6, 3, '#8a6a3a') + flat(46, 21, 8, 3, '#8a6a3a') +
        rect(30, 16, 18, 14, '#8a6a3a', 4) + rect(52, 16, 18, 14, '#8a6a3a', 4) +
        rect(33, 19, 12, 8, '#bfe8ff', 2) + rect(55, 19, 12, 8, '#bfe8ff', 2);
    },
    pan_flute: function () {
      return rect(77, 88, 4, 12, '#d9b57a', 1) + rect(81, 84, 4, 16, '#d9b57a', 1) + rect(85, 80, 4, 20, '#d9b57a', 1) +
        rect(89, 76, 4, 24, '#d9b57a', 1) + rect(93, 72, 4, 28, '#d9b57a', 1) + flat(77, 90, 20, 3.5, '#c0462e');
    },
    llama_bag: function () {
      return rect(12, 44, 76, 68, '#f0e6d2', 6) + flat(16, 62, 68, 3, '#c0462e') + flat(16, 74, 68, 3, '#2f80ed') +
        rect(70, 26, 12, 24, '#f0e6d2', 4) + rect(68, 18, 16, 12, '#f0e6d2', 4) + rect(68, 12, 4, 7, '#f0e6d2', 1) + rect(80, 12, 4, 7, '#f0e6d2', 1) +
        circle(78, 23, 1.6, OL);
    },
    salt_cap: function () {
      return rect(20, 3, 60, 6, '#f5efe0', 3) + rect(32, -6, 36, 11, '#fffaf0', 4) + flat(33, 0, 34, 3.5, '#e08a3c');
    },
    flamingo_bag: function () {
      return rect(12, 44, 76, 68, '#f48fb1', 6) + flat(16, 64, 68, 3, '#ec6a97') + flat(16, 76, 68, 3, '#ec6a97') +
        rect(72, 22, 8, 28, '#f48fb1', 3) + rect(70, 16, 12, 9, '#f48fb1', 3) + rect(80, 19, 8, 4, '#f5a524', 1) + circle(75, 20, 1.5, OL);
    },
    cactus_staff: function () {
      return rect(85, 62, 7, 38, '#4f9d4f', 3) + rect(77, 78, 9, 5, '#4f9d4f', 2) + rect(77, 70, 5, 12, '#4f9d4f', 2) +
        rect(91, 84, 8, 5, '#4f9d4f', 2) + rect(95, 76, 5, 12, '#4f9d4f', 2) + flat(88, 66, 1.6, 30, '#3d7f3d');
    },
    jungle_hat: function () {
      return rect(30, -5, 40, 12, '#5b7b3a', 6) + rect(23, 4, 54, 5, '#4a6830', 2) + flat(32, 1, 36, 2.6, '#8a6a3a') + circle(50, -5, 2.4, '#f7d13b', 1.4);
    },
    binoculars: function () {
      return line('M36 50 Q50 70 64 50', OL, 4.5) + line('M36 50 Q50 70 64 50', '#7a5230', 2) +
        rect(38, 62, 11, 15, '#4a5568', 3) + rect(51, 62, 11, 15, '#4a5568', 3) + flat(47, 66, 6, 4, '#4a5568') +
        circle(43.5, 77, 3.4, '#9fdcff', 1.4) + circle(56.5, 77, 3.4, '#9fdcff', 1.4);
    },
    canoe_paddle: function () {
      return rect(87, 58, 4, 42, '#a8713a', 1) + rect(83, 92, 12, 15, '#c8a165', 4) + flat(88, 94, 2, 11, '#a8713a') + rect(84, 55, 10, 4, '#a8713a', 2);
    },
    turtle_hat: function () {
      return rect(28, -6, 44, 17, '#6aa84f', 9) + flat(36, -2, 8, 5, '#4f8a3a') + flat(48, -2, 8, 5, '#4f8a3a') + flat(59, -2, 7, 5, '#4f8a3a') +
        flat(42, 5, 8, 4, '#4f8a3a') + flat(54, 5, 6, 4, '#4f8a3a');
    },
    darwin_notebook: function () {
      return rect(78, 78, 19, 24, '#2f6a4a', 2) + flat(78, 83, 19, 3.5, '#f7d13b') + flat(82, 90, 11, 2, '#dfe8d9') + flat(82, 95, 8, 2, '#dfe8d9') + flat(81, 78, 2.5, 24, '#1f4a33');
    },
    shell_necklace: function () {
      return cord() + path('M43 71 Q50 54 57 71 Z', '#f4c7b8') + line('M50 59 L50 70 M46 62 L47 70 M54 62 L53 70', '#c98f80', 1.3);
    },

    /* ---------------- v1.2: 북중미 ---------------- */
    flashlight: function () {
      return poly('78,78 69,64 93,64 90,78', '#fff6a8', 0) .replace('stroke="#2b2b2b" stroke-width="0"', 'fill-opacity="0.55"') +
        rect(80, 84, 8, 17, '#4a5568', 2) + rect(78, 77, 12, 8, '#f7d13b', 2);
    },
    corn_basket: function () {
      return rect(24, 40, 9, 22, '#f7d13b', 4) + rect(45, 36, 9, 24, '#f7d13b', 4) + rect(66, 40, 9, 22, '#f7d13b', 4) +
        rect(20, 54, 16, 8, '#6aa84f', 3) + rect(62, 54, 16, 8, '#6aa84f', 3) +
        rect(14, 58, 72, 48, '#c8a165', 6) + flat(18, 70, 64, 2.5, '#a8814a') + flat(18, 82, 64, 2.5, '#a8814a') + flat(18, 94, 64, 2.5, '#a8814a');
    },
    canteen: function () {
      return line('M36 50 Q50 64 64 50', OL, 4.5) + line('M36 50 Q50 64 64 50', '#7a5230', 2) +
        rect(43, 60, 14, 18, '#3b82c4', 4) + rect(46, 56, 8, 5, '#9aa5b8', 1) + flat(45, 67, 10, 3, '#9fdcff');
    },
    fossil_brush: function () {
      return rect(85, 76, 5, 24, '#a8713a', 2) + rect(82, 66, 11, 12, '#f2c14e', 3) + flat(84, 69, 7, 1.8, '#c79a00');
    },
    space_helmet: function () {
      return '<rect x="24" y="-8" width="52" height="52" rx="18" fill="#cfe9ff" fill-opacity="0.35" stroke="' + OL + '" stroke-width="2.4"/>' +
        rect(22, 38, 56, 8, '#d0d5dd', 3) + rect(30, -5, 14, 5, '#ffffff', 2);
    },
    jaguar_hat: function () {
      return rect(30, -9, 9, 9, '#e8a23a', 2) + rect(61, -9, 9, 9, '#e8a23a', 2) + rect(28, -3, 44, 14, '#e8a23a', 4) +
        circle(36, 3, 2, OL) + circle(46, 7, 2, OL) + circle(56, 2, 2, OL) + circle(65, 7, 2, OL) + circle(41, -1, 1.5, OL);
    },
    meteor_necklace: function () {
      return cord() + rect(44, 58, 13, 12, '#6b4f3a', 5) + circle(55, 60, 3.2, '#f58a2c', 1.4) + flat(46, 63, 5, 2, '#8a6a52');
    },
    pyramid_tshirt: function () {
      return rect(28, 50, 44, 48, '#e9d8a6', 3) + poly('36,90 50,62 64,90', '#c8a165', 2) + flat(40, 82, 20, 2, '#8a6a3a') + flat(44, 74, 12, 2, '#8a6a3a') + flat(47, 68, 6, 2, '#8a6a3a');
    },
    maya_calendar: function () {
      return circle(88, 86, 12, '#c8a165', 2) + circle(88, 86, 7, '#8a6a3a', 1.6) + circle(88, 86, 2.4, '#f7d13b', 1.4) +
        flat(87, 76, 2, 4, OL) + flat(87, 92, 2, 4, OL) + flat(78, 85, 4, 2, OL) + flat(94, 85, 4, 2, OL);
    },
    corn_hat: function () {
      return rect(38, -9, 24, 19, '#f7d13b', 7) + flat(41, -4, 18, 1.8, '#c79a00') + flat(41, 1, 18, 1.8, '#c79a00') + flat(41, 6, 18, 1.8, '#c79a00') +
        rect(30, 6, 14, 6, '#6aa84f', 3) + rect(56, 6, 14, 6, '#6aa84f', 3);
    },
    butterfly_wings: function () {
      return rect(2, 38, 30, 38, '#f58a2c', 12) + rect(68, 38, 30, 38, '#f58a2c', 12) + rect(8, 72, 24, 28, '#f5a23c', 10) + rect(68, 72, 24, 28, '#f5a23c', 10) +
        circle(14, 52, 3, '#2b2b2b') + circle(86, 52, 3, '#2b2b2b') + circle(18, 82, 2.4, '#2b2b2b') + circle(82, 82, 2.4, '#2b2b2b') +
        circle(20, 60, 2, '#fff') + circle(80, 60, 2, '#fff');
    },
    maracas: function () {
      return rect(82, 80, 3, 16, '#a8713a', 1) + circle(83.5, 76, 7, '#e5484d', 2) + flat(79, 74, 10, 2, '#f7d13b') +
        rect(93, 84, 3, 14, '#a8713a', 1) + circle(94.5, 80, 6, '#2f80ed', 2) + flat(90.5, 78, 8, 2, '#f7d13b');
    },
    taco_tshirt: function () {
      return rect(28, 50, 44, 48, '#fff1d6', 3) + path('M35 82 A15 15 0 0 1 65 82 Z', '#f2c14e') + flat(38, 78, 24, 3, '#6aa84f') + flat(41, 74, 18, 3, '#e5484d') + circle(46, 69, 1.6, '#6aa84f') + circle(54, 70, 1.6, '#e5484d');
    },
    cowboy_hat: function () {
      return rect(32, -7, 36, 13, '#a8713a', 4) + flat(33, 0, 34, 3.5, '#3b2412') + rect(14, 4, 72, 6, '#8a5a2b', 3);
    },
    pupfish_badge: function () {
      return path('M54 64 Q60 57 66 64 Q60 71 54 64 Z', '#3b82f6') + poly('66,64 72,59 72,69', '#3b82f6', 1.8) + circle(58, 63, 1.4, OL) + flat(59, 66, 4, 1.4, '#9fdcff');
    },
    desert_scarf: function () {
      return rect(32, 46, 36, 9, '#d9742c', 3) + rect(55, 53, 11, 22, '#d9742c', 2) + flat(55, 60, 11, 3, '#f7d13b') + flat(55, 67, 11, 3, '#f7d13b');
    },
    star_map: function () {
      return rect(77, 74, 21, 26, '#1f2a56', 2) + flat(81, 80, 2, 2, '#fff') + flat(90, 84, 2, 2, '#fff') + flat(84, 94, 2, 2, '#fff') + flat(92, 78, 2, 2, '#fff') + star(87, 89, 5, '#f7d13b');
    },
    dino_hood: function () {
      return poly('34,-1 38,-9 43,-1', '#3f8e50', 1.8) + poly('45,-3 50,-11 55,-3', '#3f8e50', 1.8) + poly('57,-1 62,-9 66,-1', '#3f8e50', 1.8) +
        rect(28, -2, 44, 17, '#58b368', 5) + circle(38, 6, 3.4, '#fff', 1.5) + circle(62, 6, 3.4, '#fff', 1.5) + circle(38, 6, 1.3, OL) + circle(62, 6, 1.3, OL);
    },
    tooth_necklace: function () {
      return cord() + poly('44,57 56,57 54,71 50,67 46,71', '#fffdf2', 2);
    },
    camel_bag: function () {
      return circle(33, 44, 11, '#d2a56a', 2) + circle(60, 44, 11, '#d2a56a', 2) + rect(12, 46, 76, 66, '#d2a56a', 6) +
        rect(72, 30, 16, 14, '#c18f52', 4) + circle(80, 35, 1.6, OL) + flat(16, 70, 68, 3, '#b7824a');
    },
    dig_vest: function () {
      return rect(28, 50, 44, 48, '#c9a227', 3) + flat(49, 52, 2, 44, '#8a6d12') + rect(31, 74, 13, 11, '#a8841b', 2) + rect(56, 74, 13, 11, '#a8841b', 2) + flat(31, 76, 13, 2, '#8a6d12') + flat(56, 76, 13, 2, '#8a6d12');
    },
    astronaut_suit: function () {
      return rect(28, 50, 44, 48, '#f4f6fa', 3) + rect(40, 60, 20, 14, '#9aa5b8', 2) + circle(46, 67, 2.4, '#e5484d') + circle(54, 67, 2.4, '#2f80ed') +
        rect(31, 56, 8, 5, '#2f80ed', 1) + flat(28, 90, 44, 3, '#cfd6e2');
    },
    rocket_bag: function () {
      return poly('50,10 66,38 34,38', '#e5484d', 2) + rect(34, 36, 32, 66, '#dfe4ea', 6) + circle(50, 54, 6, '#9fdcff', 2) +
        poly('34,80 16,108 34,104', '#e5484d', 2) + poly('66,80 84,108 66,104', '#e5484d', 2) + poly('42,102 58,102 50,122', '#f5a524', 2);
    },
    snail_hat: function () {
      return rect(34, 3, 32, 8, '#d9d4a8', 3) + circle(50, -2, 12, '#e0a05a', 2) + circle(50, -2, 7, '#c07a38', 1.6) + circle(50, -2, 2.6, '#e0a05a', 1.4) + flat(35, -5, 2, 7, OL) + flat(63, -5, 2, 7, OL);
    },
    star_glasses: function () {
      return flat(45, 22, 10, 2.4, '#e0a800') + star(39, 24, 10.5, '#f7d13b') + star(61, 24, 10.5, '#f7d13b') + circle(39, 25, 2.6, '#ffffff') + circle(61, 25, 2.6, '#ffffff');
    },
    iguana_bag: function () {
      return rect(12, 44, 76, 68, '#4f9d4f', 6) + flat(16, 60, 68, 3, '#3d7f3d') + flat(16, 72, 68, 3, '#3d7f3d') +
        rect(64, 34, 24, 14, '#6dbb6d', 4) + circle(82, 40, 2.6, '#fff', 1.4) + circle(82, 40, 1, OL) +
        flat(68, 31, 4, 4, '#3d7f3d') + flat(75, 31, 4, 4, '#3d7f3d');
    }
  };

  Object.keys(ART).forEach(function (id) { SP.avatar.itemArt[id] = ART[id]; });
})(window.SP);
