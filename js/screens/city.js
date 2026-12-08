/* 도시 화면 — 도시 이름·국기·한 줄 소개, 장소 버튼 5개(식당·명소·사건·가게·공항), 장소마다 완료 체크.
 * 인천은 공항만 있다.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  SP.screens.city = {
    persist: true,
    nav: 'map',
    parent: function () { return { name: 'map', params: {} }; },

    render: function (params) {
      var p = SP.state.get();
      var city = SP.content.getCity(params.cityId || (p && p.currentCity));
      if (!p || !city) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '도시를 찾는 중…');
      }
      var cityId = city.id;
      var cs = SP.progress.cityState(cityId);
      var stamped = !!p.stamps[cityId];

      var kids = [
        SP.ui.statusBar({ back: true }),
        h('div', { class: 'stack center city-head' }, [
          h('div', { class: 'city-flag' }, city.flag),
          h('h2', null, city.name + ' (' + city.country + ')'),
          h('p', null, city.intro),
          !city.tutorial && !city.ending
            ? h('div', { class: 'stamp-line ' + (stamped ? 'on' : '') }, stamped ? '🛂 여권 도장을 받았어요!' : [
              '🛂 도장 조건: 사건 해결 ', SP.ui.cbox(cs.eventDone ? 'on' : '')
            ])
            : null
        ])
      ];

      function place(id, icon, label, done, go) {
        var b = h('button', { type: 'button', class: 'place-btn' + (done ? ' done' : ''), 'data-place': id, onclick: go }, [
          h('span', { class: 'place-icon' }, icon),
          h('span', { class: 'place-label' }, label),
          done ? h('span', { class: 'place-check' }, '✅') : null
        ]);
        return b;
      }
      function to(name) { return function () { SP.router.go(name, { cityId: cityId }); }; }

      if (p.bankEvent) {      // 저금통 만기: 돼지저금통이 "뻥!" 하고 열린다 (한 번만 보여 줌)
        var be = p.bankEvent;
        kids.splice(2, 0, h('div', { class: 'card stack center', 'data-bank-event': '' }, [
          h('div', { class: 'pig' }, '🐷'),
          h('div', { class: 'result ok' }, '약속 저금통이 열렸어요!'),
          h('div', null, '맡긴 🪙 ' + be.principal + ' + 이자 🪙 ' + be.interest + ' = 🪙 ' + (be.principal + be.interest))
        ]));
        SP.economy.clearBankEvent();
        SP.audio.play('coin');
      }

      if (city.restaurant && !p.hungerIntro) {      // 처음 도시에 들어오면 🍙 게이지가 무슨 뜻인지 한 번만 알려 준다 (화면 위에 뜨는 안내라서 자리를 안 차지함)
        SP.state.update(function (d) { d.hungerIntro = true; }, { immediate: true });
        setTimeout(function () {
          var close = SP.ui.sheet([
            h('div', { 'data-hunger-intro': '', class: 'stack' }, [
              h('h2', null, '🍙 꼬르륵 게이지'),
              h('p', null, '문제를 풀면 배가 고파지고, 비행기를 타도 배가 고파져요. 게이지가 줄어서 빨갛게 되면 식당이 열려요!'),
              h('p', null, '게이지가 0이 되면 코인을 절반만 벌어요. 식당에서 맞춤법 문제를 풀고 든든하게 먹어요.')
            ]),
            SP.ui.button('알겠어요!', function () { close(); }, { block: true, big: true })
          ]);
        }, 0);
      }
      if (city.restaurant && SP.economy.isHungerZero()) {      // 게이지 0: 도시 화면에서도 한 줄 안내
        kids.splice(2, 0, h('div', { class: 'note hunger-half', 'data-hunger-half-city': '' }, '🍙 배가 고파서 코인 절반! 식당에서 든든하게 먹으면 돌아와요.'));
      }
      if (city.restaurant) {
        var landDone = cs.landmarkDone.length >= city.landmark.questions.length;
        var hungry = SP.economy.isHungry();
        var shopDone = city.shop.length > 0 && city.shop.every(function (id) { return p.items.indexOf(id) >= 0; });
        var rest = place('restaurant', '🍽️', hungry ? '식당 (꼬르륵!)' : '식당 (배고플 때)', false, hungry ? to('restaurant') : function () { SP.ui.toast('아직 배불러요! 문제를 풀다 보면 배가 고파져요'); });
        if (hungry) rest.classList.add('hungry');
        else {      // 닫힌 식당: 누르면 안내 토스트 (disabled로 두면 눌러도 아무 일 없어서 헷갈린다)
          rest.classList.add('closed');
        }
        rest.setAttribute('data-open', hungry ? '1' : '0');
        kids.push(h('div', { class: 'place-grid' }, [
          rest,
          place('landmark', '📸', '명소', landDone, to('landmark')),
          place('event', '🕵️', '사건', cs.eventDone, to('event')),
          city.job ? place('job', city.job.emoji, '현지 아르바이트', cs.jobDone, to('job')) : null,
          place('shop', '🛍️', '가게', shopDone, to('shop')),
          place('bank', '🏦', p.bank ? '저금통 (맡김)' : '약속 저금통', false, to('bank'))
        ]));
        if (!hungry) kids.push(h('div', { class: 'small center' }, '🍙 식당은 배가 고플 때(꼬르륵!)만 열어요.'));
      }
      if (cs.isReplay) {
        var back = SP.content.getCity(cs.returnTo || p.currentCity);
        kids.push(h('div', { class: 'note' }, '🔁 다시 도전 중이에요. 코인은 절반만 받고, 별은 최고 기록이 남아요.'));
        kids.push(SP.ui.button('↩ 돌아가기 (' + back.flag + ' ' + back.name + ')', function () {
          SP.progress.endReplay(cityId);
          SP.router.reset('map');
        }, { block: true, big: true }));
      } else {
        kids.push(h('div', { class: 'place-grid one' }, [
          place('airport', '✈️', city.tutorial ? '공항 (출국 심사대)' : '공항', false, to('airport'))
        ]));
      }
      if (p.pending && p.pending.cityId === cityId) {
        kids.splice(2, 0, SP.ui.button('📝 풀던 문제 이어서 풀기', function () {
          SP.router.go('quiz', { kind: p.pending.kind, cityId: p.pending.cityId, qid: p.pending.qid, menuIndex: p.pending.menuIndex, step: p.pending.step });
        }, { block: true, big: true }));
      }
      kids.push(SP.ui.button('🗺️ 지도로', function () { SP.router.reset('map'); }, { block: true, light: true }));
      var dev = SP.ui.devPanel();
      if (dev) kids.push(dev);
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
