/* 저장소 — localStorage 접근은 이 파일에서만 */
(function (SP) {
  'use strict';

  var KEY = 'sciencePassport.v1';
  var ok = true;   // 마지막 저장/불러오기가 성공했는가 (설정 화면에서 "저장이 안 되고 있어요" 표시용)

  function defaults() {
    return {
      version: 1,
      activeProfile: 0,
      settings: { sound: true },
      profiles: [null, null, null]
    };
  }

  // 저장 형식 버전이 바뀌면 여기서 변환한다. v1에서는 모양만 맞춘다.
  function migrate(data) {
    if (!data || typeof data !== 'object') return defaults();
    if (!Array.isArray(data.profiles)) data.profiles = [];
    while (data.profiles.length < 3) data.profiles.push(null);
    data.profiles = data.profiles.slice(0, 3);
    if (!data.settings || typeof data.settings !== 'object') data.settings = { sound: true };
    if (typeof data.settings.sound !== 'boolean') data.settings.sound = true;
    if (typeof data.activeProfile !== 'number') data.activeProfile = 0;
    data.version = 1;
    return data;
  }

  function load() {
    var raw = null;
    try {
      raw = window.localStorage.getItem(KEY);
      ok = true;
    } catch (e) {
      ok = false;           // 저장소 접근 자체가 막힌 경우(시크릿 모드 등)
      return defaults();
    }
    if (!raw) return defaults();
    try {
      return migrate(JSON.parse(raw));
    } catch (e) {
      // 깨진 데이터: 덮어쓰기 전에 사본을 남겨 둔다.
      try { window.localStorage.setItem(KEY + '.broken', raw); } catch (e2) { /* 무시 */ }
      return defaults();
    }
  }

  function save(data) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(data));
      ok = true;
    } catch (e) {
      ok = false;           // 실패해도 메모리에서 계속 진행한다
    }
    return ok;
  }

  SP.storage = {
    KEY: KEY,
    load: load,
    save: save,
    isOk: function () { return ok; }
  };
})(window.SP);
