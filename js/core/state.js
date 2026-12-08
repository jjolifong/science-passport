/* 상태 — 현재 프로필 + 변경 함수 + 구독
 *
 * 저장 규칙 (기술노트 3-2):
 *  - 기본: 바뀔 때마다 300ms 디바운스 저장
 *  - 채점·코인 증감·아이템 획득은 update(fn, { immediate: true })로 즉시 저장
 *  - 탭이 숨겨지거나(visibilitychange) 페이지가 닫히면(pagehide) 대기 중인 저장을 즉시 실행
 */
(function (SP) {
  'use strict';

  var DEBOUNCE_MS = 300;
  var root = null;
  var timer = null;
  var dirty = false;
  var subs = [];

  function init() {
    root = SP.storage.load();
    // 이전 버전에서 저장된 프로필에 새 항목(seen 등)이 없으면 채워 둔다
    root.profiles.forEach(function (p) {
      if (!p) return;
      migrate(p);
    });
  }

  // 예전 저장 → v1.2 모양으로 채운다 (지우지는 않는다. 옛 meals·restaurantWrong 등은 그냥 무시)
  function migrate(p) {
    var tpl = newProfileData(p.name, p.avatar);
    Object.keys(tpl).forEach(function (k) { if (p[k] === undefined) p[k] = tpl[k]; });
    if (!p.badges || typeof p.badges !== 'object') p.badges = { spelling: [], sets: [] };
    if (!p.badges.spelling) p.badges.spelling = [];
    if (!p.badges.sets) p.badges.sets = [];
    if (typeof p.hunger !== 'number') p.hunger = tpl.hunger;
    // 장: 지금 있는 도시가 속한 장 (1장을 끝낸 프로필은 1장 그대로 + finished)
    if (p.chapter !== 1 && p.chapter !== 2) p.chapter = SP.content.chapterOf(p.currentCity);
    // v1.1의 식당 풀던 문제(메뉴 방식)는 새 식당과 맞지 않아 버린다
    if (p.pending && p.pending.kind === 'restaurant' && !p.pending.tier) p.pending = null;
    if (p.pending && p.pending.kind !== 'restaurant' && !SP.content.getQuestion(p.pending.qid)) p.pending = null;
    // 가진 아이템으로 세트 배지 다시 계산 (도중에 기록되지 않은 경우 대비)
    SP.content.allCities().forEach(function (c) {
      var cs = p.city && p.city[c.id];
      if (cs && cs.eventDone && !p.stamps[c.id]) p.stamps[c.id] = true;     // 도장은 이제 사건 해결만으로 받는다
      if (c.shop && c.shop.length && c.shop.every(function (id) { return p.items.indexOf(id) >= 0; }) && p.badges.sets.indexOf(c.id) < 0) p.badges.sets.push(c.id);
    });
  }

  function saveNow() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (!dirty) return;
    dirty = false;
    SP.storage.save(root);
  }

  function touch(opts) {
    dirty = true;
    if (opts && opts.immediate) {
      saveNow();
    } else if (!timer) {
      timer = setTimeout(saveNow, DEBOUNCE_MS);
    }
    for (var i = 0; i < subs.length; i++) {
      try { subs[i](get()); } catch (e) { SP.showError(String(e)); }
    }
  }

  function get() {
    if (!root) return null;
    return root.profiles[root.activeProfile] || null;
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  // 새 프로필 한 칸의 전체 모양 (기술노트 3-2). M1에서 avatar를 채워서 호출한다.
  function newProfileData(name, avatar) {
    var eco = SP.content.economy();
    return {
      id: 'p_' + Date.now(),
      createdAt: today(),
      name: name || '탐험가',
      avatar: avatar || {
        skin: 2, hair: 'short', hairColor: 0, eyes: 'round', mouth: 'smile',
        top: 4, bottom: 7,
        equipped: { hat: null, face: null, neck: null, body: null, back: null, hand: null }
      },
      coins: eco ? eco.startCoins : 0,
      tips: 0,
      combo: 0,
      currentCity: 'incheon',
      lastScreen: { name: 'map', params: {} },
      unlocked: ['incheon'],
      stamps: {},
      stars: {},
      city: {},
      items: [],
      cards: [],
      wrongNotes: [],
      recent: [],
      seen: [],                       // 지금까지 나온 문제
      hunger: eco && eco.hunger ? eco.hunger.start : 100,   // 꼬르륵 게이지 (0~max)
      bank: null,                     // 약속 저금통 { amount, flightsLeft }
      spellingCorrect: 0,             // 맞춤법 정답 누적 (배지)
      badges: { spelling: [], sets: [] },
      chapter: 1,
      bankEvent: null,                // 저금통 만기 연출을 아직 안 봤으면 { principal, interest }
      mathSeen: [],
      hungerIntro: false,             // 🍙 게이지 설명을 한 번 보여 줬는지
      spellingRecent: [],             // 최근 나온 맞춤법 문제                   // 이미 나온 사고력 문제
      discount: null,                 // 풀고 있는 공항 수학 문제 (새로고침으로 문제 바꾸기 방지)
      photos: [],
      stats: { answered: 0, correct: 0, bestCombo: 0 },
      pending: null,                  // 풀고 있는 문제 (새로고침·나갔다 와도 같은 문제를 이어서 풀게)
      finished: false                 // 지금 장의 귀국 비행을 마쳤는가
    };
  }

  SP.state = {
    init: init,
    migrate: migrate,
    root: function () { return root; },

    // 현재 프로필 (읽기용). 없으면 null
    get: get,

    // 프로필을 고친다: fn(draft). 프로필이 없으면 아무것도 하지 않는다.
    update: function (fn, opts) {
      var p = get();
      if (!p) return false;
      fn(p);
      touch(opts);
      return true;
    },

    // 프로필 밖의 값(설정, 칸 선택 등)을 고친다: fn(root)
    updateRoot: function (fn, opts) {
      fn(root);
      touch(opts);
    },

    createProfile: function (slot, name, avatar) {
      SP.state.updateRoot(function (r) {
        r.profiles[slot] = newProfileData(name, avatar);
      }, { immediate: true });
    },

    deleteProfile: function (slot) {
      SP.state.updateRoot(function (r) {
        r.profiles[slot] = null;
      }, { immediate: true });
    },

    // 진행 상황만 처음으로 (이름·캐릭터는 유지). 개발용 칸에서 사용
    resetProgress: function () {
      var p = get();
      if (!p) return;
      var av = JSON.parse(JSON.stringify(p.avatar));
      av.equipped = { hat: null, face: null, neck: null, body: null, back: null, hand: null };   // 아이템도 처음부터
      var fresh = newProfileData(p.name, av);
      fresh.id = p.id;
      fresh.createdAt = p.createdAt;
      root.profiles[root.activeProfile] = fresh;
      touch({ immediate: true });
    },

    setActive: function (slot) {
      SP.state.updateRoot(function (r) {
        r.activeProfile = slot;
      }, { immediate: true });
    },

    // 변경 알림 구독. 해제 함수를 돌려준다 (화면을 떠날 때 꼭 호출)
    subscribe: function (fn) {
      subs.push(fn);
      return function () {
        var i = subs.indexOf(fn);
        if (i >= 0) subs.splice(i, 1);
      };
    },

    // 대기 중인 저장을 지금 실행
    flush: saveNow
  };

  // 앱 전환·닫기·새로고침 때 놓치지 않게
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') saveNow();
  });
  window.addEventListener('pagehide', saveNow);
})(window.SP);
