/* 사건 — 이야기 장면 → 문제 → 다음 장면, 3단계. 해결하면 아이템 + 60코인.
 * 진행 단계는 저장돼 있어서(eventStep) 새로고침해도 이어진다. 해결한 뒤에는 이야기 요약만 보여준다.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  SP.screens.event = {
    persist: true,
    nav: 'map',
    parent: function (params) { return { name: 'city', params: { cityId: params.cityId } }; },

    render: function (params) {
      var p = SP.state.get();
      var city = SP.content.getCity(params.cityId);
      if (!p || !city || !city.event) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '사건을 찾는 중…');
      }
      var E = city.event, cs = SP.progress.cityState(city.id);
      var total = E.steps.length;

      var kids = [
        SP.ui.statusBar({ back: true }),
        h('div', { class: 'place-head' }, [
          h('span', { class: 'speaker-icon' }, E.host.emoji),
          h('div', null, [h('h2', null, '🕵️ ' + E.title), h('div', { class: 'small' }, E.host.name)])
        ])
      ];

      var dots = [];
      for (var i = 0; i < total; i++) dots.push(h('span', { class: 'dot' }, SP.ui.cbox(i < cs.eventStep ? 'on' : (i === cs.eventStep && !cs.eventDone ? 'now' : ''))));
      kids.push(h('div', { class: 'dots' }, dots));

      if (cs.eventDone) {
        var reward = SP.content.getItem(E.rewardItem);
        kids.push(h('div', { class: 'card stack' }, [
          h('div', { class: 'result ok' }, '✅ 사건 해결!'),
          h('p', null, E.intro)
        ].concat(E.steps.map(function (s, k) {
          return h('div', { class: 'small' }, '✔ ' + (k + 1) + '단계 · ' + (cs.eventTries[k] > 1 ? '두 번 만에' : '한 번에') + ' 풀었어요');
        })).concat([
          h('p', { class: 'explain' }, E.outro),
          reward ? h('div', { class: 'reward good' }, '🎁 ' + reward.emoji + ' ' + reward.name + ' 획득') : null
        ])));
      } else {
        var step = E.steps[cs.eventStep];
        var retry = cs.eventTries[cs.eventStep] >= 1;
        var card = [];
        if (cs.eventStep === 0) card.push(h('p', { class: 'explain' }, E.intro));
        card.push(h('p', null, step.scene));
        kids.push(h('div', { class: 'card stack' }, card));
        kids.push(SP.ui.hungerNote(SP.content.economy().eventReward));
        kids.push(SP.ui.button(retry ? '🔎 다시 생각해 보기' : '🔎 수수께끼 풀기 (' + (cs.eventStep + 1) + '/' + total + ')', function () {
          SP.router.go('quiz', { kind: 'event', cityId: city.id, qid: step.questionId, step: cs.eventStep });
        }, { block: true, big: true }));
      }
      kids.push(SP.ui.button('← 도시로', function () { SP.router.back(); }, { block: true, light: true }));
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
