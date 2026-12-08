/* 공항 수학 할인 문제 만들기 (기술노트 11-7)
 * - 계산: 코드가 무작위로 만든다 (초2~3 범위)
 * - 문장제: SP_CONTENT.math.wordTemplates 에 숫자를 넣는다 (a → b → c 순서로 뽑기)
 * - 사고력: SP_CONTENT.math.reasoning (같은 도시 우선, 3지선다)
 * 문장은 콘텐츠 파일의 것을 그대로 쓰고, 코드는 데이터 구조(vars, answer 식)만 다룬다.
 */
(function (SP) {
  'use strict';

  function rnd(n) { return SP.rng.randInt(n); }
  function between(lo, hi, step) {            // lo~hi 사이 step 간격의 값 하나
    step = step || 1;
    var n = Math.floor((hi - lo) / step);
    if (n < 0) return lo;
    return lo + rnd(n + 1) * step;
  }

  /* 아주 작은 식 계산기: 변수, 숫자, + - * (곱셈 먼저). eval은 쓰지 않는다 */
  function evalExpr(src, vars) {
    var toks = [], i = 0, s = String(src);
    while (i < s.length) {
      var ch = s.charAt(i);
      if (ch === ' ') { i++; continue; }
      if (/[0-9]/.test(ch)) { var j = i; while (j < s.length && /[0-9]/.test(s.charAt(j))) j++; toks.push(Number(s.slice(i, j))); i = j; continue; }
      if (/[a-z]/i.test(ch)) { var k = i; while (k < s.length && /[a-z0-9_]/i.test(s.charAt(k))) k++; var name = s.slice(i, k); toks.push(vars[name]); i = k; continue; }
      toks.push(ch); i++;
    }
    var pos = 0;
    function term() {
      var v = toks[pos++];
      while (toks[pos] === '*') { pos++; v = v * toks[pos++]; }
      return v;
    }
    var val = term();
    while (pos < toks.length) {
      var op = toks[pos++];
      var t = term();
      val = op === '+' ? val + t : val - t;
    }
    return val;
  }

  function fillText(text, vars, ans) {
    return String(text).replace(/\{(\w+)\}/g, function (m, k) {
      if (k === 'ans') return String(ans);
      return vars[k] !== undefined ? String(vars[k]) : m;
    });
  }

  // 문장제 한 문제. template을 주지 않으면 무작위
  function makeWord(template) {
    var list = SP.content.math().wordTemplates;
    var t = template || list[rnd(list.length)];
    var vars = {};
    ['a', 'b', 'c', 'd'].forEach(function (name) {
      var def = t.vars && t.vars[name];
      if (!def) return;
      var lo = typeof def[0] === 'string' ? evalExpr(def[0], vars) : def[0];
      var hi = typeof def[1] === 'string' ? evalExpr(def[1], vars) : def[1];
      vars[name] = between(lo, hi, def[2]);
    });
    var ans = evalExpr(t.answer, vars);
    return { mode: 'word', tid: t.id, q: fillText(t.text, vars, ans), answer: ans, explain: fillText(t.explain, vars, ans), vars: vars };
  }

  // 계산 한 문제: 두 자리 ± 두 자리(받아올림·내림 포함) / 구구단 (세 자리는 초2에게 어려워서 뺌)
  function makeCalc() {
    var kind = rnd(3), a, b, ans, expr;
    if (kind === 0) { a = between(10, 99); b = between(10, 99); ans = a + b; expr = a + ' + ' + b; }
    else if (kind === 1) { a = between(10, 99); b = between(10, a); ans = a - b; expr = a + ' - ' + b; }
    else { a = between(2, 9); b = between(2, 9); ans = a * b; expr = a + ' × ' + b; }
    return { mode: 'calc', q: expr + ' = ?', answer: ans, explain: expr + ' = ' + ans };
  }

  // 사고력: 같은 도시 문제 중 아직 안 낸 것 우선 → 같은 도시 → 다른 도시
  function makeReasoning(cityId, seen) {
    var list = SP.content.math().reasoning;
    seen = seen || [];
    var same = list.filter(function (r) { return r.city === cityId; });
    var fresh = same.filter(function (r) { return seen.indexOf(r.id) < 0; });
    var pool = fresh.length ? fresh : (same.length ? same : list);
    var r = pool[rnd(pool.length)];
    return { mode: 'reasoning', rid: r.id, q: r.q, order: SP.rng.shuffle([0, 1, 2]), explain: r.explain };
  }

  function make(mode, cityId, seen) {
    if (mode === 'calc') return makeCalc();
    if (mode === 'word') return makeWord();
    return makeReasoning(cityId, seen);
  }

  SP.mathq = { evalExpr: evalExpr, makeWord: makeWord, makeCalc: makeCalc, makeReasoning: makeReasoning, make: make, fillText: fillText };
})(window.SP);
