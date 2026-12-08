/* 여권 발급 연출
 * 여권이 나타나고 → 사진·이름·발급일 → "발급" 도장이 쾅. 버튼으로 지도로 간다.
 * 새로고침하면 지도로 돌아온다(entry).
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  SP.screens.passportIssue = {
    persist: true,
    entry: function () { return { name: 'map', params: {} }; },

    render: function () {
      var p = SP.state.get();
      if (!p) {
        setTimeout(function () { SP.router.reset('profiles'); }, 0);
        return h('div', null, '프로필이 없어요…');
      }
      return h('div', { class: 'stack center fill-center' }, [
        h('h2', null, '여권이 나왔어요! 🎉'),
        h('div', { class: 'passport' }, [
          h('div', { class: 'passport-title' }, '🛂 과학 여권'),
          h('div', { class: 'passport-body' }, [
            h('div', { class: 'passport-photo' }, [SP.ui.art(SP.avatar.svg(p.avatar, { size: 110, crop: 'head', still: true }))]),
            h('div', { class: 'passport-info' }, [
              h('div', { class: 'small' }, '이름'),
              h('div', { class: 'passport-name' }, p.name),
              h('div', { class: 'small' }, '발급일'),
              h('div', { class: 'passport-date' }, p.createdAt)
            ])
          ]),
          h('div', { class: 'stamp' }, '발급')
        ]),
        SP.ui.art(SP.avatar.svg(p.avatar, { size: 200, pose: 'cheer' })),
        SP.ui.button('여행 떠나기 ✈️', function () { SP.router.reset('map'); }, { big: true })
      ]);
    }
  };
})(window.SP);
