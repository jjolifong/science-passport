/* 명소 — 소개 + 미션 문제 3개. 문제마다 맞히면 +20, 틀려도 차감 없음. 방문당 1회. */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  SP.screens.landmark = {
    persist: true,
    nav: 'map',
    parent: function (params) { return { name: 'city', params: { cityId: params.cityId } }; },

    render: function (params) {
      var p = SP.state.get();
      var city = SP.content.getCity(params.cityId);
      if (!p || !city || !city.landmark) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '명소를 찾는 중…');
      }
      var L = city.landmark, cs = SP.progress.cityState(city.id);
      var total = L.questions.length;
      var next = SP.progress.landmarkNext(city.id);
      var photo = p.photos.indexOf(city.id) >= 0;

      var dots = L.questions.map(function (qid) {
        var done = cs.landmarkDone.indexOf(qid) >= 0;
        return h('span', { class: 'dot' }, SP.ui.cbox(done ? 'on' : ''));
      });

      var kids = [
        SP.ui.statusBar({ back: true }),
        h('div', { class: 'place-head' }, [h('span', { class: 'speaker-icon' }, L.emoji), h('h2', null, L.name)]),
        h('p', null, L.description),
        h('div', { class: 'dots' }, dots)
      ];

      if (next) {
        kids.push(SP.ui.button('📸 미션 ' + (cs.landmarkDone.length + 1) + '/' + total + ' 풀기', function () {
          SP.router.go('quiz', { kind: 'landmark', cityId: city.id, qid: next });
        }, { block: true, big: true }));
        kids.push(h('div', { class: 'small' }, '맞히면 🪙 +' + SP.content.economy().landmarkReward + ' · 틀려도 코인은 안 줄어요'));
        kids.push(SP.ui.hungerNote(SP.content.economy().landmarkReward));
      } else if (photo) {
        kids.push(h('div', { class: 'photo-flash' }, '📸 미션을 모두 맞혀서 사진을 찍었어요! 여행 앨범에 저장됐어요.'));
        kids.push(h('div', { class: 'small' }, '명소 보상은 방문할 때 한 번만 받아요.'));
      } else {
        kids.push(h('div', { class: 'note' }, '미션을 마쳤어요. 틀린 문제가 있어서 사진은 못 찍었어요. 다시 도전하면 ⭐를 채울 수 있어요!'));
      }
      kids.push(SP.ui.button('← 도시로', function () { SP.router.back(); }, { block: true, light: true }));
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
