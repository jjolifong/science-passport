/* 콘텐츠 조회 도우미 — 읽기 전용 (v1.2: 여러 장(지역)을 한 번에 다룬다)
 * 코드는 문장이 아니라 데이터 구조로만 콘텐츠를 다룬다.
 */
(function (SP) {
  'use strict';

  // 장 목록 (순서가 곧 장 번호). 새 장이 생기면 여기에만 추가한다.
  var CHAPTERS = [
    { n: 1, region: 'southAmerica', name: '남미', tab: '1장 남미' },
    { n: 2, region: 'northAmerica', name: '북중미', tab: '2장 북중미' }
  ];

  function all() { return (window.SP_CONTENT && window.SP_CONTENT.regions) || {}; }

  function regions() {
    var out = [];
    CHAPTERS.forEach(function (c) { if (all()[c.region]) out.push(all()[c.region]); });
    return out;
  }

  function region(id) { return all()[id || SP.REGION_ID] || null; }

  function findIn(listName, id) {
    var rs = regions();
    for (var r = 0; r < rs.length; r++) {
      var list = rs[r][listName] || [];
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    }
    return null;
  }

  function regionOf(cityId) {
    var rs = regions();
    for (var r = 0; r < rs.length; r++) {
      var cs = rs[r].cities;
      for (var i = 0; i < cs.length; i++) if (cs[i].id === cityId) return rs[r];
    }
    return null;
  }

  function chapterOf(cityId) {
    var r = regionOf(cityId);
    if (!r) return 1;
    for (var i = 0; i < CHAPTERS.length; i++) if (CHAPTERS[i].region === r.id) return CHAPTERS[i].n;
    return 1;
  }

  function chapterInfo(n) {
    for (var i = 0; i < CHAPTERS.length; i++) if (CHAPTERS[i].n === n) return CHAPTERS[i];
    return null;
  }

  // 장 안의 경로 (귀국 도시 포함)
  function routeOf(n) {
    var c = chapterInfo(n), r = c && region(c.region);
    return r ? r.route.slice() : [];
  }

  // 전체 한 줄 경로: 1장의 귀국(예비) 도시를 빼고 2장을 이어 붙인다. 갈라파고스 → 칸쿤이 바로 이어진다
  function fullRoute() {
    var out = [];
    CHAPTERS.forEach(function (c, i) {
      var r = routeOf(c.n);
      if (i < CHAPTERS.length - 1) r = r.filter(function (id) { var ct = findIn('cities', id); return !(ct && ct.ending); });
      out = out.concat(r);
    });
    return out;
  }

  function mapOf(n) {
    var c = chapterInfo(n);
    return (c && window.SP_MAPS && window.SP_MAPS[c.region]) || null;
  }

  SP.content = {
    CHAPTERS: CHAPTERS,
    region: region,
    regions: regions,
    regionOf: regionOf,
    chapterOf: chapterOf,
    chapterInfo: chapterInfo,
    routeOf: routeOf,
    fullRoute: fullRoute,
    // 경제 숫자는 남미 파일의 economy를 두 장이 함께 쓴다
    economy: function () { var r = region('southAmerica'); return r ? r.economy : null; },
    getCity: function (id) { return findIn('cities', id); },
    getQuestion: function (id) { return findIn('questions', id); },
    getItem: function (id) { return findIn('items', id); },
    getCard: function (id) { return findIn('cards', id); },
    getVideo: function (id) {
      var rs = regions();
      for (var i = 0; i < rs.length; i++) if (rs[i].videos && rs[i].videos[id]) return rs[i].videos[id];
      return null;
    },
    allCities: function () {
      var out = [];
      regions().forEach(function (r) { out = out.concat(r.cities); });
      return out;
    },
    allItems: function () {
      var out = [];
      regions().forEach(function (r) { out = out.concat(r.items); });
      return out;
    },
    allCards: function () {
      var out = [];
      regions().forEach(function (r) { out = out.concat(r.cards); });
      return out;
    },
    citiesOf: function (n) { var c = chapterInfo(n), r = c && region(c.region); return r ? r.cities : []; },
    // 지도: 장 번호 기준 (인자 없으면 1장)
    map: function (n) { return mapOf(n || 1); },

    // 맞춤법·수학
    spelling: function () { return (window.SP_CONTENT && window.SP_CONTENT.spelling) || []; },
    spellingById: function (id) {
      var l = SP.content.spelling();
      for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
      return null;
    },
    math: function () { return (window.SP_CONTENT && window.SP_CONTENT.math) || { reasoning: [], wordTemplates: [] }; },
    reasoningById: function (id) {
      var l = SP.content.math().reasoning;
      for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
      return null;
    },

    // 도시가 가진 과학 문제 id 모음 (오답노트에서 "그 도시 문제"를 찾을 때)
    cityQuestionIds: function (cityId) {
      var c = findIn('cities', cityId), ids = [];
      if (!c) return ids;
      if (c.landmark) ids = ids.concat(c.landmark.questions);
      if (c.event) c.event.steps.forEach(function (s) { ids.push(s.questionId); });
      if (c.job) ids = ids.concat(c.job.questionPool);
      return ids;
    },
    // 문제 id가 속한 도시 id (없으면 null)
    cityOfQuestion: function (qid) {
      var cs = SP.content.allCities();
      for (var i = 0; i < cs.length; i++) if (SP.content.cityQuestionIds(cs[i].id).indexOf(qid) >= 0) return cs[i].id;
      return null;
    }
  };
})(window.SP);
