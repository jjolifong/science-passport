/* 공통 UI 도우미 */
(function (SP) {
  'use strict';

  // h('div', { class: 'card', onclick: fn }, [자식들 또는 글자])
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.indexOf('on') === 0 && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
        else el.setAttribute(k, v === true ? '' : v);
      });
    }
    var list = Array.isArray(children) ? children : (children === undefined || children === null ? [] : [children]);
    list.forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
    });
    return el;
  }

  // 버튼. opts: { big, block, light, danger, small }
  function button(label, onClick, opts) {
    opts = opts || {};
    var cls = 'btn';
    ['big', 'block', 'light', 'danger'].forEach(function (k) { if (opts[k]) cls += ' ' + k; });
    if (opts.small) cls += ' small-btn';
    return h('button', { type: 'button', class: cls, onclick: onClick }, label);
  }

  var toastTimer = null;
  function toast(msg) {
    var old = document.getElementById('sp-toast');
    if (old) old.remove();
    var el = h('div', { id: 'sp-toast', class: 'toast' }, msg);
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.remove(); }, 1800);
  }

  // 화면 안의 "← 뒤로" 버튼 (뒤로 갈 곳이 없으면 null)
  function backButton() {
    if (!SP.router.canBack()) return null;
    return button('← 뒤로', function () { SP.router.back(); }, { light: true, small: true });
  }

  // SVG 문자열을 요소로 (캐릭터 그림용)
  function art(svgString, cls) {
    var el = h('span', { class: 'art' + (cls ? ' ' + cls : '') });
    el.innerHTML = svgString;
    return el;
  }

  // 상단 바: [← 뒤로] ............ 🪙 코인  📜 쪽지 n/5
  // 화면을 떠나 DOM에서 빠지면 스스로 구독을 해제한다.
  function statusBar(opts) {
    opts = opts || {};
    var p = SP.state.get();
    var maxTips = SP.content.economy().maxTips;
    var coinText = h('span', null, String(p ? p.coins : 0));
    var tipText = h('span', null, String(p ? p.tips : 0));
    var coinChip = h('span', { class: 'coin-chip' }, ['🪙 ', coinText]);
    var tipChip = h('span', { class: 'tip-chip' }, ['📜 ', tipText, '/' + maxTips]);
    var hungerFill = h('span', { class: 'hunger-fill' });
    var hungerChip = h('span', { class: 'hunger-chip', 'data-hunger': '', title: '꼬르륵 게이지' }, ['🍙 ', h('span', { class: 'hunger-bar' }, hungerFill)]);
    function paintHunger(pp) {
      var eco = SP.content.economy(), v = pp ? pp.hunger : 0;
      hungerFill.style.width = Math.max(0, Math.min(100, Math.round(v / eco.hunger.max * 100))) + '%';
      var red = v <= eco.hunger.hungryAt;
      hungerChip.classList.toggle('red', red);
      hungerChip.classList.toggle('zero', v <= 0);
      hungerChip.setAttribute('data-state', v <= 0 ? 'zero' : (red ? 'red' : 'ok'));
    }
    paintHunger(p);
    var el = h('div', { class: 'topbar' }, [
      (opts.back ? backButton() : null) || h('span'),
      h('div', { class: 'chips' }, [coinChip, tipChip, hungerChip])
    ]);
    var wasRed = p ? p.hunger <= SP.content.economy().hunger.hungryAt : false;
    var lastCoins = p ? p.coins : 0;
    var unsub = SP.state.subscribe(function (pp) {
      if (!el.isConnected) { unsub(); return; }
      if (!pp) return;
      coinText.textContent = String(pp.coins);
      tipText.textContent = String(pp.tips);
      paintHunger(pp);
      var nowRed = pp.hunger <= SP.content.economy().hunger.hungryAt;
      if (nowRed && !wasRed) {      // 꼬르륵! 처음 빨강이 될 때 토스트 + 흔들림
        hungerChip.classList.add('shake');
        toast('꼬르륵! 🍙 배가 고파요. 식당에 가 볼까요?');
      }
      wasRed = nowRed;
      if (pp.coins !== lastCoins) {
        coinChip.classList.remove('pulse');
        void coinChip.offsetWidth;          // 애니메이션 다시 시작
        coinChip.classList.add('pulse');
        lastCoins = pp.coins;
      }
    });
    return el;
  }

  // 아래에서 올라오는 시트. close 함수를 돌려줌
  function sheet(children) {
    var backdrop = h('div', { class: 'sheet-backdrop' });
    var box = h('div', { class: 'sheet stack' }, children);
    function close() { backdrop.remove(); box.remove(); }
    backdrop.addEventListener('click', close);
    document.body.appendChild(backdrop);
    document.body.appendChild(box);
    return close;
  }

  // 개발용 칸: 주소 끝에 ?dev=1 을 붙였을 때만 보인다. extra: [{ label, fn }]
  function devPanel(extra) {
    if (!/[?&]dev=1(&|$)/.test(window.location.search)) return null;
    var out = h('div', { class: 'small dev-out' }, '');
    function act(label, fn, light) {
      return button(label, function () { fn(out); }, { small: true, light: light !== false });
    }
    var buttons = [
      act('현재 도시 도장 찍기', function () {
        var p = SP.state.get();
        SP.progress.giveStamp(p.currentCity);
        SP.router.refresh();
      }),
      act('+100 코인', function () { SP.economy.addCoins(100); }),
      act('코인 0으로', function () { SP.economy.spendCoins(SP.state.get().coins); }),
      act('진행 처음으로', function () { SP.state.resetProgress(); SP.router.reset('map'); }, false)
    ];
    (extra || []).forEach(function (x) { buttons.push(act(x.label, x.fn)); });
    return h('div', { class: 'card dev-panel' }, [
      h('strong', null, '🛠 개발용'),
      h('div', { class: 'dev-buttons' }, buttons),
      out
    ]);
  }

  // 체크 칸: 이모지(⬜)가 없는 기기에서도 보이도록 CSS로 그린다. state: 'on' | 'now' | ''
  function cbox(state) {
    return h('span', { class: 'cbox' + (state ? ' ' + state : ''), 'aria-label': state === 'on' ? '완료' : '아직' }, state === 'on' ? '✓' : '');
  }

  // 배고픔 0이면 "배가 고파서 코인 절반" 안내 (예: +20 → +10). amount 코인을 받는 곳 입구에 붙인다
  function hungerNote(amount) {
    if (!SP.economy.isHungerZero()) return null;
    return h('div', { class: 'note hunger-half', 'data-hunger-half': '' }, '🍙 배가 고파서 코인 절반! 🪙 +' + amount + ' → 🪙 +' + SP.economy.halved(amount) + ' (식당에서 먹으면 돌아와요)');
  }

  SP.ui = {
    hungerNote: hungerNote,
    cbox: cbox,
    h: h, button: button, toast: toast, backButton: backButton, art: art,
    statusBar: statusBar, sheet: sheet, devPanel: devPanel
  };
})(window.SP);

