/* 시작점
 * 프로필이 있으면 마지막 위치로, 없으면 타이틀로.
 * (퀴즈·결과 화면이었다면 그 화면의 entry()가 알려 준 "장소 입구"가 lastScreen에 저장되어 있음)
 */
(function (SP) {
  'use strict';

  function boot() {
    SP.state.init();
    SP.router.init(document.getElementById('app'));

    var p = SP.state.get();
    var last = p && p.lastScreen;
    if (last && SP.screens[last.name]) {
      SP.router.start(last.name, last.params);
    } else {
      SP.router.start('title');
    }
  }

  // 오프라인 실행: https 또는 localhost에서만 service worker를 등록한다 (file:// 더블클릭 실행에서는 건너뜀)
  function registerSW() {
    try {
      if (!('serviceWorker' in navigator)) return;
      if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
      navigator.serviceWorker.register('sw.js').catch(function () { /* 실패해도 게임은 그대로 */ });
    } catch (e) { /* 무시 */ }
  }

  try {
    boot();
    registerSW();
  } catch (e) {
    SP.showError('시작하다 실패: ' + (e && e.message ? e.message : e));
  }
})(window.SP);
