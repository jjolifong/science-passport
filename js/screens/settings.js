/* 설정 — 소리 끄기, 저장 상태, 이 프로필 처음부터(두 번 확인) */
(function (SP) {
  'use strict';
  var h = SP.ui.h;
  var armed = false;

  SP.screens.settings = {
    parent: function () { return SP.state.get() ? { name: 'map', params: {} } : { name: 'title', params: {} }; },
    onLeave: function () { if (!SP.router.isRefreshing()) armed = false; },

    render: function () {
      var root = SP.state.root();
      var p = SP.state.get();
      var sound = root.settings.sound;
      var kids = [
        h('div', { class: 'topbar' }, [SP.ui.backButton(), h('h2', null, '⚙️ 설정'), h('span')]),
        h('div', { class: 'card stack' }, [
          h('div', null, '🔊 소리: ' + (sound ? '켜짐' : '꺼짐')),
          SP.ui.button(sound ? '소리 끄기' : '소리 켜기', function () {
            SP.state.updateRoot(function (r) { r.settings.sound = !r.settings.sound; }, { immediate: true });
            SP.audio.play('click');
            SP.router.refresh();
          }, { block: true, light: true })
        ])
      ];
      if (!SP.storage.isOk()) kids.push(h('div', { class: 'note' }, '⚠️ 저장이 안 되고 있어요. 이 기기에서는 끄면 처음부터 시작할 수 있어요.'));
      if (p) {
        kids.push(h('div', { class: 'card stack' }, [
          h('div', null, '🔁 ' + p.name + '의 여행을 처음부터 다시 시작해요. 이름과 모습은 그대로예요.'),
          SP.ui.button(armed ? '정말 처음부터 할까요? (되돌릴 수 없어요)' : '이 프로필 처음부터', function () {
            if (!armed) { armed = true; SP.router.refresh(); return; }
            armed = false;
            SP.state.resetProgress();
            SP.router.reset('map');
          }, { block: true, light: !armed, danger: armed })
        ]));
        kids.push(SP.ui.button('👥 프로필 고르기', function () { SP.router.reset('profiles'); }, { block: true, light: true }));
      }
      return h('div', { class: 'stack' }, kids);
    }
  };
})(window.SP);
