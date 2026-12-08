/* 여행 앨범(엔딩) — 도시별 사진·별, 총 별, 최장 콤보, 정답률, 다음 여행지. 여기서도 다시 도전은 지도에서. */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  var albumChapter = null;

  // 장 하나의 사진·별 타일과 기록 (여행 앨범 / 1장 완료 화면이 같이 쓴다)
  function chapterParts(p, ch) {
    var cities = SP.content.citiesOf(ch).filter(function (c) { return c.landmark; });
    var stars = 0, starMax = 0;
    cities.forEach(function (c) { if (p.unlocked.indexOf(c.id) >= 0) { stars += SP.progress.starCount(c.id); starMax += 3; } });
    var tiles = cities.map(function (c) {
      var n = SP.progress.starCount(c.id);
      var photo = p.photos.indexOf(c.id) >= 0;
      return h('div', { class: 'photo-tile' + (photo ? '' : ' empty'), 'data-photo': c.id }, [
        h('div', { class: 'photo-frame' }, photo ? c.landmark.emoji : '📷'),
        h('strong', null, c.flag + ' ' + c.name),
        h('div', { class: 'small' }, photo ? c.landmark.name : '사진을 못 찍었어요'),
        h('div', { class: 'stars' }, '⭐'.repeat(n) + '☆'.repeat(3 - n))
      ]);
    });
    return { tiles: tiles, stars: stars, starMax: starMax };
  }
  // 다녀온 장 (잠금 해제된 도시가 있는 장)
  function visitedChapters(p) {
    return SP.content.CHAPTERS.filter(function (c) {
      return SP.content.citiesOf(c.n).some(function (x) { return x.landmark && p.unlocked.indexOf(x.id) >= 0; });
    });
  }
  function statsCard(p, parts, label) {
    var rate = p.stats.answered ? Math.round(p.stats.correct / p.stats.answered * 100) : 0;
    return h('div', { class: 'card stack album-stats', 'data-record': '' }, [
      h('div', null, '⭐ ' + (label || '총 별') + ' ' + parts.stars + '/' + parts.starMax),
      h('div', null, '🔥 최장 콤보 ' + p.stats.bestCombo),
      h('div', null, '🎯 정답률 ' + rate + '% (' + p.stats.correct + '/' + p.stats.answered + ')'),
      h('div', null, '🪙 남은 코인 ' + p.coins)
    ]);
  }

  SP.albumParts = { chapterParts: chapterParts, statsCard: statsCard, visitedChapters: visitedChapters };

  SP.screens.album = {
    persist: true,
    nav: 'map',
    parent: function () { return { name: 'map', params: {} }; },

    render: function () {
      var p = SP.state.get();
      if (!p) { setTimeout(function () { SP.router.reset('profiles'); }, 0); return h('div', null, '…'); }
      var vis = visitedChapters(p);
      var ch = albumChapter || p.chapter || 1;
      if (!vis.some(function (c) { return c.n === ch; })) ch = vis.length ? vis[vis.length - 1].n : 1;
      var parts = chapterParts(p, ch);
      var allStars = 0, allMax = 0;
      vis.forEach(function (c) { var q = chapterParts(p, c.n); allStars += q.stars; allMax += q.starMax; });
      var tabs = h('div', { class: 'tabs-ch' }, vis.map(function (c) {
        return h('button', { type: 'button', class: 'tab' + (c.n === ch ? ' sel' : ''), 'data-chapter': c.n, onclick: function () { albumChapter = c.n; SP.router.refresh(); } }, c.tab);
      }));
      var be = p.bankEvent && p.bankEvent.home ? p.bankEvent : null;
      if (be) SP.economy.clearBankEvent();
      return h('div', { class: 'stack' }, [
        SP.ui.statusBar(),
        h('div', { class: 'stack center' }, [
          h('div', { class: 'logo' }, '🏠'),
          h('h2', null, p.finished ? (p.chapter === 2 ? '🎉 모든 여행을 마치고 집에 돌아왔어요!' : '1장 남미 여행 끝! 집에 돌아왔어요') : '여행 앨범'),
          SP.ui.art(SP.avatar.svg(p.avatar, { size: 150, pose: 'cheer' }))
        ]),
        be ? h('div', { class: 'card stack center', 'data-bank-home': '' }, [
          h('div', { class: 'pig' }, '🐷'),
          h('div', { class: 'result ok' }, '집에 와서 저금통 정산!'),
          h('div', null, '맡긴 🪙 ' + be.principal + ' + 이자 🪙 ' + be.interest + ' = 🪙 ' + (be.principal + be.interest))
        ]) : null,
        tabs,
        h('div', { class: 'photo-grid' }, parts.tiles),
        statsCard(p, { stars: allStars, starMax: allMax }),
        SP.economy.canStartChapter2() ? (function () {
          var b = SP.ui.button('🌎 2장: 북중미 여행 시작 ✈️', function () {
            var res = SP.economy.chapter2Start();
            if (res) { albumChapter = null; SP.screens.map.resetView(); SP.router.reset('map', { fly: { from: res.from, to: res.to } }); }
          }, { block: true, big: true });
          b.id = 'start-ch2-album';
          return b;
        })() : (p.finished ? h('div', { class: 'note' }, '모든 여행을 마쳤어요! 지도에서 다시 도전할 수 있어요.') : null),
        SP.ui.button('🗺️ 지도에서 다시 도전하기', function () { SP.router.reset('map'); }, { block: true, big: !SP.economy.canStartChapter2(), light: SP.economy.canStartChapter2() })
      ]);
    }
  };
})(window.SP);
