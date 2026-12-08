/* 화면 전환 — 내부 스택 (해시 사용 안 함)
 *
 * 화면 객체: SP.screens.<이름> = {
 *   render(params) → HTMLElement,   // 필수
 *   onEnter?(), onLeave?(),
 *   parent?: '이름' | fn(params)→{name,params}, // 스택이 비었을 때 "뒤로"가 갈 곳 (새로고침 뒤 복원된 화면용)
 *   persist?: true,                 // 이 화면을 "마지막 위치"로 저장할지
 *   entry?(params) → {name, params} // 마지막 위치로 저장할 때 대신 쓸 화면 (예: 퀴즈 → 그 장소 입구)
 * }
 *
 * 안드로이드 뒤로 가기: history.pushState를 한 단계만 쌓아 두고, popstate에서 router.back() 실행.
 * 더 갈 곳이 없으면(첫 화면) 그냥 브라우저에 맡긴다.
 */
(function (SP) {
  'use strict';

  var stack = [];          // [{ name, params }]
  var container = null;
  var guarded = false;     // 뒤로 가기용 history 한 단계가 쌓여 있는가
  var ignorePop = 0;       // 우리가 일부러 일으킨 popstate는 무시
  var refreshing = false;  // refresh() 중인가

  function cur() { return stack.length ? stack[stack.length - 1] : null; }
  function screenOf(entry) { return entry ? SP.screens[entry.name] : null; }
  // 스택이 비었을 때 "뒤로"가 갈 곳: parent가 문자열이면 그 화면, 함수이면 fn(params) → { name, params }
  function parentEntry(entry) {
    var s = screenOf(entry);
    if (!s || !s.parent) return null;
    if (typeof s.parent === 'function') return s.parent(entry.params || {});
    return { name: s.parent, params: {} };
  }
  function canBack() { return stack.length > 1 || !!parentEntry(cur()); }

  function safeCall(fn) {
    try { fn(); } catch (e) { SP.showError(String(e && e.message ? e.message : e)); }
  }

  function leave() {
    var s = screenOf(cur());
    if (s && s.onLeave) safeCall(function () { s.onLeave(); });
  }

  // 마지막 위치 저장 (프로필이 있을 때만)
  function persist(entry, screen) {
    if (!screen.persist) return;
    if (!SP.state.get()) return;
    var where = screen.entry ? screen.entry(entry.params || {}) : { name: entry.name, params: entry.params || {} };
    SP.state.update(function (p) { p.lastScreen = where; });
  }

  function syncGuard() {
    try {
      if (canBack() && !guarded) {
        window.history.pushState({ sp: 1 }, '');
        guarded = true;
      } else if (!canBack() && guarded) {
        guarded = false;
        ignorePop++;
        window.history.back();
      }
    } catch (e) { /* history를 못 쓰는 환경이면 화면 안의 뒤로 버튼만 쓴다 */ }
  }

  function show(direction) {
    var entry = cur();
    var screen = screenOf(entry);
    if (!screen) { SP.showError('없는 화면: ' + (entry && entry.name)); return; }

    var wrap = document.createElement('div');
    wrap.className = 'screen dir-' + direction;
    try {
      wrap.appendChild(screen.render(entry.params || {}));
    } catch (e) {
      SP.showError(entry.name + ' 화면을 그리다 실패: ' + e.message);
      return;
    }
    container.innerHTML = '';
    container.appendChild(wrap);
    window.scrollTo(0, 0);
    if (SP.ui && SP.ui.setNav) SP.ui.setNav(typeof screen.nav === 'function' ? screen.nav(entry.params || {}) : (screen.nav || null));

    if (screen.onEnter) safeCall(function () { screen.onEnter(); });
    persist(entry, screen);
    syncGuard();
  }

  SP.router = {
    init: function (el) {
      container = el;
      // 새로고침했는데 이미 우리가 쌓은 history 칸 위에 서 있는 경우
      try { guarded = !!(window.history.state && window.history.state.sp === 1); } catch (e) { guarded = false; }
      window.addEventListener('popstate', function () {
        if (ignorePop > 0) { ignorePop--; return; }
        guarded = false;
        if (canBack()) SP.router.back();
      });
    },

    // 첫 화면 (스택을 비우고 시작)
    start: function (name, params) {
      stack = [{ name: name, params: params || {} }];
      show('none');
    },

    // 새 화면으로 (스택에 쌓음)
    go: function (name, params) {
      leave();
      stack.push({ name: name, params: params || {} });
      show('forward');
    },

    // 스택을 비우고 이 화면 하나만 남김 (프로필 선택 후 지도로 가는 것처럼 되돌아올 필요 없는 이동)
    reset: function (name, params) {
      leave();
      stack = [{ name: name, params: params || {} }];
      show('forward');
    },

    back: function () {
      if (!canBack()) return false;
      leave();
      if (stack.length > 1) {
        stack.pop();
      } else {
        var pe = parentEntry(cur());
        stack = [{ name: pe.name, params: pe.params || {} }];
      }
      show('back');
      return true;
    },

    // 같은 화면을 다시 그림 (목록이 바뀌었을 때)
    refresh: function () {
      refreshing = true;       // onLeave에서 "진짜 떠나는 건지" 구별할 수 있게
      leave();
      refreshing = false;
      show('none');
    },
    isRefreshing: function () { return refreshing; },

    canBack: canBack,
    current: cur,
    depth: function () { return stack.length; }
  };
})(window.SP);
