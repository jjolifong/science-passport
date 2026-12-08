/* 긴급 아르바이트 (v1.2) — 할인 도전을 하고도 코인이 표값보다 적을 때. 코인이 표값보다 적을 때. 오답노트(없으면 지금까지 나온 문제)를 하나씩 풀고, 맞히면 +15. 틀려도 깎이지 않는다. */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  // 풀: 오답노트가 2개 이상이면 그것만, 아니면 지금까지 나온 문제까지 합침, 그것도 없으면 튜토리얼 문제
  function pool(p, cityId) {
    var list = p.wrongNotes.slice();
    if (list.length < 2) {
      p.seen.forEach(function (id) { if (list.indexOf(id) < 0) list.push(id); });
    }
    if (list.length < 5) {      // 풀이 너무 작으면 같은 문제가 되풀이된다 → 다녀온 도시의 문제로 넓힌다
      p.unlocked.forEach(function (cid) { SP.content.cityQuestionIds(cid).forEach(function (id) { if (list.indexOf(id) < 0) list.push(id); }); });
      SP.content.cityQuestionIds(cityId).forEach(function (id) { if (list.indexOf(id) < 0) list.push(id); });
    }
    if (!list.length) {
      var c = SP.content.getCity(cityId);
      list = c && c.landmark ? c.landmark.questions.slice() : [SP.content.getCity('incheon').tutorialQuestion];
    }
    return list;
  }

  SP.screens.partTime = {
    persist: true,
    parent: function (params) { return { name: 'airport', params: { cityId: params.cityId } }; },

    render: function (params) {
      var p = SP.state.get();
      var city = SP.content.getCity(params.cityId);
      if (!p || !city) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '아르바이트 자리를 찾는 중…');
      }
      var price = SP.economy.ticketPrice(city.id);
      var enough = p.coins >= price;
      var reward = SP.content.economy().partTimeReward;
      var kids = [
        SP.ui.statusBar({ back: true }),
        h('div', { class: 'place-head' }, [h('span', { class: 'speaker-icon' }, '💼'), h('h2', null, '긴급 아르바이트')]),
        h('div', { class: 'card stack' }, [
          h('p', null, '틀렸던 문제를 다시 풀어서 코인을 벌어요. 맞히면 🪙 +' + reward + ', 틀려도 깎이지 않아요!'),
          h('div', { class: 'ticket-price' }, '🪙 ' + p.coins + ' / 표값 🪙 ' + price),
          h('div', { class: 'meter' }, [h('div', { class: 'meter-fill', style: 'width:' + Math.min(100, Math.round(p.coins / Math.max(1, price) * 100)) + '%' })])
        ])
      ];
      if (enough) {
        kids.push(h('div', { class: 'note' }, '🎉 코인이 충분해요! 이제 비행기표를 살 수 있어요.'));
        kids.push(SP.ui.button('✈️ 공항으로 가서 표 사기', function () { SP.router.back(); }, { block: true, big: true }));
      } else {
        kids.push(SP.ui.button('💼 문제 풀고 코인 벌기', function () {
          var cur = SP.state.get();
          var qid = SP.quiz.pickFromPool(pool(cur, city.id), cur.recent);
          SP.router.go('quiz', { kind: 'parttime', cityId: city.id, qid: qid });
        }, { block: true, big: true }));
        kids.push(SP.ui.button('← 공항으로', function () { SP.router.back(); }, { block: true, light: true }));
      }
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
