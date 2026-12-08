/* 현지 아르바이트 (v1.2) — 도시 방문마다 1번, 5문제. 맞힐 때마다 코인, 5개 모두 맞히면 보너스 + 별.
 * 문제 목록은 시작할 때 정해서 저장하므로(jobQueue) 나갔다 와도·새로고침해도 이어서 같은 문제를 푼다.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  SP.screens.job = {
    persist: true,
    nav: 'map',
    parent: function (params) { return { name: 'city', params: { cityId: params.cityId } }; },

    render: function (params) {
      var p = SP.state.get();
      var city = SP.content.getCity(params.cityId);
      if (!p || !city || !city.job) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '일자리를 찾는 중…');
      }
      var eco = SP.content.economy(), J = city.job;
      var cs = SP.progress.cityState(city.id);
      var kids = [
        SP.ui.statusBar({ back: true }),
        h('div', { class: 'place-head' }, [
          h('span', { class: 'speaker-icon' }, J.emoji),
          h('div', null, [h('h2', null, J.name), h('div', { class: 'small' }, J.host.emoji + ' ' + J.host.name)])
        ])
      ];

      function goQuestion() {
        var cur = SP.progress.cityState(city.id);
        var qid = cur.jobQueue[cur.jobIndex];
        SP.router.go('quiz', { kind: 'job', cityId: city.id, qid: qid });
      }

      var pend = p.pending && p.pending.kind === 'job' && p.pending.cityId === city.id ? p.pending : null;

      if (cs.jobDone) {
        var perfect = cs.jobCorrect >= cs.jobQueue.length;
        kids.push(h('div', { class: 'card stack', 'data-job-done': '' }, [
          h('div', { class: 'result ok' }, '⛏️ 오늘 근무는 끝!'),
          h('p', null, cs.jobQueue.length + '문제 중 ' + cs.jobCorrect + '개를 맞혔어요.' + (perfect ? ' 만점이에요! ⭐' : '')),
          h('p', { class: 'small' }, '이번 방문에서는 한 번만 할 수 있어요. 다음 도시에서 또 해요!')
        ]));
      } else if (cs.jobQueue.length) {
        kids.push(h('div', { class: 'card stack' }, [
          h('p', null, J.description),
          h('div', { class: 'small' }, '근무 중: ' + cs.jobIndex + '/' + cs.jobQueue.length + ' 문제 끝났어요. 맞힌 개수 ' + cs.jobCorrect)
        ]));
        kids.push(SP.ui.hungerNote(eco.jobReward));
        kids.push(SP.ui.button(pend ? '📝 풀던 문제 이어서 풀기' : '⛏️ 이어서 근무하기', goQuestion, { block: true, big: true }));
      } else {
        kids.push(h('div', { class: 'card stack' }, [
          h('p', null, J.description),
          h('p', null, eco.jobQuestions + '문제를 풀어요. 맞힐 때마다 🪙 +' + eco.jobReward + ', 모두 맞히면 보너스 🪙 +' + eco.jobPerfectBonus + ' 그리고 ⭐!'),
          h('p', { class: 'small' }, '틀려도 코인이 깎이지 않아요. 이번 방문에서는 한 번만 할 수 있어요. 문제를 풀면 배가 고파져요 🍙')
        ]));
        kids.push(SP.ui.hungerNote(eco.jobReward));
        kids.push(SP.ui.button('⛏️ 일 시작하기', function () {
          SP.quiz.startJob(city.id);
          goQuestion();
        }, { block: true, big: true }));
      }
      kids.push(SP.ui.button('← 도시로', function () { SP.router.back(); }, { block: true, light: true }));
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
