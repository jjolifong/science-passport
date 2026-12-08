/* 공항 수학 할인 (v1.2) — 계산·문장제는 화면 숫자 패드로 답을 쓰고, 사고력은 3지선다.
 * 문제는 낼 때 저장돼서(p.discount) 새로고침해도 같은 문제다. 콤보·정답률·배고픔·오답노트에는 영향이 없다.
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  var MODE_NAME = { calc: '🧮 계산 문제', word: '📖 문장 문제', reasoning: '💡 생각 문제' };

  SP.screens.discount = {
    persist: true,
    entry: function (params) { return { name: 'airport', params: { cityId: params.cityId } }; },
    parent: function (params) { return { name: 'airport', params: { cityId: params.cityId } }; },

    render: function (params) {
      var p = SP.state.get();
      var d = p && p.discount;
      if (!p || !d) {
        setTimeout(function () { SP.router.reset('airport', { cityId: params.cityId }); }, 0);
        return h('div', null, '문제를 찾는 중…');
      }
      var root = h('div', { class: 'stack' });
      var typed = '';
      var result = null;
      var locked = false;

      function toAirport() { SP.router.reset('airport', { cityId: d.cityId }); }

      function numpad(display) {
        var pad = h('div', { class: 'numpad' });
        function key(label, fn, cls) {
          var b = SP.ui.button(label, fn, { light: !cls, big: true });
          b.setAttribute('data-key', label);
          pad.appendChild(b);
        }
        [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (n) {
          key(String(n), function () { if (typed.length < 5) { typed = typed === '0' ? String(n) : typed + n; display.textContent = typed; } });
        });
        key('⌫', function () { typed = typed.slice(0, -1); display.textContent = typed; });
        key('0', function () { if (typed.length < 5 && typed !== '0') { typed += '0'; display.textContent = typed; } });
        key('확인', function () {
          if (locked || typed === '') return;
          locked = true;
          result = SP.economy.gradeDiscount(Number(typed));
          SP.audio.play(result.correct ? 'correct' : 'wrong');
          draw();
        }, true);
        return pad;
      }

      function resultBlock() {
        var r = result, kids = [];
        kids.push(h('div', { class: 'result-head' }, [
          SP.ui.art(SP.avatar.svg(p.avatar, { size: 100, pose: r.correct ? 'cheer' : 'sad' })),
          h('div', { class: 'result ' + (r.correct ? 'ok' : 'bad') }, r.correct ? '⭕ 정답이에요!' : '❌ 아쉬워요!')
        ]));
        if (r.correct) kids.push(h('div', { class: 'reward good', 'data-discount-result': 'ok' }, '🎫 표값이 🪙 ' + r.price + ' → 🪙 ' + r.newPrice + ' 으로 깎였어요!'));
        else kids.push(h('div', { class: 'reward plain', 'data-discount-result': 'no' }, '괜찮아요! 표값은 그대로 🪙 ' + r.price + ' 이에요.'));
        kids.push(h('div', { class: 'correct-line', 'data-correct-answer': '' }, '✅ 정답: ' + r.answerText));
        kids.push(h('p', { class: 'explain' }, r.explain));
        kids.push(SP.ui.button('✈️ 공항으로', toAirport, { block: true, big: true }));
        return h('div', { class: 'stack result-box' }, kids);
      }

      function draw() {
        root.innerHTML = '';
        root.appendChild(SP.ui.statusBar());
        root.appendChild(h('div', { class: 'speaker' }, [
          h('span', { class: 'speaker-icon' }, '🧮'),
          h('div', null, [h('strong', null, '할인 도전 · ' + MODE_NAME[d.mode]), h('div', { class: 'small' }, '맞히면 🪙 ' + d.price + ' → 🪙 ' + SP.economy.discountedPrice(d.price, d.mode))])
        ]));
        root.appendChild(h('p', { class: 'question' }, d.q));
        if (result) { root.appendChild(resultBlock()); return; }
        if (d.mode === 'reasoning') {
          var rq = SP.content.reasoningById(d.rid);
          var box = h('div', { class: 'choices stack' });
          d.order.forEach(function (orig, i) {
            box.appendChild(h('button', { type: 'button', class: 'btn choice', 'data-i': i, onclick: function () {
              if (locked) return;
              locked = true;
              result = SP.economy.gradeDiscount(i);
              SP.audio.play(result.correct ? 'correct' : 'wrong');
              draw();
            } }, [h('span', { class: 'ctext' }, rq.choices[orig])]));
          });
          root.appendChild(box);
        } else {
          var display = h('div', { class: 'numdisplay', 'data-display': '' }, typed);
          root.appendChild(display);
          root.appendChild(numpad(display));
        }
      }

      draw();
      return root;
    }
  };
})(window.SP);
