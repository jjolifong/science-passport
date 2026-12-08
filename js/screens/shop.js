/* 기념품 가게 — 착용 아이템 판매. 비행기표값과 저울질하게 표값을 같이 보여준다. */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  SP.screens.shop = {
    persist: true,
    nav: 'map',
    parent: function (params) { return { name: 'city', params: { cityId: params.cityId } }; },

    render: function (params) {
      var p = SP.state.get();
      var city = SP.content.getCity(params.cityId);
      if (!p || !city || !city.shop) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '가게를 찾는 중…');
      }
      var ticket = SP.economy.ticketPrice(city.id);
      var kids = [
        SP.ui.statusBar({ back: true }),
        h('div', { class: 'place-head' }, [h('span', { class: 'speaker-icon' }, '🛍️'), h('h2', null, city.name + ' 기념품 가게')]),
        ticket > 0 ? h('div', { class: 'note' }, '✈️ 다음 비행기표는 🪙 ' + ticket + ' 이에요. 잘 생각해서 사요!') : null,
        h('div', { class: 'small', 'data-setline': '' }, city.name + ' 세트 ' + city.shop.filter(function (id) { return p.items.indexOf(id) >= 0; }).length + '/' + city.shop.length +
          (p.badges.sets.indexOf(city.id) >= 0 ? ' 🏅 세트 완성!' : ' · 4개를 모두 모으면 세트 배지!'))
      ];

      city.shop.forEach(function (id) {
        var it = SP.content.getItem(id);
        var owned = p.items.indexOf(id) >= 0;
        var afford = p.coins >= it.price;
        var btn;
        if (owned) { btn = h('div', { class: 'owned' }, '✅ 갖고 있어요'); }
        else {
          btn = SP.ui.button('사기 (🪙 ' + it.price + ')', function () { confirmBuy(it); }, { small: true });
          btn.setAttribute('data-buy', id);
          if (!afford) { btn.disabled = true; btn.textContent = '코인이 모자라요 (🪙 ' + it.price + ')'; }
        }
        kids.push(h('div', { class: 'card shop-item' }, [
          h('div', { class: 'shop-emoji' }, it.emoji),
          h('div', { class: 'shop-text' }, [h('strong', null, it.name), h('div', { class: 'small' }, it.description), btn])
        ]));
      });
      kids.push(SP.ui.button('← 도시로', function () { SP.router.back(); }, { block: true, light: true }));
      return h('div', { class: 'stack' }, kids);

      function confirmBuy(it) {
        var close;
        var left = SP.state.get().coins - it.price;
        close = SP.ui.sheet([
          h('h2', null, it.emoji + ' ' + it.name),
          h('p', null, '🪙 ' + it.price + '을 내고 살까요? 사고 나면 🪙 ' + left + ' 남아요.'),
          SP.ui.button('네, 살래요!', function () {
            var got = SP.economy.buyItem(it.id);
            close();
            if (got) {
              SP.audio.play('coin');
              SP.ui.toast(got.setCity ? '🏅 ' + got.setCity.name + ' 세트 완성! 배지를 받았어요' : got.emoji + ' ' + got.name + ' 샀어요!');
            }
            SP.router.refresh();
          }, { block: true }),
          SP.ui.button('아니요', function () { close(); }, { block: true, light: true })
        ]);
        var okBtn = document.querySelector('.sheet .btn');
        if (okBtn) okBtn.id = 'buy-confirm';
      }
    }
  };
})(window.SP);
