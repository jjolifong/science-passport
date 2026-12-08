/* 프로필 선택 화면
 * 칸 3개. 칸마다 캐릭터 얼굴·이름·별 개수. 빈 칸은 캐릭터 만들기로. 지우기는 두 번 확인.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  var armedDelete = -1;   // "정말 지울까요?" 상태인 칸

  function countStars(profile) {
    var n = 0;
    Object.keys(profile.stars || {}).forEach(function (cityId) {
      var s = profile.stars[cityId];
      Object.keys(s).forEach(function (k) { if (s[k]) n++; });
    });
    return n;
  }

  function slotCard(profile, i) {
    if (!profile) {
      return h('div', { class: 'card slot' }, [
        h('div', { class: 'slot-head' }, [
          h('div', { class: 'slot-face' }, '➕'),
          h('div', null, [h('div', { class: 'slot-name' }, '빈 칸 ' + (i + 1)), h('div', { class: 'small' }, '새 캐릭터를 만들어요')])
        ]),
        SP.ui.button('새 캐릭터 만들기', function () { SP.router.go('creator', { slot: i }); }, { block: true })
      ]);
    }

    var armed = armedDelete === i;
    return h('div', { class: 'card slot' }, [
      h('div', { class: 'slot-head' }, [
        SP.ui.art(SP.avatar.svg(profile.avatar, { size: 84, crop: 'head', still: true }), 'slot-art'),
        h('div', null, [
          h('div', { class: 'slot-name' }, profile.name),
          h('div', { class: 'small' }, '⭐ ' + countStars(profile) + ' · 🪙 ' + profile.coins)
        ])
      ]),
      h('div', { class: 'row' }, [
        SP.ui.button('이 프로필로 여행', function () {
          armedDelete = -1;
          SP.state.setActive(i);
          SP.router.reset(profile.lastScreen && SP.screens[profile.lastScreen.name] ? profile.lastScreen.name : 'map',
            profile.lastScreen && SP.screens[profile.lastScreen.name] ? profile.lastScreen.params : {});
        }),
        SP.ui.button(armed ? '정말 지울까요?' : '지우기', function () {
          if (!armed) { armedDelete = i; SP.router.refresh(); return; }
          armedDelete = -1;
          SP.state.deleteProfile(i);
          SP.router.refresh();
        }, { light: !armed, danger: armed })
      ])
    ]);
  }

  SP.screens.profiles = {
    parent: 'title',

    render: function () {
      var profiles = SP.state.root().profiles;
      var kids = [
        h('div', { class: 'topbar' }, [SP.ui.backButton(), h('h2', null, '프로필 고르기')]),
        h('p', { class: 'sub' }, '칸은 3개예요. 형제자매가 같이 써도 돼요.')
      ];
      for (var i = 0; i < profiles.length; i++) kids.push(slotCard(profiles[i], i));
      return h('div', { class: 'stack' }, kids);
    },

    onLeave: function () {
      if (!SP.router.isRefreshing()) armedDelete = -1;   // 다른 화면으로 가면 "정말 지울까요?" 해제
    }
  };
})(window.SP);