/* 하단 고정 메뉴 — 🗺️지도 🎒가방 📖도감 🛂여권 (글자 라벨 함께). 화면 쪽에서 nav: '활성 탭'을 정하면 라우터가 보여 준다. */
(function (SP) {
  'use strict';
  var h = SP.ui.h;
  var navEl = null;
  var TABS = [['map', '🗺️', '지도'], ['bag', '🎒', '가방'], ['dex', '📖', '도감'], ['passport', '🛂', '여권']];

  SP.ui.setNav = function (active) {
    if (!navEl) {
      navEl = h('nav', { id: 'sp-nav', class: 'bottom-nav', 'aria-label': '메뉴' });
      document.body.appendChild(navEl);
    }
    if (!active || !SP.state.get()) {
      navEl.hidden = true;
      document.body.classList.remove('has-nav');
      return;
    }
    navEl.hidden = false;
    document.body.classList.add('has-nav');
    navEl.innerHTML = '';
    var inner = h('div', { class: 'nav-inner' });
    TABS.forEach(function (t) {
      inner.appendChild(h('button', {
        type: 'button', class: 'nav-btn' + (t[0] === active ? ' on' : ''), 'data-nav': t[0],
        'aria-current': t[0] === active ? 'page' : null,
        onclick: function () { SP.router.reset(t[0]); }
      }, [h('span', { class: 'nav-icon' }, t[1]), h('span', { class: 'nav-label' }, t[2])]));
    });
    navEl.appendChild(inner);
  };
})(window.SP);
