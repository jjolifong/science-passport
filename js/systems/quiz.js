/* 퀴즈 엔진 — 문제 고르기, 보기 섞기, 채점, 쪽지, 그리고 채점 뒤의 모든 변화(기술노트 4-3)
 *
 * kind: 'tutorial' | 'restaurant' | 'landmark' | 'event' | 'parttime'
 * submit() 은 코인·콤보·오답노트·카드·도장·별을 "한 번의 즉시 저장"으로 처리한다
 * (새로고침해도 이중 지급·이중 차감이 없게).
 */
(function (SP) {
  'use strict';

  var RECENT_MAX = 8;
  var COMBO_KINDS = { landmark: true, event: true, job: true };

  // 풀에서 하나 고르기 (직전 문제는 항상 제외)
  function pickFromPool(pool, recent) {
    var last = recent[0];
    var fresh = pool.filter(function (id) { return recent.indexOf(id) < 0; });
    var fallback = pool.filter(function (id) { return id !== last; });
    return SP.rng.randomOf(fresh.length ? fresh : (fallback.length ? fallback : pool));
  }

  // 화면에 낼 문제: order[화면 번호] = 원래 보기 번호. OX는 섞지 않는다
  function present(q) {
    var order = q.type === 'ox' ? [0, 1] : SP.rng.shuffle([0, 1, 2]);
    return Object.assign({}, q, { order: order });
  }

  function grade(pres, screenIndex) {
    return pres.order[screenIndex] === pres.answer;
  }

  // 쪽지: 지울 오답의 화면 번호 하나 (OX는 null)
  function tipTarget(pres, alreadyHidden) {
    if (pres.type === 'ox') return null;
    var cand = [];
    for (var i = 0; i < pres.order.length; i++) {
      if (pres.order[i] !== pres.answer && alreadyHidden.indexOf(i) < 0) cand.push(i);
    }
    return cand.length ? SP.rng.randomOf(cand) : null;
  }

  function earn(p, n, replay, starving) {
    n = Math.max(0, Math.round(n));
    if (replay) n = Math.ceil(n * SP.content.economy().replayCoinRate);
    if (starving) n = Math.ceil(n * SP.content.economy().hunger.zeroCoinRate);
    p.coins += n;
    return n;
  }

  // 쪽지 1장 사용 (즉시 저장). 성공하면 true
  function spendTip() {
    var p = SP.state.get();
    if (!p || p.tips < 1) return false;
    SP.state.update(function (d) { d.tips -= 1; }, { immediate: true });
    return true;
  }

  // 사건 재도전 비용: 코인이 비용보다 적으면 무료. 실제로 낸 금액을 돌려줌 (같은 단계에서 두 번 내지 않음)
  function payRetry(cityId, step) {
    var paid = 0, cost = SP.content.economy().eventRetryCost;
    SP.state.update(function (p) {
      var cs = SP.progress.cityDraft(p, cityId);
      if (cs.eventPaid[step]) return;
      cs.eventPaid[step] = true;
      if (p.coins >= cost) { p.coins -= cost; paid = cost; }
    }, { immediate: true });
    return paid;
  }

  // 풀고 있는 문제 저장/조회 (문제를 보여주는 순간 저장, 채점하면 submit이 지움)
  function savePending(obj) {
    SP.state.update(function (p) { p.pending = obj; }, { immediate: true });
  }
  function pendingFor(kind, cityId) {
    var p = SP.state.get();
    var d = p && p.pending;
    return d && d.kind === kind && d.cityId === cityId && lookup(d.kind, d.qid) ? d : null;
  }
  // 쪽지 사용: 쪽지 한 장 + 지운 보기를 한 번에 저장
  function useTip(hidden) {
    var ok = false;
    SP.state.update(function (p) {
      if (p.tips < 1) return;
      p.tips -= 1;
      if (p.pending) p.pending.hidden = hidden.slice();
      ok = true;
    }, { immediate: true });
    return ok;
  }

  // 문제 찾기: 식당(맞춤법)은 spelling, 나머지는 과학 문제
  function lookup(kind, qid) {
    if (kind === 'restaurant') {
      var sp = SP.content.spellingById(qid);
      return sp ? Object.assign({ type: 'mc' }, sp) : null;
    }
    return SP.content.getQuestion(qid);
  }

  // 맞춤법 문제 고르기: 같은 도시·같은 난도 우선(최근 것 제외) → 없으면 다른 도시의 같은 난도
  function pickSpelling(cityId, level, recent) {
    recent = recent || [];
    var all = SP.content.spelling().filter(function (q) { return q.level === level; });
    var same = all.filter(function (q) { return q.city === cityId; });
    function ids(list) { return list.map(function (q) { return q.id; }); }
    var fresh = same.filter(function (q) { return recent.indexOf(q.id) < 0; });
    if (fresh.length) return SP.rng.randomOf(ids(fresh));
    var other = all.filter(function (q) { return q.city !== cityId && recent.indexOf(q.id) < 0; });
    if (other.length) return SP.rng.randomOf(ids(other));
    var any = all.filter(function (q) { return q.id !== recent[0]; });
    return SP.rng.randomOf(ids(any.length ? any : all));
  }

  // 콤보: 첫 시도 정답이면 +1, 틀리면 끊김. 보너스는 out에 기록
  function comboDraft(p, correct, out, eco, replay, starving) {
    if (correct) {
      p.combo++;
      if (p.combo > p.stats.bestCombo) p.stats.bestCombo = p.combo;
      if (p.combo % eco.comboEvery === 0) {
        out.comboBonus = earn(p, eco.comboBonus, replay, starving);
        if (p.tips < eco.maxTips) { p.tips++; out.tipGained = 1; }
      }
    } else {
      p.combo = 0;
    }
    out.combo = p.combo;
  }

  /* args: { kind, cityId, qid, correct, attempt, step }
   *   kind: 'tutorial' | 'landmark' | 'event' | 'job' | 'parttime'  (과학 문제)
   * 돌려주는 결과: { correct, earned, comboBonus, tipGained, combo, newCard, item, stamped, photo, retry, resolved,
   *                 hungerHalf, jobFinished, jobPerfect }
   */
  function submit(args) {
    var eco = SP.content.economy();
    var q = SP.content.getQuestion(args.qid);
    var city = args.cityId ? SP.content.getCity(args.cityId) : null;
    var kind = args.kind, correct = !!args.correct, attempt = args.attempt || 1;
    var out = { correct: correct, earned: 0, paid: 0, comboBonus: 0, tipGained: 0, combo: 0,
                newCard: null, item: null, stamped: null, photo: false, retry: false, resolved: true,
                hungerHalf: false, jobBonus: 0, jobFinished: false, jobPerfect: false, jobIndex: 0 };

    SP.state.update(function (p) {
      var replay = false, cs = null;
      if (city && city.landmark) { cs = SP.progress.cityDraft(p, city.id); replay = !!cs.isReplay; }
      var firstTry = attempt === 1;
      var science = kind !== 'tutorial';
      var starving = science && kind !== 'parttime' && p.hunger <= 0;   // 게이지 0 → 명소·사건·현지 아르바이트 코인 절반
      var coinsBefore = p.coins;

      p.pending = null;     // 채점하면 "풀던 문제"는 지운다 (채점과 같은 저장)

      // 통계(명소·사건·현지 아르바이트의 첫 시도만)·오답노트·최근 문제
      if (kind !== 'tutorial') {
        if (COMBO_KINDS[kind] && firstTry) { p.stats.answered++; if (correct) p.stats.correct++; }
        if (p.seen.indexOf(q.id) < 0) p.seen.push(q.id);
        p.recent = [q.id].concat(p.recent.filter(function (x) { return x !== q.id; })).slice(0, RECENT_MAX);
        var wi = p.wrongNotes.indexOf(q.id);
        if (correct) { if (wi >= 0) p.wrongNotes.splice(wi, 1); }
        else if (wi < 0) p.wrongNotes.push(q.id);
        SP.economy.hungerDownDraft(p, eco.hunger.perQuestion);      // 과학 문제 한 번 채점마다 배고파짐
      }

      // 콤보 (명소·사건·현지 아르바이트의 첫 시도만)
      if (COMBO_KINDS[kind] && firstTry) comboDraft(p, correct, out, eco, replay, starving);
      out.combo = (COMBO_KINDS[kind] && firstTry) ? p.combo : 0;

      // 도감 카드
      if (correct && q.cardId && p.cards.indexOf(q.cardId) < 0) {
        p.cards.push(q.cardId);
        out.newCard = SP.content.getCard(q.cardId);
      }

      // 장소별 규칙
      if (kind === 'tutorial') {
        p.stamps[args.cityId] = true;
        out.stamped = '출국';
      } else if (kind === 'landmark') {
        if (cs.landmarkDone.indexOf(q.id) < 0) cs.landmarkDone.push(q.id);
        if (correct) out.earned += earn(p, eco.landmarkReward, replay, starving); else cs.landmarkWrong++;
        if (cs.landmarkDone.length >= city.landmark.questions.length && cs.landmarkWrong === 0) {
          out.photo = true;
          if (p.photos.indexOf(city.id) < 0) p.photos.push(city.id);
        }
      } else if (kind === 'event') {
        var step = args.step;
        if (!correct && attempt === 1) {
          cs.eventTries[step] = 1;          // 첫 오답: 같은 단계에서 힌트 후 재도전
          out.retry = true;
          out.resolved = false;
        } else {
          cs.eventTries[step] = attempt;
          cs.eventStep = step + 1;
          if (cs.eventStep >= city.event.steps.length) {
            cs.eventDone = true;
            out.earned += earn(p, eco.eventReward, replay, starving);
            var rid = city.event.rewardItem;
            if (rid && p.items.indexOf(rid) < 0) { p.items.push(rid); out.item = SP.content.getItem(rid); }
          }
        }
      } else if (kind === 'job') {
        cs.jobIndex++;
        out.jobIndex = cs.jobIndex;
        if (correct) { cs.jobCorrect++; out.earned += earn(p, eco.jobReward, replay, starving); }
        if (cs.jobIndex >= cs.jobQueue.length) {
          cs.jobDone = true;
          out.jobFinished = true;
          if (cs.jobCorrect >= cs.jobQueue.length) {
            out.jobPerfect = true;
            out.jobBonus = earn(p, eco.jobPerfectBonus, replay, starving);
            out.earned += out.jobBonus;
          }
        }
      } else if (kind === 'parttime') {
        if (correct) out.earned += earn(p, eco.partTimeReward, false, false);
      }

      if (starving && (out.earned > 0 || out.comboBonus > 0)) out.hungerHalf = true;

      if (cs && (kind === 'landmark' || kind === 'event' || kind === 'job')) {
        SP.progress.recomputeStarsDraft(p, city.id);
        if (out.resolved && kind === 'event' && SP.progress.stampIfReadyDraft(p, city.id)) out.stamped = city.name;
      }
      void coinsBefore;
    }, { immediate: true });

    return out;
  }

  /* 식당(맞춤법) 채점: { cityId, qid(맞춤법 id), tier, correct }
   * 정답 = 공짜, 오답 = 메뉴값(가진 만큼). 맞든 틀리든 먹고 배부름을 얻는다. 배고픔·별·도장과는 상관없음.
   */
  function submitSpelling(args) {
    var eco = SP.content.economy();
    var tier = eco.restaurant[args.tier];
    var correct = !!args.correct;
    var out = { correct: correct, paid: 0, filled: 0, comboBonus: 0, tipGained: 0, combo: 0, badge: null, earned: 0 };
    SP.state.update(function (p) {
      var cs = args.cityId ? SP.progress.cityDraft(p, args.cityId) : null;
      var replay = !!(cs && cs.isReplay);
      p.pending = null;
      p.spellingRecent = [args.qid].concat((p.spellingRecent || []).filter(function (x) { return x !== args.qid; })).slice(0, RECENT_MAX);
      if (!correct) { out.paid = Math.min(tier.price, p.coins); p.coins -= out.paid; }
      var before = p.hunger;
      SP.economy.hungerUpDraft(p, tier.fill);
      out.filled = p.hunger - before;
      if (correct) {
        p.spellingCorrect++;
        eco.spellingBadges.forEach(function (t) {
          if (p.spellingCorrect >= t && p.badges.spelling.indexOf(t) < 0) { p.badges.spelling.push(t); out.badge = t; }
        });
      }
      comboDraft(p, correct, out, eco, replay, false);
    }, { immediate: true });
    return out;
  }

  // 현지 아르바이트 시작: 그 도시의 오답노트 문제 먼저, 나머지는 문제 풀에서 무작위(중복 없음). 이미 시작했으면 그대로
  function startJob(cityId) {
    var city = SP.content.getCity(cityId), eco = SP.content.economy();
    var queue = null;
    SP.state.update(function (p) {
      var cs = SP.progress.cityDraft(p, cityId);
      if (cs.jobDone) return;
      if (!cs.jobQueue.length) {
        var mine = SP.content.cityQuestionIds(cityId);
        var q = p.wrongNotes.filter(function (id) { return mine.indexOf(id) >= 0; });
        q = SP.rng.shuffle(q).slice(0, eco.jobQuestions);
        var rest = SP.rng.shuffle(city.job.questionPool.filter(function (id) { return q.indexOf(id) < 0; }));
        // 풀이 모자라면 같은 도시의 다른 문제로 채운다 (그래도 중복은 없다)
        var more = SP.rng.shuffle(mine.filter(function (id) { return q.indexOf(id) < 0 && rest.indexOf(id) < 0; }));
        q = q.concat(rest).concat(more).slice(0, eco.jobQuestions);
        cs.jobQueue = q;
        cs.jobIndex = 0;
        cs.jobCorrect = 0;
      }
      queue = cs.jobQueue.slice();
    }, { immediate: true });
    return queue;
  }

  SP.quiz = {
    lookup: lookup,
    pickSpelling: pickSpelling,
    submitSpelling: submitSpelling,
    startJob: startJob,
    pickFromPool: pickFromPool,
    present: present,
    grade: grade,
    tipTarget: tipTarget,
    spendTip: spendTip,
    savePending: savePending,
    pendingFor: pendingFor,
    useTip: useTip,
    payRetry: payRetry,
    submit: submit
  };
})(window.SP);
