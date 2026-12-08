/* 공항 화면
 * - 인천: 출국 심사대 튜토리얼 문제(퀴즈 화면) → 설명 → 출국 도장 → 무료 비행기표
 * - 그 밖의 도시: 비행기표 사기. 도장이 없으면 막힘, 코인이 모자라면 아르바이트
 * - 갈라파고스: 2장(칸쿤) 표 또는 1장을 마치고 귀국. 플로리다: 귀국 비행
 * - v1.2: 표값 할인 도전(수학) → 그래도 모자라면 긴급 아르바이트
 */
(function (SP) {
  'use strict';
  var h = SP.ui.h;

  SP.screens.airport = {
    persist: true,
    nav: 'map',
    parent: function (params) { return { name: 'city', params: { cityId: params.cityId } }; },

    render: function (params) {
      var p = SP.state.get();
      var city = SP.content.getCity(params.cityId || (p && p.currentCity));
      if (!p || !city) {
        setTimeout(function () { SP.router.reset('map'); }, 0);
        return h('div', null, '공항을 찾는 중…');
      }

      var root = h('div', { class: 'stack' });
      var nextId = SP.economy.nextCityId(city.id);
      var nextCity = nextId ? SP.content.getCity(nextId) : null;
      var busy = false;

      function depart() {
        if (busy) return;
        busy = true;
        var res = SP.economy.buyTicket(city.id);
        if (!res) { busy = false; draw(); return; }
        if (SP.economy.crossesChapter(res.from)) {      // 장을 건너는 표: 비행 전에 "1장 완료!" 화면 (표는 이미 결제됨)
          SP.router.reset('chapterDone', { from: res.from, to: res.to, chapter: SP.content.chapterOf(res.from) });
          return;
        }
        SP.router.reset('map', { fly: { from: res.from, to: res.to } });
      }

      function finish(toId) {
        if (busy) return;
        busy = true;
        SP.economy.finishChapter(city.id);
        SP.router.reset('map', { fly: { from: city.id, to: toId } });
      }

      var MODES = [['calc', '🧮 계산 문제'], ['word', '📖 문장 문제'], ['reasoning', '💡 생각 문제']];

      function discountBox(base) {
        var cs = SP.progress.cityState(city.id), cur = SP.state.get();
        var resume = cur.discount && cur.discount.cityId === city.id;
        var kids = [h('div', { class: 'small' }, '🧮 수학 문제를 맞히면 표값이 깎여요! 이 표는 한 번만 도전할 수 있어요. 틀려도 손해는 없어요.')];
        if (resume) {
          kids.push(SP.ui.button('📝 풀던 할인 문제 이어서 풀기', function () { SP.router.go('discount', { cityId: city.id }); }, { block: true, big: true }));
        } else if (!cs.discountTried) {
          MODES.forEach(function (m) {
            var cut = base - SP.economy.discountedPrice(base, m[0]);
            var b2 = SP.ui.button(m[1] + ' · 🪙 ' + cut + '코인 깎아 줘요 (🪙 ' + base + ' → ' + (base - cut) + ')', function () {
              if (busy) return;
              busy = true;
              SP.economy.startDiscount(city.id, m[0]);
              SP.router.go('discount', { cityId: city.id });
            }, { block: true });
            b2.setAttribute('data-discount', m[0]);
            kids.push(b2);
          });
        }
        return h('div', { class: 'card stack', 'data-discount-box': '' }, kids);
      }

      function ticketCard() {
        var base = SP.economy.baseTicketPrice(city.id);
        var price = SP.economy.ticketPrice(city.id);
        var cur = SP.state.get();
        var cs = SP.progress.cityState(city.id);
        var stamped = SP.economy.hasStamp(city.id);
        var kids = [
          h('div', { class: 'ticket-route' }, '🎫 ' + city.name + ' → ' + nextCity.name),
          h('div', { class: 'ticket-price', 'data-price': price }, price > 0 ? (price < base ? '🪙 ' + price + ' (원래 ' + base + ' · 할인!)' : '🪙 ' + price) : '무료 🎁'),
          h('div', { class: 'small' }, '여권 도장: ' + (stamped ? '✅ 받았어요' : '아직이에요'))
        ];
        if (city.freeTicketText && price === 0) kids.push(h('div', null, city.freeTicketText));
        if (city.nextChapter) kids.push(h('div', { class: 'note' }, city.nextChapter.text));

        if (nextCity.ending) {
          if (stamped) {
            kids.push(SP.ui.button('🏠 귀국 비행기 타러 가기', function () { finish(nextCity.id); }, { block: true, big: true }));
          } else {
            kids.push(h('div', { class: 'note' }, '아직 이 도시에서 할 일이 남았어요!'));
          }
        } else if (!stamped) {
          kids.push(h('div', { class: 'note' }, '아직 이 도시에서 할 일이 남았어요! (사건을 풀면 도장을 받아요)'));
          kids.push(SP.ui.button('표 사기', function () {}, { block: true }));
          kids[kids.length - 1].disabled = true;
        } else {
          if (cur.coins >= price) {
            var go = SP.ui.button(price > 0 ? '표 사기 (🪙 ' + price + ') ✈️' : nextCity.name + '(으)로 출발 ✈️', depart, { block: true, big: true });
            go.id = 'buy-ticket';
            kids.push(go);
          } else {
            kids.push(h('div', { class: 'note' }, '코인이 모자라요! (필요 🪙 ' + price + ' / 가진 🪙 ' + cur.coins + ')'));
            if (SP.economy.bankCoversTicket(city.id)) {
              kids.push(h('div', { class: 'note', 'data-bank-hint': '' }, '🐷 저금통을 깨면 표를 살 수 있어요'));
              var bb = SP.ui.button('🐷 저금통 깨러 가기', function () { SP.router.go('bank', { cityId: city.id }); }, { block: true, big: true });
              bb.id = 'bank-break-go';
              kids.push(bb);
            } else if (!cs.discountTried) {
              kids.push(h('div', { class: 'note', 'data-parttime-guide': '' }, '할인 도전을 먼저 해 봐요. 그래도 모자라면 긴급 아르바이트를 할 수 있어요'));
            }
          }
          // 할인 도전: 표값이 있고 아직 안 해 봤으면
          if (base > 0 && (!cs.discountTried || (cur.discount && cur.discount.cityId === city.id))) kids.push(discountBox(base));
          // 긴급 아르바이트: 할인 도전을 한 뒤에도 코인이 모자랄 때
          if (cur.coins < price && cs.discountTried && !SP.economy.bankCoversTicket(city.id) && !(cur.discount && cur.discount.cityId === city.id)) {
            var pt = SP.ui.button('💼 긴급 아르바이트로 코인 벌기', function () { SP.router.go('partTime', { cityId: city.id }); }, { block: true, big: true });
            pt.id = 'emergency-job';
            kids.push(pt);
          }
        }
        // 1장 끝에서 바로 귀국하는 길 (2장은 나중에 인천에서 무료로 시작)
        var retId = SP.economy.returnCityId(city.id);
        // (2장이 있으면 이 길은 막는다 — 갈라파고스→칸쿤 표만. 2장이 없는 옛 콘텐츠에서만 남는다)
        if (stamped && retId && !nextCity.ending && city.nextChapter && !SP.content.chapterInfo(2)) {
          var rb = SP.ui.button('🏠 1장 마치고 귀국하기 (무료)', function () { finish(retId); }, { block: true, light: true });
          rb.id = 'finish-chapter';
          kids.push(rb);
        }
        return h('div', { class: 'card stack ticket' }, kids);
      }

      function tutorialCard() {
        return h('div', { class: 'card stack' }, [
          h('div', { class: 'officer' }, [h('span', { class: 'logo' }, '👮'), h('div', null, [h('strong', null, '출국 심사대'), h('div', { class: 'small' }, '여권을 보여 주세요! 질문이 하나 있어요. 맞아도 틀려도 괜찮아요.')])]),
          SP.ui.button('심사 받기', function () {
            SP.router.go('quiz', { kind: 'tutorial', cityId: city.id, qid: city.tutorialQuestion });
          }, { block: true, big: true })
        ]);
      }

      function draw() {
        root.innerHTML = '';
        root.appendChild(SP.ui.statusBar({ back: true }));
        root.appendChild(h('h2', null, '✈️ ' + city.name + ' 공항'));

        if (!nextCity) {
          root.appendChild(h('div', { class: 'card' }, '여기서는 더 갈 곳이 없어요.'));
        } else if (city.tutorial && !SP.economy.hasStamp(city.id)) {
          root.appendChild(tutorialCard());
        } else {
          if (city.tutorial) root.appendChild(h('div', { class: 'stamp-big' }, '출국'));
          root.appendChild(ticketCard());
        }
        var dev = SP.ui.devPanel();
        if (dev) root.appendChild(dev);
      }

      draw();
      return root;
    }
  };
})(window.SP);
