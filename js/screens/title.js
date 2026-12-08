/* 타이틀 화면 (빈 화면 1/3) */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  SP.screens.title = {
    render: function () {
      return h('div', { class: 'stack center fill-center' }, [
        h('div', { class: 'logo' }, '✈️'),
        h('h1', null, '과학 여권'),
        h('p', { class: 'sub' }, '남미 편'),
        SP.ui.button('여행 시작', function () { SP.router.go('profiles'); }, { big: true }),
        SP.ui.button('⚙️ 설정', function () { SP.router.go('settings'); }, { light: true, small: true }),
        h('p', { class: 'small' }, '버전 ' + SP.VERSION)
      ]);
    }
  };
})(window.SP);
