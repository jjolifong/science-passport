/* 지도 화면
 * 지도는 보기용. 실제 조작은 지도 아래 큰 버튼("○○ 들어가기", "공항 가기").
 * 이름표 탭: 다녀온 도시 → 별 기록 + "다시 도전" 시트 / 잠긴 도시 → "아직 못 가요!" / 현재 도시 → 도시 화면
 * params.fly = { from, to } 이면 비행 연출을 보여 준 뒤 도착 도시 화면으로 간다.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  var view = null;
  var pendingFly = null;
  var flying = false;

  var STAR_ROWS = [['event', '🕵️ 사건 해결'], ['landmark', '📸 명소 미션 전부 정답'], ['job', '⛏️ 현지 아르바이트 만점']];
  var viewChapter = null;      // 지도에서 보고 있는 장 (탭)

  function openSheet(city) {
    var stars = SP.progress.starsOf(city.id);
    var close;
    var rows = STAR_ROWS.map(function (r) {
      return h('div', { class: 'star-row' }, [h('span', null, stars[r[0]] ? '⭐' : '☆'), h('span', null, r[1])]);
    });
    close = SP.ui.sheet([
      h('h2', null, city.flag + ' ' + city.name),
      h('div', { class: 'small' }, city.country),
      h('div', { class: 'stack' }, rows),
      SP.ui.button('🔁 다시 도전 (코인은 절반)', function () {
        close();
        SP.progress.startReplay(city.id);
        SP.router.go('city', { cityId: city.id });
      }, { block: true }),
      SP.ui.button('닫기', function () { close(); }, { block: true, light: true })
    ]);
  }

  function startChapter2() {
    if (flying) return;
    var res = SP.economy.chapter2Start();
    if (res) { viewChapter = null; SP.router.reset('map', { fly: { from: res.from, to: res.to } }); }
  }

  function onTap(cityId) {
    if (flying) return;
    var p = SP.state.get();
    var city = SP.content.getCity(cityId);
    if (cityId === p.currentCity && !p.finished) { SP.router.go('city', { cityId: cityId }); return; }
    if (p.unlocked.indexOf(cityId) < 0) { view.bubble(cityId, '아직 못 가요! 🔒'); return; }
    if (city.offMap) { view.bubble(cityId, '여기서 출발했어요'); return; }
    openSheet(city);
  }

  // 개발용: 이름표끼리·이름표와 캐릭터가 겹치는지 지금 화면에서 직접 잰다
  function overlapCheck(out) {
    var items = [];
    document.querySelectorAll('.city-label').forEach(function (el) {
      items.push({ n: '이름표 ' + el.getAttribute('data-city'), r: el.getBoundingClientRect() });
    });
    var av = document.querySelector('.map-avatar');
    if (av) items.push({ n: '캐릭터', r: av.getBoundingClientRect() });
    var box = document.querySelector('.mapview').getBoundingClientRect();
    var bad = [];
    for (var i = 0; i < items.length; i++) {
      var r = items[i].r;
      if (r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1) bad.push(items[i].n + ' 지도 밖으로 나감');
      for (var j = i + 1; j < items.length; j++) {
        var s = items[j].r;
        if (r.left < s.right && s.left < r.right && r.top < s.bottom && s.top < r.bottom) bad.push(items[i].n + ' ↔ ' + items[j].n + ' 겹침');
      }
    }
    out.textContent = '지도 ' + Math.round(box.width) + '×' + Math.round(box.height) + 'px · ' + (bad.length ? '❌ ' + bad.join(' / ') : '✅ 겹침 없음');
  }

  SP.screens.map = {
    parent: 'profiles',
    nav: function (params) { return params && params.fly ? null : 'map'; },
    persist: true,
    entry: function () { return { name: 'map', params: {} }; },   // 비행 중 새로고침하면 연출 없이 지도로

    render: function (params) {
      var p = SP.state.get();
      if (!p) {
        setTimeout(function () { SP.router.reset('profiles'); }, 0);
        return h('div', null, '프로필이 없어요…');
      }
      var fly = params && params.fly ? params.fly : null;
      pendingFly = fly;
      flying = !!fly;

      var chapter = viewChapter || p.chapter || 1;
      var fromId = fly ? fly.from : p.currentCity;
      if (fly) {      // 장을 건너는 비행(갈라파고스 → 칸쿤, 인천 → 칸쿤)은 도착 장의 지도에서 인천 구석에서 날아온다
        chapter = SP.content.chapterOf(fly.to);
        if (SP.content.chapterOf(fly.from) !== chapter) fromId = 'incheon';
        else chapter = SP.content.chapterOf(fly.from);
        viewChapter = chapter;
      }
      view = SP.mapView.create({ currentId: fromId, chapter: chapter, onTap: onTap });
      var city = SP.content.getCity(p.currentCity);

      var enter, airport;
      if (p.finished && !fly) {      // 장을 마친 뒤: (1장이면) 2장 시작 + 앨범 보기 + 이름표를 눌러 다시 도전
        if (SP.economy.canStartChapter2()) {
          enter = SP.ui.button('🌎 2장: 북중미 여행 시작 ✈️', startChapter2, { block: true, big: true });
          enter.id = 'start-ch2';
          airport = SP.ui.button('📔 여행 앨범 보기', function () { SP.router.go('album'); }, { block: true, light: true, big: true });
        } else {
          enter = SP.ui.button('📔 여행 앨범 보기', function () { SP.router.go('album'); }, { block: true, big: true });
          airport = h('div', { class: 'small center' }, '다녀온 도시 이름표를 누르면 다시 도전할 수 있어요!');
        }
      } else {
        enter = SP.ui.button(city.flag + ' ' + city.name + ' 들어가기', function () {
          SP.router.go('city', { cityId: p.currentCity });
        }, { block: true, big: true });
        airport = SP.ui.button('✈️ 공항 가기', function () {
          SP.router.go('airport', { cityId: p.currentCity });
        }, { block: true, light: true, big: true });
      }
      if (fly) { enter.disabled = true; airport.disabled = true; }

      var tabs = h('div', { class: 'tabs-ch' }, SP.content.CHAPTERS.map(function (c) {
        var b = h('button', { type: 'button', class: 'tab' + (c.n === view.chapter ? ' sel' : ''), 'data-chapter': c.n, onclick: function () {
          if (flying) return;
          viewChapter = c.n;
          SP.router.refresh();
        } }, c.tab);
        return b;
      }));
      var kids = [
        SP.ui.statusBar({ back: true }),
        fly ? null : tabs,
        view.el,
        h('div', { class: 'stack map-actions' }, [enter, airport]),
        fly ? null : h('div', { class: 'row-2' }, [
          (function () { var b = SP.ui.button('📔 여행 앨범', function () { SP.router.go('album'); }, { block: true, light: true, small: true }); b.id = 'open-album'; return b; })(),
          SP.ui.button('⚙️ 설정', function () { SP.router.go('settings'); }, { block: true, light: true, small: true })
        ])
      ];
      var dev = SP.ui.devPanel([{ label: '이름표 겹침 검사', fn: overlapCheck }]);
      if (dev) kids.push(dev);
      return h('div', { class: 'stack' }, kids);
    },

    onEnter: function () {
      if (!pendingFly) return;
      var fly = pendingFly;
      pendingFly = null;
      setTimeout(function () {
        view.flyTo(fly.from, fly.to, function () {
          flying = false;
          setTimeout(function () {
            var dest = SP.content.getCity(fly.to);
            if (dest && dest.ending) SP.router.reset('album'); else { viewChapter = null; SP.router.reset('city', { cityId: fly.to }); }
          }, 700);
        });
      }, 400);
    },

    onLeave: function () { view = null; pendingFly = null; flying = false; },
    resetView: function () { viewChapter = null; }
  };
})(window.SP);
