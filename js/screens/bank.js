/* 약속 저금통 (v1.2) — 코인을 맡기고 새 도시로 두 번 날아가면 이자와 함께 돌려받는다.
 * 한 번에 한 개. 10코인 단위. 중간에 깨면 원금만. 화면에는 %를 쓰지 않는다.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  var amount = 0;      // 맡기려고 고른 금액 (화면 안에서만)

  function flightsText(n) { var s = ''; for (var i = 0; i < n; i++) s += '✈️'; return s; }

  SP.screens.bank = {
    persist: true,
    nav: 'map',
    parent: function (params) { return { name: 'city', params: { cityId: params.cityId } }; },

    render: function (params) {
      var p = SP.state.get();
      var city = SP.content.getCity(params.cityId);
      if (!p || !city) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '은행을 찾는 중…');
      }
      var b = SP.content.economy().bank;
      var kids = [
        SP.ui.statusBar({ back: true }),
        h('div', { class: 'place-head' }, [h('span', { class: 'speaker-icon' }, '🏦'), h('h2', null, '약속 저금통')]),
        h('div', { class: 'note' }, '코인을 맡기고 새 도시로 ✈️ 비행기를 ' + b.lockFlights + '번 타면 돌려받아요. 100코인마다 ' + b.interestPer100 + '코인을 더 얹어 줘요! 집에 돌아오면 남은 저금통도 이자까지 정산해요.')
      ];

      if (p.bank) {
        var back = p.bank.amount + SP.economy.bankInterest(p.bank.amount);
        kids.push(h('div', { class: 'card stack center', 'data-bank-state': 'saved' }, [
          h('div', { class: 'pig' }, '🐷'),
          h('div', null, '맡긴 코인 🪙 ' + p.bank.amount),
          h('div', { class: 'bank-flights' }, '남은 비행 ' + flightsText(p.bank.flightsLeft)),
          h('div', { class: 'ticket-price' }, '받을 코인 🪙 ' + back)
        ]));
        kids.push(SP.ui.button('🔨 저금통 깨기', function () {
          var close;
          close = SP.ui.sheet([
            h('h2', null, '정말 깰까요?'),
            h('p', null, '지금 깨면 이자는 없어지고 맡긴 🪙 ' + p.bank.amount + '만 돌아와요.'),
            SP.ui.button('그래도 깰래요', function () {
              close();
              var close2;
              close2 = SP.ui.sheet([
                h('h2', null, '진짜로 깰까요?'),
                h('p', null, '약속을 지키면 🪙 ' + back + '을 받을 수 있었어요.'),
                SP.ui.button('네, 깰래요', function () {
                  var got = SP.economy.bankBreak();
                  close2();
                  SP.ui.toast('🪙 ' + got + ' 돌려받았어요');
                  SP.router.refresh();
                }, { block: true }),
                SP.ui.button('아니요, 기다릴래요', function () { close2(); }, { block: true, light: true })
              ]);
              var ok = document.querySelector('.sheet .btn'); if (ok) ok.id = 'bank-break-confirm2';
            }, { block: true }),
            SP.ui.button('아니요, 기다릴래요', function () { close(); }, { block: true, light: true })
          ]);
          var ok1 = document.querySelector('.sheet .btn'); if (ok1) ok1.id = 'bank-break-confirm1';
        }, { block: true, light: true }));
      } else {
        var max = SP.economy.bankMaxDeposit();
        if (max < b.unit) {
          kids.push(h('div', { class: 'card center', 'data-bank-state': 'poor' }, '맡길 코인이 아직 없어요. (10코인부터 맡길 수 있어요)'));
        } else {
          if (amount < b.unit || amount > max) amount = Math.min(max, Math.max(b.unit, 50));
          var numEl = h('div', { class: 'num', 'data-bank-amount': '' }, '🪙 ' + amount);
          var getEl = h('div', { class: 'small center' }, '');
          var minus = SP.ui.button('−', function () { set(amount - b.unit); }, { light: true });
          var plus = SP.ui.button('+', function () { set(amount + b.unit); }, { light: true });
          minus.id = 'bank-minus'; plus.id = 'bank-plus';
          var set = function (v) {
            amount = Math.max(b.unit, Math.min(max, v));
            numEl.textContent = '🪙 ' + amount;
            getEl.textContent = b.lockFlights + '번 비행 뒤에 🪙 ' + (amount + SP.economy.bankInterest(amount)) + ' 받아요';
            minus.disabled = amount <= b.unit; plus.disabled = amount >= max;
          };
          set(amount);
          kids.push(h('div', { class: 'card stack' }, [
            h('div', { class: 'stepper' }, [minus, numEl, plus]),
            getEl
          ]));
          var dep = SP.ui.button('🐷 맡기기', function () {
            if (SP.economy.bankDeposit(amount)) { SP.audio.play('coin'); SP.ui.toast('🪙 ' + amount + ' 맡겼어요'); SP.router.refresh(); }
          }, { block: true, big: true });
          dep.id = 'bank-deposit';
          kids.push(dep);
        }
      }
      kids.push(SP.ui.button('← 도시로', function () { SP.router.back(); }, { block: true, light: true }));
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
