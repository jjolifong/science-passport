/* 가방 — 캐릭터 꾸미기(모습 바꾸기) + 얻은 아이템 착용. 슬롯마다 하나만 착용. */
(function (SP) {
  'use strict';
  var h = SP.ui.h;
  var LABEL = { hat: '🎩 모자', face: '😎 얼굴', neck: '📿 목', body: '👕 몸', back: '🎒 등', hand: '✋ 손' };

  function equip(slot, id) {
    SP.state.update(function (p) { p.avatar.equipped[slot] = id; }, { immediate: true });
    SP.audio.play('click');
    SP.router.refresh();
  }

  SP.screens.bag = {
    persist: true,
    nav: 'bag',
    parent: function () { return { name: 'map', params: {} }; },

    render: function () {
      var p = SP.state.get();
      if (!p) { setTimeout(function () { SP.router.reset('profiles'); }, 0); return h('div', null, '…'); }
      var total = SP.content.allItems().length;
      var kids = [
        SP.ui.statusBar(),
        h('h2', null, '🎒 가방'),
        h('div', { class: 'bag-preview' }, [SP.ui.art(SP.avatar.svg(p.avatar, { size: 230, pose: 'idle' }), 'bag-art')]),
        h('div', { class: 'center' }, [h('strong', null, p.name), h('div', { class: 'small' }, '아이템 ' + p.items.length + '/' + total)]),
        SP.ui.button('✏️ 모습 바꾸기', function () { SP.router.go('creator', { edit: true }); }, { block: true, light: true })
      ];
      if (!p.items.length) kids.push(h('div', { class: 'note' }, '아직 아이템이 없어요! 사건을 풀거나 기념품 가게에서 사 봐요.'));

      var sets = SP.content.allCities().filter(function (c) { return p.badges.sets.indexOf(c.id) >= 0; });
      sets.forEach(function (c) { kids.push(h('div', { class: 'card set-line', 'data-set': c.id }, '🏅 ' + c.name + ' 세트 완성!')); });

      SP.avatar.SLOTS.forEach(function (slot) {
        var owned = p.items.filter(function (id) { return SP.content.getItem(id).slot === slot; });
        var cur = p.avatar.equipped[slot];
        var chips = [];
        if (!owned.length) chips.push(h('span', { class: 'small' }, '아직 없어요'));
        else {
          chips.push(h('button', { type: 'button', class: 'item-chip' + (cur ? '' : ' sel'), 'data-equip': slot + ':none',
            onclick: function () { equip(slot, null); } }, [h('span', { class: 'item-emoji' }, '🚫'), h('span', null, '없음')]));
          owned.forEach(function (id) {
            var it = SP.content.getItem(id);
            chips.push(h('button', { type: 'button', class: 'item-chip' + (cur === id ? ' sel' : ''), 'data-equip': id,
              'aria-pressed': cur === id ? 'true' : 'false', onclick: function () { equip(slot, id); } },
              [h('span', { class: 'item-emoji' }, it.emoji), h('span', null, it.name + (cur === id ? ' ✔' : ''))]));
          });
        }
        kids.push(h('div', { class: 'card slot-row' }, [h('div', { class: 'slot-label' }, LABEL[slot]), h('div', { class: 'chip-wrap' }, chips)]));
      });
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
