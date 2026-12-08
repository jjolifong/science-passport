/* 도장·별·도시별 진행 (기술노트 4-5)
 * 이름이 Draft로 끝나는 함수는 SP.state.update 안에서 받은 프로필(draft)을 직접 고친다.
 */
(function (SP) {
  'use strict';

  var STAR_KEYS = ['event', 'landmark', 'job'];

  function newCityState() {
    return {
      jobDone: false, jobCorrect: 0, jobQueue: [], jobIndex: 0, discountTried: false, discountPrice: null,
      landmarkDone: [], landmarkWrong: 0,
      eventStep: 0, eventTries: [], eventPaid: [], eventDone: false,
      isReplay: false, returnTo: null
    };
  }

  function fill(cs) {
    var t = newCityState();
    Object.keys(t).forEach(function (k) { if (cs[k] === undefined) cs[k] = t[k]; });
    return cs;
  }

  // 읽기용: 저장돼 있지 않으면 빈 상태를 돌려줄 뿐 저장하지는 않는다
  function cityState(cityId) {
    var p = SP.state.get();
    return fill(p && p.city && p.city[cityId] ? p.city[cityId] : {});
  }

  function cityDraft(p, cityId) {
    if (!p.city[cityId]) p.city[cityId] = newCityState();
    return fill(p.city[cityId]);
  }

  // 별 계산 → 저장된 최고 기록과 합침(OR)
  function recomputeStarsDraft(p, cityId) {
    var city = SP.content.getCity(cityId);
    if (!city || !city.landmark) return;
    var cs = cityDraft(p, cityId);
    var s = p.stars[cityId] || { event: false, landmark: false, job: false };
    if (cs.eventDone) s.event = true;
    if (cs.landmarkDone.length >= city.landmark.questions.length && cs.landmarkWrong === 0) s.landmark = true;
    if (cs.jobDone && cs.jobCorrect >= SP.content.economy().jobQuestions) s.job = true;
    p.stars[cityId] = s;
  }

  // 도장 조건(v1.2): 사건 해결만. 처음 채워질 때만 true
  function stampIfReadyDraft(p, cityId) {
    var cs = cityDraft(p, cityId);
    if (p.stamps[cityId]) return false;
    if (cs.eventDone) { p.stamps[cityId] = true; return true; }
    return false;
  }

  SP.progress = {
    STAR_KEYS: STAR_KEYS,
    newCityState: newCityState,
    cityState: cityState,
    cityDraft: cityDraft,
    recomputeStarsDraft: recomputeStarsDraft,
    stampIfReadyDraft: stampIfReadyDraft,

    giveStamp: function (cityId) {
      SP.state.update(function (p) { p.stamps[cityId] = true; }, { immediate: true });
    },

    // 도시의 별 기록 { event, landmark, job } (없으면 모두 false). 옛 '식당 별'은 받은 별을 잃지 않게 job 별로 이어 준다
    starsOf: function (cityId) {
      var p = SP.state.get();
      var s = (p && p.stars && p.stars[cityId]) || {};
      return { event: !!s.event, landmark: !!s.landmark, job: !!(s.job || s.restaurant) };
    },

    starCount: function (cityId) {
      var s = SP.progress.starsOf(cityId);
      return STAR_KEYS.reduce(function (n, k) { return n + (s[k] ? 1 : 0); }, 0);
    },

    // 다시 도전: 그 도시의 방문 진행을 새로 만들고(별 최고 기록은 그대로) 비행기표 없이 바로 간다
    startReplay: function (cityId) {
      SP.state.update(function (p) {
        var cs = newCityState();
        cs.isReplay = true;
        cs.returnTo = p.currentCity;
        p.city[cityId] = cs;
        p.pending = null;
        SP.economy.hungerDownDraft(p, SP.content.economy().hunger.perFlight);     // 다시 도전 비행도 배고파짐
      }, { immediate: true });
    },
    endReplay: function (cityId) {
      SP.state.update(function (p) {
        if (p.city[cityId]) { p.city[cityId].isReplay = false; p.city[cityId].returnTo = null; }
      }, { immediate: true });
    },

    // 명소에서 아직 안 푼 첫 문제 id (다 풀었으면 null)
    landmarkNext: function (cityId) {
      var city = SP.content.getCity(cityId), cs = cityState(cityId);
      for (var i = 0; i < city.landmark.questions.length; i++) {
        if (cs.landmarkDone.indexOf(city.landmark.questions[i]) < 0) return city.landmark.questions[i];
      }
      return null;
    }
  };
})(window.SP);
