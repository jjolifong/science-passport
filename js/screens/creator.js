/* 캐릭터 만들기
 * 만드는 중인 캐릭터(draft)는 메모리에만 둔다. "여권 만들기"를 눌러야 프로필로 저장된다.
 * 뒤로 가면 저장 없이 프로필 선택으로 돌아간다.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;
  var A = SP.avatar;
  var NAME_MAX = 8;

  var TABS = [
    { id: 'skin', label: '🎨 피부' },
    { id: 'hair', label: '💇 머리' },
    { id: 'face', label: '🙂 얼굴' },
    { id: 'clothes', label: '👕 옷' }
  ];

  var draft = null;      // { slot, avatar, edit }
  var tab = 'skin';
  var creating = false;
  var preview = null, tabsEl = null, panelEl = null, nameInput = null;

  // 이름은 8글자까지 (이모지 한 개를 한 글자로 센다)
  function limitName(s) { return Array.from(s).slice(0, NAME_MAX).join(''); }

  function firstEmptySlot() {
    var ps = SP.state.root().profiles;
    for (var i = 0; i < ps.length; i++) if (!ps[i]) return i;
    return -1;
  }

  function drawPreview() {
    preview.innerHTML = A.svg(draft.avatar, { size: 150, pose: 'idle' });
  }

  function set(key, value) {
    draft.avatar[key] = value;
    drawPreview();
    drawPanel();
  }

  /* ---- 선택 버튼들 ---- */
  function chip(color, selected, label, onClick) {
    return h('button', {
      type: 'button',
      class: 'chip' + (selected ? ' sel' : ''),
      style: 'background:' + color,
      'aria-label': label + (selected ? ' (선택됨)' : ''),
      'aria-pressed': selected ? 'true' : 'false',
      onclick: onClick
    }, selected ? '✓' : '');
  }

  function chipRow(title, colors, current, key, namePrefix) {
    return h('div', { class: 'opt-group' }, [
      h('div', { class: 'opt-title' }, title),
      h('div', { class: 'chip-row' }, colors.map(function (c, i) {
        return chip(c, i === current, namePrefix + ' ' + (i + 1), function () { set(key, i); });
      }))
    ]);
  }

  // 머리 모양·눈·입: 작은 얼굴 그림 + 이름
  function optButton(label, selected, previewAvatar, onClick) {
    return h('button', {
      type: 'button',
      class: 'opt' + (selected ? ' sel' : ''),
      'aria-pressed': selected ? 'true' : 'false',
      onclick: onClick
    }, [SP.ui.art(A.svg(previewAvatar, { size: 64, crop: 'head', still: true })), h('span', null, (selected ? '✓ ' : '') + label)]);
  }

  function optGrid(title, list, currentId, key) {
    return h('div', { class: 'opt-group' }, [
      h('div', { class: 'opt-title' }, title),
      h('div', { class: 'opt-grid' }, list.map(function (it) {
        var pv = Object.assign({}, draft.avatar);
        pv[key] = it.id;
        return optButton(it.name, it.id === currentId, pv, function () { set(key, it.id); });
      }))
    ]);
  }

  function drawPanel() {
    var av = draft.avatar;
    var kids;
    if (tab === 'skin') {
      kids = [chipRow('피부색', A.SKIN, av.skin, 'skin', '피부색')];
    } else if (tab === 'hair') {
      kids = [optGrid('머리 모양', A.HAIRS, av.hair, 'hair'), chipRow('머리색', A.HAIR_COLOR, av.hairColor, 'hairColor', '머리색')];
    } else if (tab === 'face') {
      kids = [optGrid('눈', A.EYES, av.eyes, 'eyes'), optGrid('입', A.MOUTHS, av.mouth, 'mouth')];
    } else {
      kids = [chipRow('윗옷 색', A.CLOTH, av.top, 'top', '윗옷 색'), chipRow('바지 색', A.CLOTH, av.bottom, 'bottom', '바지 색')];
    }
    panelEl.innerHTML = '';
    kids.forEach(function (k) { panelEl.appendChild(k); });
    drawTabs();
  }

  function drawTabs() {
    tabsEl.innerHTML = '';
    TABS.forEach(function (t) {
      tabsEl.appendChild(h('button', {
        type: 'button',
        class: 'tab' + (t.id === tab ? ' sel' : ''),
        'aria-pressed': t.id === tab ? 'true' : 'false',
        onclick: function () { tab = t.id; drawPanel(); }
      }, t.label));
    });
  }

  function create() {
    if (creating) return;      // 두 번 눌림 방지
    creating = true;
    var name = limitName(nameInput.value).trim() || '탐험가';
    if (draft.edit) {      // 가방에서 모습 바꾸기: 진행은 그대로, 이름·모습만 바꿈
      SP.state.update(function (p) { p.name = name; p.avatar = draft.avatar; }, { immediate: true });
      SP.router.reset('bag');
      return;
    }
    SP.state.createProfile(draft.slot, name, draft.avatar);
    SP.state.setActive(draft.slot);
    SP.router.reset('passportIssue');
  }

  SP.screens.creator = {
    parent: function (params) { return params && params.edit ? { name: 'bag', params: {} } : { name: 'profiles', params: {} }; },

    render: function (params) {
      var editing = !!params.edit && !!SP.state.get();
      var slot = typeof params.slot === 'number' ? params.slot : firstEmptySlot();
      if (!editing && (slot < 0 || SP.state.root().profiles[slot])) {
        setTimeout(function () { SP.router.reset('profiles'); }, 0);
        return h('div', null, '빈 칸이 없어요…');
      }
      draft = { slot: slot, avatar: editing ? JSON.parse(JSON.stringify(SP.state.get().avatar)) : A.defaults(), edit: editing };
      tab = 'skin';
      creating = false;

      preview = h('div', { class: 'preview-art' });
      tabsEl = h('div', { class: 'tabs' });
      panelEl = h('div', { class: 'panel stack' });

      nameInput = h('input', {
        type: 'text',
        class: 'name-input',
        placeholder: '이름 (1~8자, 비우면 탐험가)',
        value: editing ? SP.state.get().name : null,
        autocomplete: 'off',
        'aria-label': '이름'
      });
      var composing = false;
      nameInput.addEventListener('compositionstart', function () { composing = true; });
      nameInput.addEventListener('compositionend', function () { composing = false; nameInput.value = limitName(nameInput.value); });
      nameInput.addEventListener('input', function () {
        if (!composing && Array.from(nameInput.value).length > NAME_MAX) nameInput.value = limitName(nameInput.value);
      });

      var root = h('div', { class: 'stack' }, [
        h('div', { class: 'topbar' }, [SP.ui.backButton(), h('h2', null, '캐릭터 만들기'), h('span')]),
        h('div', { class: 'preview-box' }, [preview]),
        nameInput,
        tabsEl,
        panelEl,
        h('div', { class: 'row' }, [
          SP.ui.button('🎲 랜덤', function () { var eq = draft.avatar.equipped; draft.avatar = A.random(); draft.avatar.equipped = eq; drawPreview(); drawPanel(); }, { light: true }),
          SP.ui.button(editing ? '저장하기 ✔' : '여권 만들기 ✈️', create)
        ])
      ]);
      drawPreview();
      drawPanel();
      return root;
    }
  };
})(window.SP);
