/* 경제 — 코인 증감, 비행기표, 꼬르륵 게이지, 약속 저금통, 수학 할인, 가게·세트 배지 (기술노트 11장)
 * 숫자(표값·보상)는 콘텐츠 파일의 economy에서 읽는다. 코인이 바뀌는 곳은 모두 즉시 저장.
 * 화면 없이 node에서도 돌 수 있게(경제 시뮬레이션) 규칙은 모두 여기·quiz.js에 둔다.
 * 이름이 Draft로 끝나는 함수는 SP.state.update 안에서 받은 프로필(draft)을 직접 고친다.
 */
(function (SP) {
  'use strict';

  function eco() { return SP.content.economy(); }

  // 한 줄 경로(1장 → 2장). 갈라파고스 다음이 칸쿤이다
  function nextCityId(cityId) {
    var r = SP.content.fullRoute(), i = r.indexOf(cityId);
    if (i >= 0 && i < r.length - 1) return r[i + 1];
    // 각 장의 귀국(엔딩) 도시는 한 줄 경로 밖: 마지막 도시 → 그 장의 귀국 도시
    var reg = SP.content.regionOf(cityId);
    if (reg) { var rr = reg.route, j = rr.indexOf(cityId); if (j >= 0 && j < rr.length - 1) return rr[j + 1]; }
    return null;
  }

  // 1장 귀국(예비) 도시: 갈라파고스처럼 nextChapter가 있는 도시에서만 "귀국"을 고를 수 있다
  function returnCityId(cityId) {
    var reg = SP.content.regionOf(cityId);
    if (!reg) return null;
    var rr = reg.route, last = rr[rr.length - 1], lc = SP.content.getCity(last);
    return lc && lc.ending && rr.indexOf(cityId) === rr.length - 2 ? last : null;
  }

  function baseTicketPrice(cityId) {
    var c = SP.content.getCity(cityId);
    return c && c.ticketToNext ? c.ticketToNext : 0;
  }

  // 할인 도전에 성공했으면 깎인 값, 아니면 원래 값
  function ticketPrice(cityId) {
    var base = baseTicketPrice(cityId);
    var cs = SP.progress.cityState(cityId);
    return cs.discountPrice !== null && cs.discountPrice !== undefined ? Math.min(base, cs.discountPrice) : base;
  }

  function hasStamp(cityId) {
    var p = SP.state.get();
    return !!(p && p.stamps[cityId]);
  }

  /* ---------- 꼬르륵 게이지 ---------- */
  function hungerMax() { return eco().hunger.max; }
  function hungerValue() { var p = SP.state.get(); return p ? p.hunger : 0; }
  function isHungry() { return hungerValue() <= eco().hunger.hungryAt; }
  function isHungerZero() { return hungerValue() <= 0; }
  function hungerDownDraft(p, n) { p.hunger = Math.max(0, p.hunger - n); }
  function hungerUpDraft(p, n) { p.hunger = Math.min(hungerMax(), p.hunger + n); }

  /* ---------- 세트 배지 ---------- */
  function setCompleteDraft(p, cityId) {
    var c = SP.content.getCity(cityId);
    if (!c || !c.shop || !c.shop.length) return false;
    var all = c.shop.every(function (id) { return p.items.indexOf(id) >= 0; });
    if (all && p.badges.sets.indexOf(cityId) < 0) { p.badges.sets.push(cityId); return true; }
    return false;
  }

  /* ---------- 약속 저금통 ---------- */
  function bankInterest(amount) { return Math.floor(amount * eco().bank.interestPer100 / 100); }
  function bankMaxDeposit() {
    var p = SP.state.get(), b = eco().bank;
    return p ? Math.floor(Math.min(b.max, p.coins) / b.unit) * b.unit : 0;
  }

  // 새 도시로 비행할 때 호출(다시 도전 비행은 제외). 만기면 원금+이자를 주고 { principal, interest }를 돌려줌
  function bankTickDraft(p) {
    if (!p.bank) return null;
    p.bank.flightsLeft--;
    if (p.bank.flightsLeft > 0) return null;
    var amount = p.bank.amount, interest = bankInterest(amount);
    p.coins += amount + interest;
    p.bank = null;
    p.bankEvent = { principal: amount, interest: interest };      // 도착 뒤 화면에서 돼지저금통 연출을 한 번 보여 줌
    return { principal: amount, interest: interest };
  }

  // 귀국(엔딩) 도착: 남은 저금통을 원금+이자로 모두 정산
  function bankSettleDraft(p) {
    if (!p.bank) return null;
    var amount = p.bank.amount, interest = bankInterest(amount);
    p.coins += amount + interest;
    p.bank = null;
    p.bankEvent = { principal: amount, interest: interest, home: true };
    return { principal: amount, interest: interest, home: true };
  }

  /* ---------- 수학 할인 ---------- */
  function discountRate(mode) {
    var d = eco().ticketDiscount;
    return mode === 'calc' ? d.calc : mode === 'word' ? d.word : d.reasoning;
  }
  function discountedPrice(base, mode) { return Math.floor(base * (1 - discountRate(mode))); }

  SP.economy = {
    nextCityId: nextCityId,
    returnCityId: returnCityId,
    baseTicketPrice: baseTicketPrice,
    ticketPrice: ticketPrice,
    hasStamp: hasStamp,

    hungerMax: hungerMax, hungerValue: hungerValue, isHungry: isHungry, isHungerZero: isHungerZero,
    halved: function (n) { return Math.ceil(n * eco().hunger.zeroCoinRate); },
    hungerDownDraft: hungerDownDraft, hungerUpDraft: hungerUpDraft,
    setCompleteDraft: setCompleteDraft,
    bankInterest: bankInterest, bankMaxDeposit: bankMaxDeposit, bankTickDraft: bankTickDraft,
    discountRate: discountRate, discountedPrice: discountedPrice,

    // n 코인을 얻는다. opts.replay면 다시 도전 비율(절반, 올림)을 곱함
    addCoins: function (n, opts) {
      n = Math.max(0, Math.round(n));
      if (opts && opts.replay) n = Math.ceil(n * eco().replayCoinRate);
      SP.state.update(function (p) { p.coins += n; }, { immediate: true });
      return n;
    },

    // n 코인을 낸다. 가진 만큼만 내고 0 밑으로 내려가지 않는다. 실제로 낸 금액을 돌려줌
    spendCoins: function (n) {
      var paid = 0;
      SP.state.update(function (p) {
        paid = Math.min(Math.max(0, n), p.coins);
        p.coins = Math.max(0, p.coins - paid);
      }, { immediate: true });
      return paid;
    },

    // 도장 있음 && 코인 ≥ (할인 반영된) 표값
    canBuyTicket: function (cityId) {
      var p = SP.state.get();
      if (!p || !nextCityId(cityId)) return false;
      return hasStamp(cityId) && p.coins >= ticketPrice(cityId);
    },

    // 도장 있음 && 코인 < 표값 → 긴급 아르바이트 가능
    needsPartTime: function (cityId) {
      var p = SP.state.get();
      if (!p || !nextCityId(cityId)) return false;
      return hasStamp(cityId) && p.coins < ticketPrice(cityId);
    },

    // 기념품 가게: 코인 차감 + 아이템 획득(+세트 배지)을 한 번에 즉시 저장. 실패하면 null
    buyItem: function (itemId) {
      var item = SP.content.getItem(itemId), p = SP.state.get();
      if (!item || !p || p.items.indexOf(itemId) >= 0 || p.coins < item.price) return null;
      var res = { setCity: null };
      SP.state.update(function (d) {
        d.coins -= item.price;
        d.items.push(itemId);
        SP.content.allCities().forEach(function (c) {
          if (c.shop && c.shop.indexOf(itemId) >= 0 && setCompleteDraft(d, c.id)) res.setCity = c;
        });
      }, { immediate: true });
      return Object.assign({}, item, { setCity: res.setCity });
    },

    // 표 구매: 코인 차감 + 다음 도시 해금 + 현재 도시 변경 + 배고픔 + 저금통을 한 번에 즉시 저장 (새로고침해도 이중 결제 없음)
    buyTicket: function (cityId) {
      if (!SP.economy.canBuyTicket(cityId)) return null;
      var to = nextCityId(cityId);
      var price = ticketPrice(cityId), bank = null;
      SP.state.update(function (p) {
        p.coins -= price;
        p.currentCity = to;
        p.chapter = SP.content.chapterOf(to);
        p.finished = false;
        if (p.unlocked.indexOf(to) < 0) p.unlocked.push(to);
        hungerDownDraft(p, eco().hunger.perFlight);
        bank = bankTickDraft(p);
      }, { immediate: true });
      return { from: cityId, to: to, price: price, bank: bank };
    },

    // 귀국 비행(엔딩): 비행 한 번(배고픔) + 끝남 표시. 남은 저금통은 비행 횟수와 상관없이 이자까지 정산한다
    finishChapter: function (cityId) {
      var to = returnCityId(cityId) || nextCityId(cityId), bank = null;
      SP.state.update(function (p) {
        p.finished = true;
        hungerDownDraft(p, eco().hunger.perFlight);
        bank = bankSettleDraft(p);
      }, { immediate: true });
      return { from: cityId, to: to, bank: bank };
    },

    // 1장 완료 연출을 보여 줘야 하는 표인지 (장을 건너는 비행)
    crossesChapter: function (cityId) {
      var to = nextCityId(cityId);
      return !!to && SP.content.chapterOf(to) !== SP.content.chapterOf(cityId);
    },

    // 저금통 원금으로 표를 살 수 있는지: (지갑 + 저금통 원금) ≥ 표값 인데 지갑만으로는 모자랄 때
    bankCoversTicket: function (cityId) {
      var p = SP.state.get();
      return !!(p && p.bank && p.coins < ticketPrice(cityId) && p.coins + p.bank.amount >= ticketPrice(cityId));
    },

    // 1장을 끝낸 프로필의 "2장 시작": 인천 → 칸쿤 무료 표
    chapter2Start: function () {
      var ch = SP.content.chapterInfo(2);
      if (!ch) return null;
      var first = SP.content.routeOf(2)[0], bank = null;
      SP.state.update(function (p) {
        p.finished = false;
        p.chapter = 2;
        p.currentCity = first;
        if (p.unlocked.indexOf(first) < 0) p.unlocked.push(first);
        hungerDownDraft(p, eco().hunger.perFlight);
        bank = bankTickDraft(p);          // 칸쿤은 새 도시라서 저금통 비행 횟수에 들어간다
      }, { immediate: true });
      return { from: 'incheon', to: first, bank: bank };
    },

    canStartChapter2: function () {
      var p = SP.state.get();
      return !!(p && p.finished && p.chapter === 1 && SP.content.chapterInfo(2) && SP.content.routeOf(2).length);
    },

    // 맡기기 (10 단위). 이미 맡긴 게 있거나 범위를 넘으면 null
    bankDeposit: function (amount) {
      var b = eco().bank, ok = false;
      SP.state.update(function (p) {
        if (p.bank || amount < b.unit || amount % b.unit !== 0 || amount > b.max || amount > p.coins) return;
        p.coins -= amount;
        p.bank = { amount: amount, flightsLeft: b.lockFlights };
        ok = true;
      }, { immediate: true });
      return ok;
    },

    // 중간에 깨기: 원금만
    bankBreak: function () {
      var back = 0;
      SP.state.update(function (p) {
        if (!p.bank) return;
        back = p.bank.amount;
        p.coins += back;
        p.bank = null;
      }, { immediate: true });
      return back;
    },

    clearBankEvent: function () {
      SP.state.update(function (p) { p.bankEvent = null; }, { immediate: true });
    },

    // 수학 할인 문제를 내는 순간 "도전함"으로 기록하고 문제를 저장한다 (새로고침으로 다시 뽑기 방지)
    startDiscount: function (cityId, mode) {
      var prob = null;
      SP.state.update(function (p) {
        var cs = SP.progress.cityDraft(p, cityId);
        if (cs.discountTried) return;
        cs.discountTried = true;
        prob = SP.mathq.make(mode, cityId, p.mathSeen);
        prob.cityId = cityId;
        prob.price = baseTicketPrice(cityId);
        prob.rate = discountRate(mode);
        if (prob.rid && p.mathSeen.indexOf(prob.rid) < 0) p.mathSeen.push(prob.rid);
        p.discount = prob;
      }, { immediate: true });
      return prob;
    },

    // 채점. 맞히면 할인된 값을 도시 상태에 저장. 콤보·정답률·배고픔·오답노트에는 영향 없음
    gradeDiscount: function (answer) {
      var out = null;
      SP.state.update(function (p) {
        var d = p.discount;
        if (!d) return;
        var correct;
        if (d.mode === 'reasoning') correct = d.order[answer] === 0;   // 정답은 원래 0번
        else correct = Number(answer) === d.answer;
        var newPrice = correct ? discountedPrice(d.price, d.mode) : d.price;
        var ansText = d.mode === 'reasoning' ? SP.content.reasoningById(d.rid).choices[0] : String(d.answer);
        var cs = SP.progress.cityDraft(p, d.cityId);
        if (correct) cs.discountPrice = newPrice;
        out = { correct: correct, mode: d.mode, price: d.price, newPrice: newPrice, rate: d.rate, explain: d.explain, answer: d.answer, answerText: ansText };
        p.discount = null;
      }, { immediate: true });
      return out;
    }
  };
})(window.SP);
