/* 식당 (v1.2) — 배고플 때만 들어갈 수 있다. 메뉴 4개(난이도·값·배부름이 다름)를 고르면 맞춤법 한 문제.
 * 맞히면 공짜, 틀리면 메뉴값(가진 만큼). 맞든 틀리든 먹으면 배가 불러진다.
 * 메뉴 이름은 도시 콘텐츠, 값·난이도·배부름은 economy.restaurant 에서 읽는다.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  var LEVEL_TEXT = { easy: '쉬움', medium: '보통', hard: '어려움' };

  SP.screens.restaurant = {
    persist: true,
    nav: 'map',
    parent: function (params) { return { name: 'city', params: { cityId: params.cityId } }; },

    render: function (params) {
      var p = SP.state.get();
      var city = SP.content.getCity(params.cityId);
      if (!p || !city || !city.restaurant) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '식당을 찾는 중…');
      }
      var r = city.restaurant, eco = SP.content.economy();
      var busy = false;
      var pend = SP.quiz.pendingFor('restaurant', city.id);

      var kids = [
        SP.ui.statusBar({ back: true }),
        h('div', { class: 'place-head' }, [
          h('span', { class: 'speaker-icon' }, '🍽️'),
          h('div', null, [h('h2', null, r.name), h('div', { class: 'small' }, r.host.emoji + ' ' + r.host.name)])
        ])
      ];

      if (pend) {
        var pm = r.menu[pend.menuIndex];
        kids.push(h('div', { class: 'note' }, '풀던 문제가 있어요! 이어서 풀어요.'));
        kids.push(SP.ui.button('📝 ' + pm.emoji + ' ' + pm.name + ' 문제 이어서 풀기', function () {
          SP.router.go('quiz', { kind: 'restaurant', cityId: city.id, qid: pend.qid, menuIndex: pend.menuIndex, tier: pend.tier });
        }, { block: true, big: true }));
        return h('div', { class: 'stack' }, kids);
      }

      if (!SP.economy.isHungry()) {
        kids.push(h('div', { class: 'note', 'data-closed': '' }, '🍙 아직 배가 안 고파요! 문제를 풀다 보면 꼬르륵 소리가 날 거예요. 그때 다시 오세요.'));
        kids.push(SP.ui.button('← 도시로', function () { SP.router.back(); }, { block: true, light: true }));
        return h('div', { class: 'stack' }, kids);
      }

      kids.push(h('p', null, '꼬르륵! 먹고 싶은 메뉴를 골라요. 맞춤법 문제를 맞히면 공짜, 틀리면 메뉴값을 내요. 어려운 메뉴일수록 더 든든해요!'));
      r.menu.forEach(function (m, i) {
        var t = eco.restaurant[m.tier];
        var b = h('button', {
          type: 'button', class: 'menu-item', 'data-menu': i, 'data-tier': m.tier,
          onclick: function () {
            if (busy) return;
            busy = true;
            var cur = SP.state.get();
            var qid = SP.quiz.pickSpelling(city.id, t.level, cur.spellingRecent);
            SP.router.go('quiz', { kind: 'restaurant', cityId: city.id, qid: qid, menuIndex: i, tier: m.tier });
          }
        }, [
          h('span', { class: 'menu-emoji' }, m.emoji),
          h('span', { class: 'menu-text' }, [
            h('strong', null, m.name),
            h('small', null, LEVEL_TEXT[t.level] + ' · ' + (t.price > 0 ? '틀리면 🪙 ' + t.price : '틀려도 공짜') + ' · 🍙 배부름 +' + t.fill)
          ])
        ]);
        kids.push(b);
      });
      if (p.coins < 40) kids.push(h('div', { class: 'note' }, '코인이 모자라면 가진 만큼만 내요. 코인은 0 밑으로 내려가지 않아요.'));
      kids.push(h('div', { class: 'small' }, '🏅 맞춤법 정답 ' + p.spellingCorrect + '개 (5·15·30개마다 배지!)'));
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
