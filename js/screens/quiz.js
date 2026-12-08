/* 퀴즈 화면 — 문제 → (정답·설명·보상) 결과까지 한 화면에서.
 * params: { kind, cityId, qid, menuIndex?, step? }
 *   kind: 'tutorial' | 'restaurant'(맞춤법) | 'landmark' | 'event' | 'job'(현지 아르바이트) | 'parttime'(긴급)
 * 새로고침하면 그 장소의 입구 화면으로 돌아간다(entry). 채점 결과는 이미 저장돼 있어서 이중 지급·차감이 없다.
 * 사건: 첫 오답 → 힌트 + "다시 생각해 보기"(10코인, 모자라면 무료) → 보기 순서를 바꿔 재도전 → 두 번째 오답이면 정답 공개.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  function placeEntry(params) {
    var c = { cityId: params.cityId };
    switch (params.kind) {
      case 'restaurant': return { name: 'restaurant', params: c };
      case 'landmark':   return { name: 'landmark', params: c };
      case 'event':      return { name: 'event', params: c };
      case 'job':        return { name: 'job', params: c };
      case 'parttime':   return { name: 'partTime', params: c };
      default:           return { name: 'airport', params: c };   // tutorial
    }
  }

  // 말하는 사람·장소 아이콘 줄
  function speaker(params, city, q) {
    var icon = '❓', who = '', sub = '';
    if (params.kind === 'tutorial') { icon = '👮'; who = '출국 심사대'; sub = '여권을 보여 주세요!'; }
    else if (params.kind === 'restaurant') {
      var m = city.restaurant.menu[params.menuIndex], pr = SP.content.economy().restaurant[m.tier].price;
      icon = city.restaurant.host.emoji; who = city.restaurant.host.name; sub = m.emoji + ' ' + m.name + (pr > 0 ? ' · 틀리면 🪙' + pr : ' · 틀려도 공짜 메뉴');
    } else if (params.kind === 'landmark') {
      var n = city.landmark.questions.indexOf(params.qid) + 1;
      icon = city.landmark.emoji; who = city.landmark.name; sub = '관찰 미션 ' + n + '/' + city.landmark.questions.length;
    } else if (params.kind === 'event') {
      icon = city.event.host.emoji; who = city.event.host.name; sub = '사건 ' + (params.step + 1) + '/' + city.event.steps.length;
    } else if (params.kind === 'job') {
      var cs = SP.progress.cityState(params.cityId);
      icon = city.job.emoji; who = city.job.name; sub = '근무 중 · ' + Math.min(cs.jobQueue.length, cs.jobIndex + 1) + '/' + cs.jobQueue.length + '번째 문제';
    } else if (params.kind === 'parttime') { icon = '💼'; who = '긴급 아르바이트'; sub = '맞히면 코인을 벌어요'; }
    return h('div', { class: 'speaker' }, [
      h('span', { class: 'speaker-icon' }, icon),
      h('div', null, [h('strong', null, who), h('div', { class: 'small' }, sub)])
    ]);
  }

  // 두 글자열을 글자 단위로 비교 (LCS). 서로 다른 글자 자리는 true 로 표시해 돌려준다
  function diffMasks(a, b) {
    var n = a.length, m = b.length, i, j, L = [];
    for (i = 0; i <= n; i++) { L.push([]); for (j = 0; j <= m; j++) L[i].push(0); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--)
      L[i][j] = a.charAt(i) === b.charAt(j) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var ma = [], mb = [];
    for (i = 0; i < n; i++) ma.push(true);
    for (j = 0; j < m; j++) mb.push(true);
    i = 0; j = 0;
    while (i < n && j < m) {
      if (a.charAt(i) === b.charAt(j)) { ma[i] = false; mb[j] = false; i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
    }
    return { a: ma, b: mb };
  }
  function diffSpans(text, mask, cls) {
    var out = [], cur = '', curBad = null;
    for (var k = 0; k < text.length; k++) {
      var bad = !!mask[k] && text.charAt(k) !== ' ';
      if (curBad === null || bad === curBad) { cur += text.charAt(k); curBad = bad; }
      else { out.push(h('span', { class: curBad ? (cls || 'diff') : null }, cur)); cur = text.charAt(k); curBad = bad; }
    }
    if (cur) out.push(h('span', { class: curBad ? (cls || 'diff') : null }, cur));
    return out;
  }

  // 맞았을 때: 헷갈리기 쉬운 글자(틀린 보기들과 다른 자리)를 모은 마스크. medium은 낱말 자리를 문장 안으로 옮긴다
  function confusingMask(q) {
    var right = q.choices[q.answer], text = q.correct, mask = [], i;
    for (i = 0; i < text.length; i++) mask.push(false);
    var off = q.sentence ? text.indexOf(right) : 0;
    if (off < 0) return mask;
    q.choices.forEach(function (w, idx) {
      if (idx === q.answer) return;
      var m = diffMasks(right, w).a;
      for (var k = 0; k < m.length; k++) if (m[k]) mask[off + k] = true;
    });
    return mask;
  }

  // 맞춤법 문제 본문: medium은 ( )를 빈칸 상자로
  function spellingQuestion(q) {
    var kids = [h('p', { class: 'question' }, q.q)];
    if (q.sentence) {
      var parts = String(q.sentence).split('( )');
      var line = [];
      parts.forEach(function (t, idx) {
        line.push(t);
        if (idx < parts.length - 1) line.push(h('span', { class: 'blank-box', 'data-blank': '' }, '\u00a0\u00a0\u00a0'));
      });
      kids.push(h('p', { class: 'sentence-q' }, line));
    }
    return kids;
  }

  SP.screens.quiz = {
    persist: true,
    entry: placeEntry,
    parent: placeEntry,

    render: function (params0) {
      var p = SP.state.get();
      if (!p) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '문제를 찾는 중…');
      }
      // 풀던 문제가 있으면 어디서 들어왔든 그 문제를 이어서 푼다 (새로고침·나갔다 오기로 문제 바꾸기 방지)
      var pend = p.pending && SP.quiz.lookup(p.pending.kind, p.pending.qid) ? p.pending : null;
      if (p.pending && !pend) SP.quiz.savePending(null);
      var params = params0;
      var diverged = false;
      if (pend) {
        diverged = pend.kind !== params0.kind || pend.cityId !== params0.cityId;
        params = { kind: pend.kind, cityId: pend.cityId, qid: pend.qid, menuIndex: pend.menuIndex, tier: pend.tier, step: pend.step };
      }
      var q = SP.quiz.lookup(params.kind, params.qid);
      var city = params.cityId ? SP.content.getCity(params.cityId) : null;
      if (!q) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '문제를 찾는 중…');
      }
      var kind = params.kind;
      var root = h('div', { class: 'stack' });

      // 사건: 새로고침 뒤 다시 들어왔을 때 이미 한 번 틀렸으면 2번째 시도에서 시작
      var attempt = 1, stage = 'ask';
      if (kind === 'event') {
        var cs0 = SP.progress.cityState(params.cityId);
        if (cs0.eventTries[params.step] >= 1) { attempt = 2; stage = cs0.eventPaid[params.step] ? 'ask' : 'hint'; }
      }
      var pres, hidden = [];
      if (pend) {
        pres = Object.assign({}, q, { order: pend.order.slice() });
        hidden = (pend.hidden || []).slice();
        if (pend.attempt) attempt = pend.attempt;
        stage = 'ask';
      } else {
        pres = SP.quiz.present(q);
      }
      var picked = null;     // 고른 화면 번호
      var pickedText = null; // 고른 보기 글자 (맞춤법 비교용)
      var out = null;
      var locked = false;

      function store() {     // 문제를 보여주는 순간 저장
        SP.quiz.savePending({ kind: kind, cityId: params.cityId, qid: q.id, menuIndex: params.menuIndex, tier: params.tier, step: params.step,
          order: pres.order.slice(), hidden: hidden.slice(), attempt: attempt });
      }
      if (stage === 'ask' && !pend) store();

      function eventRetryCost() {
        var cost = SP.content.economy().eventRetryCost;
        return SP.state.get().coins >= cost ? cost : 0;
      }

      function choiceButtons() {
        var box = h('div', { class: 'choices stack' });
        pres.order.forEach(function (orig, i) {
          var cls = 'btn choice';
          var badge = null;
          if (stage === 'result') {
            if (orig === pres.answer) { cls += ' right'; badge = i === picked ? '내 답 · 정답' : '정답'; }
            else if (i === picked) { cls += ' wrong'; badge = '내 답'; }
            else cls += ' dim';
          }
          if (hidden.indexOf(i) >= 0) cls += ' gone';
          var b = h('button', { type: 'button', class: cls, 'data-i': i, onclick: function () { choose(i); } },
            [h('span', { class: 'ctext' }, pres.choices[orig]), badge ? h('span', { class: 'badge' }, badge) : null]);
          if (stage === 'result' || hidden.indexOf(i) >= 0) b.disabled = true;
          box.appendChild(b);
        });
        return box;
      }

      function choose(i) {
        if (locked || stage !== 'ask' || hidden.indexOf(i) >= 0) return;   // 두 번 눌림 방지
        locked = true;
        picked = i;
        var correct = SP.quiz.grade(pres, i);
        if (kind === 'restaurant') {
          out = SP.quiz.submitSpelling({ cityId: params.cityId, qid: q.id, tier: params.tier, correct: correct });
          pickedText = pres.choices[pres.order[i]];
        } else {
          out = SP.quiz.submit({ kind: kind, cityId: params.cityId, qid: q.id, correct: correct, attempt: attempt, step: params.step });
        }
        SP.audio.play(correct ? 'correct' : 'wrong');
        if (out.earned || out.comboBonus) setTimeout(function () { SP.audio.play('coin'); }, 250);
        if (out.stamped) setTimeout(function () { SP.audio.play('stamp'); }, 500);
        stage = out.retry ? 'hint' : 'result';
        locked = false;
        draw();
      }

      function useTip() {
        var t = SP.quiz.tipTarget(pres, hidden);
        if (t === null) return;
        var next = hidden.concat([t]);
        if (!SP.quiz.useTip(next)) return;
        hidden = next;
        draw();
      }

      function tipButton() {
        var ox = pres.type === 'ox';
        var n = SP.state.get().tips;
        var b = SP.ui.button(ox ? '📜 쪽지는 보기가 3개일 때만 써요' : '📜 가이드 쪽지 쓰기 (' + n + '장)', useTip, { block: true, light: true, small: true });
        if (ox || n < 1 || hidden.length >= 1) b.disabled = true;
        b.id = 'tip-btn';
        return b;
      }

      function rewardLines() {
        var lines = [];
        if (kind === 'tutorial') return lines;
        if (kind === 'restaurant') {
          var menu = city.restaurant.menu[params.menuIndex];
          if (out.correct) lines.push(['good', '🍽️ 공짜로 맛있게 먹었어요! ' + menu.emoji]);
          else lines.push(['bad', '💸 메뉴값 -' + out.paid + ' 🪙 (그래도 맛있게 먹었어요)']);
          lines.push(['good', '🍙 배가 든든해졌어요!']);
          if (out.badge) lines.push(['good', '🏅 맞춤법 배지 획득! (정답 ' + out.badge + '개)']);
        }
        if (kind === 'job') {
          var jcs = SP.progress.cityState(params.cityId);
          if (!out.correct) lines.push(['plain', '틀려도 괜찮아요. 다음 문제로!']);
          if (out.jobFinished) lines.push(['good', '⛏️ 근무 끝! ' + jcs.jobQueue.length + '문제 중 ' + jcs.jobCorrect + '개 맞혔어요']);
          var base = out.earned - (out.jobBonus || 0);
          if (base > 0) lines.push(['good', '🪙 +' + base + ' (정답)' + (out.hungerHalf ? ' · 배가 고파서 코인 절반' : '')]);
          if (out.jobPerfect) lines.push(['combo', '🌟 만점 보너스 🪙 +' + out.jobBonus + ' 그리고 ⭐ 별!' + (out.hungerHalf ? ' (절반)' : '')]);
        }
        if (out.hungerHalf) lines.push(['plain', '🍙 배가 고파서 코인 절반! 식당에서 든든하게 먹고 오세요!']);
        if (out.earned > 0 && kind !== 'job' && !(kind === 'event' && out.item)) lines.push(['good', '🪙 +' + out.earned + (out.hungerHalf ? ' (절반)' : '')]);
        if (kind === 'event' && out.item) lines.push(['good', '🪙 +' + out.earned + ' 그리고 🎁 ' + out.item.emoji + ' ' + out.item.name + '!']);
        if (kind === 'event' && !out.item && attempt === 2 && !out.correct) lines.push(['plain', '괜찮아요, 다음 장면으로 넘어가요!']);
        if (kind === 'landmark' && !out.correct) lines.push(['plain', '이 미션은 다시 도전에서 별을 채울 수 있어요.']);
        if (kind === 'parttime' && !out.correct) lines.push(['plain', '틀려도 깎이지 않아요. 다음 문제로!']);
        if (out.comboBonus) lines.push(['combo', '🔥 ' + out.combo + '연속 정답! 🪙 +' + out.comboBonus + (out.tipGained ? ' 그리고 📜 쪽지 +1' : '')]);
        else if (out.combo >= 2) lines.push(['combo', '🔥 ' + out.combo + '연속 정답!']);
        if (out.newCard) lines.push(['good', '📖 새 도감 카드: ' + out.newCard.emoji + ' ' + out.newCard.name]);
        return lines;
      }

      function resultBlock() {
        var kids = [];
        var right = out.correct;
        kids.push(h('div', { class: 'result-head' }, [
          SP.ui.art(SP.avatar.svg(p.avatar, { size: 110, pose: right ? 'cheer' : 'sad' })),
          h('div', { class: 'result ' + (right ? 'ok' : 'bad') }, right ? '⭕ 정답이에요!' : '❌ 아쉬워요!')
        ]));
        if (kind === 'restaurant') {
          var good = q.correct;
          if (!right) {
            var mine = q.sentence ? String(q.sentence).replace('( )', pickedText) : pickedText;
            var dm = diffMasks(mine, good);
            kids.push(h('div', { class: 'small' }, '내가 고른 것'));
            kids.push(h('div', { class: 'diff-line', 'data-mine': '' }, diffSpans(mine, dm.a)));
            kids.push(h('div', { class: 'small' }, '바른 글자'));
            kids.push(h('div', { class: 'correct-big', 'data-correct': '' }, diffSpans(good, dm.b)));
          } else {
            kids.push(h('div', { class: 'small' }, '바른 글자 (색깔 글자가 헷갈리기 쉬운 부분이에요)'));
            kids.push(h('div', { class: 'correct-big', 'data-correct': '' }, diffSpans(good, confusingMask(q), 'hl')));
          }
        } else if (!right) kids.push(h('p', null, '정답: ' + pres.choices[pres.answer]));
        kids.push(h('p', { class: 'explain' }, q.explain));
        rewardLines().forEach(function (l) { kids.push(h('div', { class: 'reward ' + l[0] }, l[1])); });
        if (out.photo) kids.push(h('div', { class: 'photo-flash' }, '📸 찰칵! 여행 앨범에 사진이 저장됐어요'));
        if (out.stamped) kids.push(h('div', { class: 'stamp-big' }, out.stamped === '출국' ? '출국' : out.stamped + ' 도장'));
        var vid = q.videoId && SP.content.getVideo(q.videoId);
        if (vid) {
          kids.push(h('a', { class: 'video-link', href: vid.url, target: '_blank', rel: 'noopener' }, '▶ 영상에서 더 보기'));
        }
        // 현지 아르바이트: 결과 → 다음 문제로 바로 (입구로 돌아가지 않는다). 마지막 문제 뒤에만 입구(근무 끝 카드)로
        var jobNext = null;
        if (kind === 'job' && !out.jobFinished) {
          var jc = SP.progress.cityState(params.cityId);
          if (jc.jobQueue[jc.jobIndex]) jobNext = jc.jobQueue[jc.jobIndex];
        }
        var nextBtn = SP.ui.button(kind === 'tutorial' ? '출국 도장 받았어요! ➜' : (jobNext ? '다음 문제 ➜' : (kind === 'job' ? '근무 마치기 ➜' : '다음 ➜')), function () {
          if (jobNext) {
            if (diverged) SP.router.reset('job', { cityId: params.cityId }); else SP.router.back();
            SP.router.go('quiz', { kind: 'job', cityId: params.cityId, qid: jobNext });
            return;
          }
          if (diverged) { var pe = placeEntry(params); SP.router.reset(pe.name, pe.params); } else SP.router.back();
        }, { block: true, big: true });
        nextBtn.id = 'next-btn';
        kids.push(nextBtn);
        return h('div', { class: 'stack result-box' }, kids);
      }

      function hintBlock() {
        var cost = eventRetryCost();
        return h('div', { class: 'stack' }, [
          h('div', { class: 'result bad small' }, picked !== null ? '❌ 아쉬워요! 다시 생각해 볼까요?' : '다시 생각해 볼까요?'),
          h('div', { class: 'explain hint' }, '💡 힌트: ' + q.hint),
          SP.ui.button('다시 생각해 보기 ' + (cost ? '(🪙 ' + cost + ')' : '(무료)'), function () {
            if (locked) return;
            locked = true;
            var paid = SP.quiz.payRetry(params.cityId, params.step);
            if (paid) SP.ui.toast('🪙 -' + paid);
            pres = SP.quiz.present(q);        // 같은 문제, 보기 순서만 바꿔서
            hidden = []; picked = null; attempt = 2; stage = 'ask';
            store();
            locked = false;
            draw();
          }, { block: true, big: true })
        ]);
      }

      function draw() {
        root.innerHTML = '';
        root.appendChild(SP.ui.statusBar());
        root.appendChild(speaker(params, city, q));
        if (kind === 'restaurant') spellingQuestion(q).forEach(function (n) { root.appendChild(n); });
        else root.appendChild(h('p', { class: 'question' }, q.q));
        if (stage === 'hint') {
          root.appendChild(hintBlock());
        } else {
          root.appendChild(choiceButtons());
          if (stage === 'ask') root.appendChild(tipButton());
          else root.appendChild(resultBlock());
        }
      }

      draw();
      return root;
    }
  };
})(window.SP);
