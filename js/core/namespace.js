/* 전역 이름공간 window.SP — 가장 먼저 로딩 */
(function (w) {
  'use strict';

  var SP = w.SP = w.SP || {};
  SP.VERSION = 'v1.2';
  SP.REGION_ID = 'southAmerica';
  SP.screens = SP.screens || {};   // 화면 등록소: SP.screens.title = { render() … }

  // 태블릿·폰에는 개발자 도구가 없으니, 오류가 나면 화면 위에 띄워서 바로 알 수 있게 한다.
  SP.showError = function (msg) {
    try {
      var box = document.getElementById('sp-error');
      if (!box) {
        box = document.createElement('div');
        box.id = 'sp-error';
        box.className = 'error-banner';
        document.body.appendChild(box);
      }
      box.textContent = '⚠️ 오류: ' + msg;
    } catch (e) { /* 오류 표시 중 오류는 무시 */ }
  };

  w.addEventListener('error', function (ev) {
    var where = ev.filename ? ' (' + String(ev.filename).split('/').pop() + ':' + ev.lineno + ')' : '';
    SP.showError(ev.message + where);
  });
  w.addEventListener('unhandledrejection', function (ev) {
    SP.showError(String(ev.reason));
  });
})(window);
