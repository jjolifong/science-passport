/* 여권 — 신원 페이지 + 도장 페이지 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;
  var page = 'id';

  function totalStars(p) {
    var n = 0;
    SP.content.allCities().forEach(function (c) { if (c.landmark) n += SP.progress.starCount(c.id); });
    return n;
  }

  SP.screens.passport = {
    persist: true,
    nav: 'passport',
    parent: function () { return { name: 'map', params: {} }; },

    render: function () {
      var p = SP.state.get();
      if (!p) { setTimeout(function () { SP.router.reset('profiles'); }, 0); return h('div', null, '…'); }
      var eco = SP.content.economy();
      var allCities = SP.content.allCities().filter(function (c) { return !c.ending && !c.tutorial; });
      var kids = [
        SP.ui.statusBar(),
        h('div', { class: 'tabs' }, [
          h('button', { type: 'button', class: 'tab' + (page === 'id' ? ' sel' : ''), onclick: function () { page = 'id'; SP.router.refresh(); } }, '🪪 신원'),
          h('button', { type: 'button', class: 'tab' + (page === 'stamps' ? ' sel' : ''), onclick: function () { page = 'stamps'; SP.router.refresh(); } }, '🛂 도장')
        ])
      ];
      if (page === 'id') {
        kids.push(h('div', { class: 'passport' }, [
          h('div', { class: 'passport-title' }, '🛂 과학 여권'),
          h('div', { class: 'passport-body' }, [
            h('div', { class: 'passport-photo' }, [SP.ui.art(SP.avatar.svg(p.avatar, { size: 110, crop: 'head', still: true }))]),
            h('div', { class: 'passport-info' }, [
              h('div', { class: 'small' }, '이름'), h('div', { class: 'passport-name' }, p.name),
              h('div', { class: 'small' }, '발급일'), h('div', { class: 'passport-date' }, p.createdAt)
            ])
          ])
        ]));
        kids.push(h('div', { class: 'card stack' }, [
          h('div', null, '⭐ 별 ' + totalStars(p) + '/' + allCities.length * 3),
          h('div', null, '🔥 최장 콤보 ' + p.stats.bestCombo),
          h('div', null, '🪙 코인 ' + p.coins),
          h('div', null, '✏️ 맞춤법 정답 ' + p.spellingCorrect + '개')
        ]));
        kids.push(h('div', { class: 'card stack', 'data-badges': '' }, [
          h('strong', null, '🏅 배지'),
          h('div', null, eco.spellingBadges.map(function (t) {
            var got = p.badges.spelling.indexOf(t) >= 0;
            return h('span', { class: 'badge-pill', 'data-badge': 'spelling-' + t, style: got ? null : 'opacity:.4' }, (got ? '✏️ 맞춤법 ' : '? 맞춤법 ') + t);
          })),
          h('div', null, p.badges.sets.length ? p.badges.sets.map(function (cid) {
            return h('span', { class: 'badge-pill', 'data-badge': 'set-' + cid }, '🛍️ ' + SP.content.getCity(cid).name + ' 세트');
          }) : h('span', { class: 'small' }, '가게 아이템을 한 도시에서 4개 모두 모으면 세트 배지!'))
        ]));
      } else {
        SP.content.CHAPTERS.forEach(function (ch) {
          kids.push(h('h3', { class: 'dex-chapter' }, ch.tab));
          var grid = h('div', { class: 'stamp-grid' });
          SP.content.citiesOf(ch.n).filter(function (c) { return !c.ending; }).forEach(function (c) {
            var got = !!p.stamps[c.id];
            var label = c.tutorial ? '출국' : c.name;
            grid.appendChild(h('div', { class: 'stamp-cell' + (got ? ' got' : ''), 'data-stamp': c.id }, [
              got ? h('div', { class: 'stamp-mark' }, label) : h('div', { class: 'stamp-empty' }, '?'),
              h('div', { class: 'small' }, c.flag + ' ' + c.name),
              c.tutorial ? null : h('div', { class: 'stars' }, '⭐'.repeat(SP.progress.starCount(c.id)) + '☆'.repeat(3 - SP.progress.starCount(c.id)))
            ]));
          });
          kids.push(grid);
        });
        if (!Object.keys(p.stamps).length) kids.push(h('div', { class: 'note' }, '사건을 풀면 도장을 받아요!'));
      }
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
