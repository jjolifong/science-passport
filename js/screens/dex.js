/* 도감 — 카드 그리드. 잠긴 카드는 실루엣 + "?", 열린 카드는 한 줄 사실 + 영상 링크. */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  SP.screens.dex = {
    persist: true,
    nav: 'dex',
    parent: function () { return { name: 'map', params: {} }; },

    render: function () {
      var p = SP.state.get();
      if (!p) { setTimeout(function () { SP.router.reset('profiles'); }, 0); return h('div', null, '…'); }
      var kids = [SP.ui.statusBar(), h('h2', null, '📖 도감 ' + p.cards.length + '/' + SP.content.allCards().length)];
      if (!p.cards.length) kids.push(h('div', { class: 'note' }, '퀴즈를 처음 맞히면 카드가 열려요!'));
      SP.content.CHAPTERS.forEach(function (ch) {
        kids.push(h('h3', { class: 'dex-chapter', 'data-chapter': ch.n }, ch.tab));
        SP.content.citiesOf(ch.n).forEach(function (c) { cityBlock(c); });
      });
      function cityBlock(c) {
        if (!c.cards) return;
        kids.push(h('div', { class: 'dex-city' }, c.flag + ' ' + c.name));
        var grid = h('div', { class: 'dex-grid' });
        c.cards.forEach(function (id) {
          var card = SP.content.getCard(id);
          var open = p.cards.indexOf(id) >= 0;
          if (!open) {
            grid.appendChild(h('div', { class: 'dex-card locked', 'data-card': id }, [
              h('div', { class: 'dex-emoji' }, card.emoji), h('strong', null, '?'), h('div', { class: 'small' }, '아직 못 찾았어요')]));
            return;
          }
          var v = SP.content.getVideo(card.videoId);
          grid.appendChild(h('div', { class: 'dex-card open', 'data-card': id }, [
            h('div', { class: 'dex-emoji' }, card.emoji), h('strong', null, card.name), h('div', { class: 'dex-fact' }, card.fact),
            v ? h('a', { class: 'video-link', href: v.url, target: '_blank', rel: 'noopener' }, '▶ 영상 다시 보기') : null]));
        });
        kids.push(grid);
      }
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
