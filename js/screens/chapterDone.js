/* "1장 남미 완료!" 화면 — 갈라파고스에서 칸쿤 표를 사면(표는 이미 결제·저장됨) 비행 전에 보여 준다.
 * 남미 앨범 페이지(도시별 사진·별)와 1장 기록. 새로고침해도 같은 화면, 버튼을 눌러야 비행한다.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;
  var done = false;

  SP.screens.chapterDone = {
    persist: true,
    nav: null,
    parent: function () { return { name: 'map', params: {} }; },

    render: function (params) {
      var p = SP.state.get();
      if (!p || !params || !params.to) { setTimeout(function () { SP.router.reset('map'); }, 0); return h('div', null, '…'); }
      done = false;
      var ch = params.chapter || 1, info = SP.content.chapterInfo(ch), next = SP.content.getCity(params.to);
      var parts = SP.albumParts.chapterParts(p, ch);
      var go = SP.ui.button('✈️ ' + next.flag + ' ' + next.name + '(으)로 출발', function () {
        if (done) return;
        done = true;
        SP.screens.map.resetView();
        SP.router.reset('map', { fly: { from: params.from, to: params.to } });
      }, { block: true, big: true });
      go.id = 'chapter-go';
      return h('div', { class: 'stack', 'data-chapter-done': ch }, [
        SP.ui.statusBar(),
        h('div', { class: 'stack center' }, [
          h('div', { class: 'logo' }, '🎉'),
          h('h2', null, ch + '장 ' + (info ? info.name : '') + ' 완료!'),
          SP.ui.art(SP.avatar.svg(p.avatar, { size: 130, pose: 'cheer' }))
        ]),
        h('div', { class: 'photo-grid' }, parts.tiles),
        SP.albumParts.statsCard(p, parts, ch + '장 별'),
        go
      ]);
    }
  };
})(window.SP);
