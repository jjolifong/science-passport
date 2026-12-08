/*
 * 과학 여권 ✈️ — 남미 편 콘텐츠 데이터 (v1.0)
 *
 * 작성: 기획자 / 출처: 유튜브 '과학드림' 영상 5편 (2026년 공개)
 * - 자동 자막에서 사실만 골라 초등 3학년 눈높이로 다시 썼습니다. 자막 문장을 옮기지 않았습니다.
 * - mc(3지선다) 문제는 정답이 항상 0번입니다. 화면에 낼 때 반드시 섞으세요.
 * - ox 문제는 choices 순서를 바꾸지 마세요.
 * - source: 'video' = 영상에서 나온 사실, 'general' = 영상 밖의 일반 상식(안전·생활 정보)
 * - 개발자는 문장을 고치지 말고, 이상하면 기획자에게 알려주세요.
 */
window.SP_CONTENT = window.SP_CONTENT || { regions: {} };

(function () {
  var OX = ['⭕ 맞아요', '❌ 아니에요'];

  window.SP_CONTENT.regions.southAmerica = {
    id: 'southAmerica',
    name: '남미',

    economy: {
      startCoins: 150,
      comboEvery: 3,          // 몇 연속 정답마다 보너스
      comboBonus: 10,
      maxTips: 5,             // 가이드 쪽지 최대 보관
      eventRetryCost: 10,
      landmarkReward: 20,     // 명소 문제 1개 정답
      eventReward: 60,
      jobReward: 10,          // 현지 아르바이트 정답 1개
      jobQuestions: 5,        // 근무 1번 = 5문제
      jobPerfectBonus: 10,
      partTimeReward: 15,     // 공항 긴급 아르바이트(표를 못 살 때만)
      replayCoinRate: 0.5,
      hunger: { max: 100, start: 100, perQuestion: 6, perFlight: 10, hungryAt: 30, zeroCoinRate: 0.5 },
      restaurant: {           // 맞춤법 식당: 가격 = 틀렸을 때 내는 돈, fill = 배부름
        free:   { price: 0,  level: 'easy',   fill: 25 },
        easy:   { price: 15, level: 'easy',   fill: 40 },
        medium: { price: 25, level: 'medium', fill: 60 },
        hard:   { price: 35, level: 'hard',   fill: 100 }
      },
      bank: { unit: 10, max: 200, lockFlights: 2, interestPer100: 20 },
      ticketDiscount: { calc: 0.1, word: 0.2, reasoning: 0.3 },
      spellingBadges: [5, 15, 30]
    },

    route: ['incheon', 'nazca', 'cusco', 'uyuni', 'canaima', 'galapagos', 'incheonReturn'],

    videos: {
      nazca:   { title: 'AI가 마침내 나스카 지상화의 미스터리를 풀었다!?', url: 'https://www.youtube.com/watch?v=Q-U_4zV407U', date: '2026-05-29' },
      rainbow: { title: '무지개산이 남미에만 있는 매우 과학적인 이유! (왜 무지개색이 됐을까?)', url: 'https://www.youtube.com/watch?v=h43Y_hlUOGk', date: '2026-05-15' },
      uyuni:   { title: '그럼 대체 우유니 소금사막은 어떻게 만들어진 걸까? (ft. 소금 100억 톤!)', url: 'https://www.youtube.com/watch?v=b183zJozLZE', date: '2026-03-20' },
      tepui:   { title: '둘 다 아니라면, 남미의 테이블산은 어떻게 만들어진 걸까?', url: 'https://www.youtube.com/watch?v=XYSVIxGQwmE', date: '2026-06-12' },
      iguana:  { title: '도마뱀이 바다에 살면 벌어지는 일!🦎(ft.바다이구아나의 진화와 기묘한 생물학)', url: 'https://www.youtube.com/watch?v=XA2FrVhmXw8', date: '2026-08-07' }
    },

    /* ------------------------------------------------------------------ */
    /* 도시                                                                */
    /* ------------------------------------------------------------------ */
    cities: [
      {
        id: 'incheon', name: '인천', country: '한국', flag: '🇰🇷',
        lat: 37.46, lon: 126.44, offMap: true, tutorial: true,
        intro: '두근두근! 여기는 인천공항이에요. 여권을 받고 지구 반대편 남미로 떠나 볼까요?',
        tutorialQuestion: 'q_tut_1',
        ticketToNext: 0,
        freeTicketText: '첫 비행기표는 선물이에요! 🎁'
      },

      /* ---------- 1. 나스카 (페루) ---------- */
      {
        id: 'nazca', name: '나스카', country: '페루', flag: '🇵🇪',
        lat: -14.83, lon: -74.94, videoId: 'nazca',
        intro: '끝없는 사막 위에 아주아주 커다란 그림이 그려져 있대요. 누가, 왜 그렸을까요?',
        ticketToNext: 60,
        restaurant: {
          name: '사막 식당 "콘도르"',
          host: { emoji: '👩‍🍳', name: '로사 아주머니' },
          menu: [
            { tier: 'free', name: '물과 빵', emoji: '🥖' },
            { tier: 'easy', name: '감자 요리', emoji: '🥔' },
            { tier: 'medium', name: '옥수수 음료', emoji: '🥤' },
            { tier: 'hard', name: '로모 살타도 (소고기 볶음)', emoji: '🥩' }
          ]
        },
        job: {
          name: '고고학자 조수', emoji: '⛏️',
          host: { emoji: '👩‍🔬', name: '고고학자 아나' },
          description: '사막 그림을 조사하는 고고학자를 도와요.',
          questionPool: ['q_nz_r1', 'q_nz_r2', 'q_nz_r3', 'q_nz_r4', 'q_nz_r5', 'q_nz_r6']
        },
        landmark: {
          name: '나스카 전망탑', emoji: '🗼',
          description: '사막 한가운데 높은 탑에 올라가면 땅에 그려진 거대한 그림이 보여요. 손 모양, 나무 모양 그림이 발밑에 펼쳐져요!',
          questions: ['q_nz_l1', 'q_nz_l2', 'q_nz_l3']
        },
        event: {
          title: '사막에 원숭이 그림이?',
          host: { emoji: '👨‍🏫', name: '박물관 관장 카를로스' },
          intro: '"탐험가님, 도와주세요! 이 사막에는 원숭이가 한 마리도 안 사는데, 땅에 원숭이 그림이 있어요. 이 수수께끼를 같이 풀어 볼래요?"',
          steps: [
            { scene: '관장님이 원숭이 그림 사진을 보여줘요. 꼬리가 동그랗게 말려 있어요.', questionId: 'q_nz_e1' },
            { scene: '"그럼 사막 사람들은 원숭이를 어떻게 알았을까요?" 관장님이 오래된 무덤에서 나온 알록달록한 앵무새 깃털을 꺼내요.', questionId: 'q_nz_e2' },
            { scene: '"마지막 질문! 그 사람들은 왜 이렇게 큰 숲 동물 그림을 그렸을까요?"', questionId: 'q_nz_e3' }
          ],
          outro: '"대단해요! 그림 하나로 2,000년 전 사람들의 마음을 읽었네요. 이 드론으로 하늘에서 그림을 더 찾아보세요!"',
          rewardItem: 'drone'
        },
        shop: ['explorer_hat', 'monkey_tshirt', 'hummingbird_necklace', 'sand_goggles'],
        cards: ['card_nz_lines', 'card_nz_monkey', 'card_nz_ai']
      },

      /* ---------- 2. 쿠스코 (페루) ---------- */
      {
        id: 'cusco', name: '쿠스코', country: '페루', flag: '🇵🇪',
        lat: -13.53, lon: -71.97, videoId: 'rainbow',
        intro: '쿠스코 근처 높은 산에는 빨강, 노랑, 초록 줄무늬가 있는 무지개산이 있대요!',
        ticketToNext: 80,
        restaurant: {
          name: '안데스 식당 "알파카"',
          host: { emoji: '👨‍🍳', name: '후안 아저씨' },
          menu: [
            { tier: 'free', name: '물과 빵', emoji: '🥖' },
            { tier: 'easy', name: '초클로 (알이 큰 옥수수)', emoji: '🌽' },
            { tier: 'medium', name: '퀴노아 수프', emoji: '🍲' },
            { tier: 'hard', name: '감자 치즈 구이', emoji: '🧀' }
          ]
        },
        job: {
          name: '물감 공방 일손', emoji: '🎨',
          host: { emoji: '👴', name: '물감 장인 마르코' },
          description: '흙과 돌로 물감을 만드는 공방을 도와요.',
          questionPool: ['q_cu_r1', 'q_cu_r2', 'q_cu_r3', 'q_cu_r4', 'q_cu_r5', 'q_cu_r6', 'q_cu_r7']
        },
        landmark: {
          name: '비니쿤카 (무지개산) 등산', emoji: '⛰️',
          description: '해발 약 5,200m! 숨을 헉헉 쉬며 올라가면 산비탈에 무지개처럼 알록달록한 줄무늬가 비스듬히 그어져 있어요.',
          questions: ['q_cu_l1', 'q_cu_l2', 'q_cu_l3']
        },
        event: {
          title: '물감이 떨어진 화가',
          host: { emoji: '👩‍🎨', name: '화가 루시아' },
          intro: '"아이고, 무지개산을 그리려는데 물감이 다 떨어졌어요! 옛날 화가들처럼 산의 흙으로 물감을 만들어 볼까요?"',
          steps: [
            { scene: '루시아가 빨간 물감부터 만들고 싶대요. 산에는 빨강, 흰색, 초록 층이 있어요.', questionId: 'q_cu_e1' },
            { scene: '"좋아요! 이번엔 흰색 물감이 필요해요. 어느 층 흙을 퍼 올까요?"', questionId: 'q_cu_e2' },
            { scene: '"그런데 이런 무지개산이 왜 남미에 이렇게 많을까요?"', questionId: 'q_cu_e3' }
          ],
          outro: '"와, 진짜 산 색깔 물감이 생겼어요! 고마워요. 이 팔레트는 선물이에요!"',
          rewardItem: 'palette'
        },
        shop: ['alpaca_hat', 'poncho', 'pan_flute', 'llama_bag'],
        cards: ['card_cu_rainbow', 'card_cu_rust', 'card_cu_paint']
      },

      /* ---------- 3. 우유니 (볼리비아) ---------- */
      {
        id: 'uyuni', name: '우유니', country: '볼리비아', flag: '🇧🇴',
        lat: -20.13, lon: -67.49, videoId: 'uyuni',
        intro: '눈처럼 하얀 땅이 끝없이 펼쳐져 있어요. 그런데 이건 눈이 아니라 전부 소금이래요!',
        ticketToNext: 120,
        restaurant: {
          name: '소금 벽돌 식당 "블랑코"',
          host: { emoji: '🧑‍🍳', name: '마리아 누나' },
          menu: [
            { tier: 'free', name: '물과 빵', emoji: '🥖' },
            { tier: 'easy', name: '코코아 한 잔', emoji: '☕' },
            { tier: 'medium', name: '살테냐 (볼리비아 만두)', emoji: '🥟' },
            { tier: 'hard', name: '라마 고기 꼬치', emoji: '🍢' }
          ]
        },
        job: {
          name: '소금 캐기', emoji: '🧂',
          host: { emoji: '👷', name: '소금 일꾼 호세' },
          description: '소금사막에서 소금 벽돌을 나르는 일을 도와요.',
          questionPool: ['q_uy_r1', 'q_uy_r2', 'q_uy_r3', 'q_uy_r4', 'q_uy_r5', 'q_uy_r6', 'q_uy_r7']
        },
        landmark: {
          name: '소금사막 한가운데', emoji: '🏜️',
          description: '하늘도 하얗고 땅도 하얘요. 비 온 뒤에는 얇게 고인 물에 하늘이 거울처럼 비쳐서, 구름 위를 걷는 것 같대요.',
          questions: ['q_uy_l1', 'q_uy_l2', 'q_uy_l3']
        },
        event: {
          title: '가이드 아저씨의 착각',
          host: { emoji: '🧔', name: '가이드 페드로' },
          intro: '"여기 소금 좀 봐! 옛날에 여긴 바다였던 게 분명해!" 페드로 아저씨 말이 정말일까요? 탐정이 되어 증거를 모아 봐요.',
          steps: [
            { scene: '"정말 바다였다면, 땅을 파면 뭐가 나와야 할까?" 탐정 수첩을 펼쳐요.', questionId: 'q_uy_e1' },
            { scene: '과학자들이 땅을 아주 깊이 파 보았대요. 결과는?', questionId: 'q_uy_e2' },
            { scene: '"그래도 저 섬에 산호처럼 생긴 바위가 있잖아!" 페드로 아저씨가 섬을 가리켜요.', questionId: 'q_uy_e3' }
          ],
          outro: '"허허, 내가 틀렸구나! 여긴 바다가 아니라 아주 큰 호수였어. 소금이 햇빛을 반사해서 눈부시니까 이 선글라스를 쓰렴!"',
          rewardItem: 'sunglasses'
        },
        shop: ['salt_necklace', 'salt_cap', 'flamingo_bag', 'cactus_staff'],
        cards: ['card_uy_salt', 'card_uy_stromatolite', 'card_uy_cactus', 'card_uy_lithium']
      },

      /* ---------- 4. 카나이마 (베네수엘라) ---------- */
      {
        id: 'canaima', name: '카나이마', country: '베네수엘라', flag: '🇻🇪',
        lat: 6.24, lon: -62.85, videoId: 'tepui',
        intro: '꼭대기가 식탁처럼 평평한 산들이 정글 위에 우뚝 솟아 있어요. 세계에서 가장 높은 폭포도 여기 있대요!',
        ticketToNext: 120,
        restaurant: {
          name: '정글 식당 "앙헬"',
          host: { emoji: '👵', name: '카르멘 할머니' },
          menu: [
            { tier: 'free', name: '물과 빵', emoji: '🥖' },
            { tier: 'easy', name: '아레파 (옥수수 빵)', emoji: '🫓' },
            { tier: 'medium', name: '열대 과일 주스', emoji: '🥭' },
            { tier: 'hard', name: '닭고기 스튜', emoji: '🍗' }
          ]
        },
        job: {
          name: '정글 가이드 보조', emoji: '🛶',
          host: { emoji: '🧑‍🦱', name: '가이드 마테오' },
          description: '테푸이를 찾는 관광객을 안내하는 일을 도와요.',
          questionPool: ['q_ca_r1', 'q_ca_r2', 'q_ca_r3', 'q_ca_r4', 'q_ca_r5', 'q_ca_r6', 'q_ca_r7']
        },
        landmark: {
          name: '앙헬 폭포 보트 투어', emoji: '💧',
          description: '작은 배를 타고 강을 거슬러 올라가면, 하늘 높은 절벽 위에서 물줄기가 길게 떨어져요. 물이 땅에 닿기 전에 안개가 되어 흩어진대요.',
          questions: ['q_ca_l1', 'q_ca_l2', 'q_ca_l3']
        },
        event: {
          title: '길 잃은 꼬마 두꺼비',
          host: { emoji: '🧒', name: '꼬마 탐험가 다니엘' },
          intro: '"앗, 바위틈에 손톱만 한 까만 두꺼비가 있어! 자갈인 줄 알았네. 얘를 어떻게 도와줄까?"',
          steps: [
            { scene: '두꺼비가 엉금엉금 기어가요. 폴짝 뛰지도 못해요. 다니엘이 물어요. "이 두꺼비도 올챙이였을까?"', questionId: 'q_ca_e1' },
            { scene: '"우리 이 두꺼비를 옆 산에 데려다줄까? 거기가 더 넓어 보여!"', questionId: 'q_ca_e2' },
            { scene: '"그럼 이 두꺼비는 왜 혼자 산 아래로 못 내려갈까?"', questionId: 'q_ca_e3' }
          ],
          outro: '"맞아, 원래 살던 곳이 제일 좋겠다! 비가 자주 오는 곳이니까 이 비옷을 입어!"',
          rewardItem: 'raincoat'
        },
        shop: ['toad_badge', 'jungle_hat', 'binoculars', 'canoe_paddle'],
        cards: ['card_ca_tepui', 'card_ca_angel', 'card_ca_toad', 'card_ca_plant']
      },

      /* ---------- 5. 갈라파고스 (에콰도르) ---------- */
      {
        id: 'galapagos', name: '갈라파고스', country: '에콰도르', flag: '🇪🇨',
        lat: -0.74, lon: -90.31, videoId: 'iguana',
        intro: '화산섬 해변에 까만 용처럼 생긴 도마뱀들이 우글우글! 바다에서 헤엄치는 도마뱀이래요.',
        ticketToNext: 100,
        nextChapter: { region: 'northAmerica', city: 'cancun', text: '1장 남미 여행 완료! 이제 2장 북중미로 떠나요 ✈️' },
        restaurant: {
          name: '바닷가 식당 "다윈"',
          host: { emoji: '🧑‍🍳', name: '루이스 형' },
          menu: [
            { tier: 'free', name: '물과 빵', emoji: '🥖' },
            { tier: 'easy', name: '파타코네스 (바나나 튀김)', emoji: '🍌' },
            { tier: 'medium', name: '코코넛 주스', emoji: '🥥' },
            { tier: 'hard', name: '해산물 볶음밥', emoji: '🍛' }
          ]
        },
        job: {
          name: '국립공원 레인저 보조', emoji: '🦎',
          host: { emoji: '👮‍♀️', name: '레인저 소피아' },
          description: '바다이구아나를 지키는 레인저를 도와요.',
          questionPool: ['q_ga_r1', 'q_ga_r2', 'q_ga_r3', 'q_ga_r4', 'q_ga_r5', 'q_ga_r6', 'q_ga_r7', 'q_ga_r8']
        },
        landmark: {
          name: '이구아나 해변 관찰', emoji: '🏖️',
          description: '아침 해변의 까만 바위 위에 바다이구아나 수백 마리가 꼼짝 않고 누워 있어요. 가끔 코에서 하얀 물을 "에취!" 하고 뿜어요.',
          questions: ['q_ga_l1', 'q_ga_l2', 'q_ga_l3']
        },
        event: {
          title: '에취! 이구아나가 아파요?',
          host: { emoji: '👩', name: '관광객 엠마' },
          intro: '"큰일이에요! 저 이구아나가 계속 재채기를 해요. 감기에 걸린 걸까요? 병원에 데려가야 할까요?"',
          steps: [
            { scene: '이구아나가 또 "에취!" 머리 위에 하얀 가루가 묻어 있어요.', questionId: 'q_ga_e1' },
            { scene: '"그런데 소금이 왜 몸속에 들어갔을까요?"', questionId: 'q_ga_e2' },
            { scene: '"아프지 않은 거라면… 우리는 어떻게 하는 게 좋을까요?"', questionId: 'q_ga_e3' }
          ],
          outro: '"휴, 다행이다! 탐험가님 덕분에 이구아나를 괴롭히지 않았어요. 이 스노클로 바닷속 이구아나도 구경해 보세요!"',
          rewardItem: 'snorkel'
        },
        shop: ['iguana_bag', 'turtle_hat', 'darwin_notebook', 'shell_necklace'],
        cards: ['card_ga_marine', 'card_ga_salt', 'card_ga_shrink', 'card_ga_darwin']
      },

      {
        id: 'incheonReturn', name: '인천', country: '한국', flag: '🇰🇷',
        lat: 37.46, lon: 126.44, offMap: true, ending: true,
        intro: '집에 돌아왔어요! 지구 반대편에서 모은 과학 이야기를 여행 앨범으로 정리해 볼까요?'
      }
    ],

    /* ------------------------------------------------------------------ */
    /* 문제                                                                */
    /* ------------------------------------------------------------------ */
    questions: [
      /* 튜토리얼 */
      { id: 'q_tut_1', type: 'mc', source: 'general', videoId: null,
        q: '우리가 여행할 남미는 어디에 있을까?',
        choices: ['지구 반대편 아메리카 대륙 남쪽', '한국 바로 옆 일본 근처 바다 위', '지구 맨 아래쪽 남극 얼음 위'],
        answer: 0,
        explain: '남미는 지구 반대편이라 비행기로 하루 넘게 걸려요. 지금 한국이 겨울이면 남미의 많은 곳은 여름이에요!',
        hint: '아주 멀리, 비행기를 오래 타야 하는 곳이에요.' },

      /* ===== 나스카 ===== */
      { id: 'q_nz_l1', type: 'mc', source: 'video', videoId: 'nazca', cardId: 'card_nz_lines',
        q: '나스카 땅 그림의 모양을 한눈에 보려면 어디서 봐야 할까?',
        choices: ['하늘 높은 곳에서', '그림 바로 옆 땅 위에서', '그림 한가운데 서서'],
        answer: 0,
        explain: '그림이 축구장보다도 커서 땅에서는 그냥 길처럼 보여요. 하늘에서 내려다봐야 모양이 보여요.',
        hint: '너무너무 커서 멀리서 봐야 해요.' },
      { id: 'q_nz_l2', type: 'ox', source: 'video', videoId: 'nazca',
        q: '나스카 그림이 2,000년 넘게 남아 있는 건 비가 거의 오지 않는 사막이기 때문이다.',
        choices: OX, answer: 0,
        explain: '비가 거의 안 오니까 그림이 빗물에 씻겨 나가지 않았어요.',
        hint: '사막은 어떤 날씨일까요?' },
      { id: 'q_nz_l3', type: 'mc', source: 'video', videoId: 'nazca',
        q: '나스카 그림이 얼마나 큰지 처음 제대로 알려준 사람들은?',
        choices: ['하늘을 날던 비행기 조종사', '땅을 조사하던 고고학자', '사막을 지나던 낙타 상인'],
        answer: 0,
        explain: '1930년대에 비행기 조종사들이 사막 위를 날다가 거대한 그림을 내려다보고 알게 됐어요.',
        hint: '하늘에서 봐야 보이는 그림이었죠?' },

      { id: 'q_nz_r1', type: 'mc', source: 'video', videoId: 'nazca',
        q: '나스카 사람들은 땅 그림을 어떻게 그렸을까?',
        choices: ['검붉은 자갈을 치워서', '하얀 돌가루를 뿌려서', '빨간 흙물을 칠해서'],
        answer: 0,
        explain: '사막 위는 철 성분이 묻은 검붉은 자갈로 덮여 있어요. 자갈을 치우면 밝은 모래가 보여서 선이 생겨요.',
        hint: '위에 덮인 것을 치우면 아래 색이 보여요.' },
      { id: 'q_nz_r2', type: 'mc', source: 'video', videoId: 'nazca',
        q: '사막 사람들이 숲 동물 그림을 그린 까닭으로 과학자들이 생각하는 것은?',
        choices: ['비가 오기를 바라서', '사냥할 동물을 표시하려고', '다른 부족에게 자랑하려고'],
        answer: 0,
        explain: '안데스 사람들에게 원숭이와 거미는 비, 벌새는 풍요를 뜻했어요. 물이 귀한 사막이라 비를 간절히 바랐을 거예요.',
        hint: '사막에서 가장 귀한 건 뭘까요?' },
      { id: 'q_nz_r3', type: 'mc', source: 'video', videoId: 'nazca', cardId: 'card_nz_ai',
        q: '2024년, 나스카에서 새 그림 303개를 6개월 만에 찾도록 도운 것은?',
        choices: ['인공지능(AI)', '인공위성 사진기', '땅속 탐지 레이더'],
        answer: 0,
        explain: 'AI가 사진을 보고 그림이 있을 만한 곳을 골라 주면, 사람이 직접 가서 확인했어요. 100년 동안 찾은 수의 3분의 2를 반년 만에 찾았대요!',
        hint: '컴퓨터가 사진을 보고 배운 거예요.' },
      { id: 'q_nz_r4', type: 'ox', source: 'video', videoId: 'nazca',
        q: 'AI가 새로 찾은 그림들은 옛날에 알려진 그림보다 훨씬 크다.',
        choices: OX, answer: 1,
        explain: '새로 찾은 그림은 3~10m로 작아요. 하늘의 신이 아니라 길을 걷는 사람이 보라고 길가에 그린 것 같대요.',
        hint: '너무 작고 흐려서 사람 눈으로 찾기 어려웠대요.' },
      { id: 'q_nz_r5', type: 'mc', source: 'video', videoId: 'nazca',
        q: '나스카의 긴 선들이 한곳에 모이는 자리에는 무엇이 있었을까?',
        choices: ['물이 솟아나는 곳', '금이 묻혀 있는 곳', '왕의 무덤이 있는 곳'],
        answer: 0,
        explain: '선들이 모이는 곳은 물이 시작되는 높은 곳이었어요. 사람들은 거기 모여 물에 감사하고 비를 빌었을 거래요.',
        hint: '사막 사람들이 제일 고마워한 것과 관련 있어요.' },
      { id: 'q_nz_r6', type: 'mc', source: 'video', videoId: 'nazca',
        q: '"나스카 선은 해와 별을 가리키는 달력이다!" 이 생각이 맞는지 과학자는 어떻게 확인했을까?',
        choices: ['옛날 하늘을 컴퓨터로 계산해 비교했다', '마을 사람들에게 투표를 받아서 정했다', '유명한 학자의 말을 그대로 믿었다'],
        answer: 0,
        explain: '수천 년 동안 해와 별이 뜨고 지는 곳을 계산해 비교했더니, 우연히 맞는 정도밖에 안 됐어요. 과학은 이렇게 확인하는 거예요!',
        hint: '과학자는 생각이 맞는지 꼭 확인해요.' },

      { id: 'q_nz_e1', type: 'mc', source: 'video', videoId: 'nazca', cardId: 'card_nz_monkey',
        q: '나스카 그림 속 원숭이는 원래 어디에 사는 동물일까?',
        choices: ['산맥 너머 열대우림', '나스카 사막 한가운데', '바닷가 모래 언덕'],
        answer: 0,
        explain: '원숭이와 벌새 그림은 안데스산맥 동쪽 열대우림에 사는 종류래요. 사막에는 살지 않아요.',
        hint: '나무가 아주 많고 비가 많이 오는 곳이에요.' },
      { id: 'q_nz_e2', type: 'mc', source: 'video', videoId: 'nazca',
        q: '사막 사람들은 먼 숲의 동물을 어떻게 알았을까?',
        choices: ['먼 곳 사람들과 물건을 주고받아서', '원숭이 무리가 사막까지 직접 건너와서', '꿈속에서 원숭이를 보고서'],
        answer: 0,
        explain: '나스카 사람들은 산 너머 아마존까지 물건을 주고받았어요. 무덤에서 숲에 사는 앵무새 깃털이 나온 게 증거예요.',
        hint: '관장님이 보여준 앵무새 깃털이 단서예요.' },
      { id: 'q_nz_e3', type: 'mc', source: 'video', videoId: 'nazca',
        q: '사막 사람들이 거대한 숲 동물 그림을 그린 이유는 무엇이었을까?',
        choices: ['비가 오길 바라는 마음으로', '길을 잃지 않으려는 표시로', '하늘의 외계인에게 보이려고'],
        answer: 0,
        explain: '숲 동물은 비가 많은 곳에 살아요. 그래서 사막 사람들에게 비와 풍요를 뜻하는 동물이었을 거래요.',
        hint: '숲 동물이 사는 곳은 비가 많아요.' },

      /* ===== 쿠스코 · 무지개산 ===== */
      { id: 'q_cu_l1', type: 'ox', source: 'video', videoId: 'rainbow',
        q: '무지개산 줄무늬가 잘 보이는 건, 너무 높아서 나무와 풀이 거의 자라지 못하기 때문이기도 하다.',
        choices: OX, answer: 0,
        explain: '높고 비도 적어서 나무가 못 자라요. 가리는 게 없으니 땅의 색이 그대로 보여요.',
        hint: '나무가 빽빽하면 산 색이 보일까요?' },
      { id: 'q_cu_l2', type: 'mc', source: 'video', videoId: 'rainbow',
        q: '무지개산은 해발 약 5,200m예요. 백두산(2,744m)과 비교하면?',
        choices: ['백두산보다 약 2배 높다', '백두산과 거의 비슷하다', '백두산보다 조금 낮다'],
        answer: 0,
        explain: '5,200m는 백두산을 거의 두 개 쌓은 높이예요. 그래서 올라가면 숨이 차요.',
        hint: '2,744를 두 번 더하면 얼마일까요?' },
      { id: 'q_cu_l3', type: 'ox', source: 'general', videoId: null,
        q: '아주 높은 산에서는 공기가 옅어서 숨이 차니까, 천천히 걷고 물을 자주 마시는 게 좋다.',
        choices: OX, answer: 0,
        explain: '높은 곳은 공기가 옅어서 같은 숨을 쉬어도 산소가 적게 들어와요. 천천히 쉬엄쉬엄 가야 해요.',
        hint: '높은 곳에서 뛰면 어떻게 될까요?' },

      { id: 'q_cu_r1', type: 'mc', source: 'video', videoId: 'rainbow', cardId: 'card_cu_rainbow',
        q: '무지개산이 여러 가지 색인 이유는?',
        choices: ['층마다 다른 광물이 쌓여서', '사람들이 페인트를 칠해서', '색깔 꽃이 줄지어 피어서'],
        answer: 0,
        explain: '아주 오래전 호숫가 환경이 계속 바뀌면서, 층마다 다른 광물이 쌓였어요. 광물마다 색이 달라요.',
        hint: '땅이 층층이 쌓인 케이크라고 생각해 봐요.' },
      { id: 'q_cu_r2', type: 'mc', source: 'video', videoId: 'rainbow',
        q: '무지개산의 초록색 층에 든 철은 왜 녹슬지 않았을까?',
        choices: ['산소가 없는 호수 바닥에서 생겨서', '초록 이끼가 철을 덮어 줘서', '너무 추운 곳이라 녹이 얼어붙어 버려서'],
        answer: 0,
        explain: '철은 산소를 만나면 녹슬어 빨개져요. 산소가 없는 곳에서 생긴 철은 초록빛 광물(녹니석) 속에 갇혀 녹슬지 않았대요.',
        hint: '녹이 슬려면 무엇이 필요할까요?' },
      { id: 'q_cu_r3', type: 'mc', source: 'video', videoId: 'rainbow',
        q: '원래 평평하게 쌓인 줄무늬가 산에서 비스듬히 기울어진 이유는?',
        choices: ['땅이 옆에서 밀려 접혀서', '센 바람에 날려 휘어져서', '처음부터 비스듬히 쌓여서'],
        answer: 0,
        explain: '바다 밑 땅덩어리(나스카판)가 남미 대륙 밑으로 파고들면서 땅을 밀어 올리고 접었어요.',
        hint: '이불을 양쪽에서 밀면 어떻게 되나요?' },
      { id: 'q_cu_r4', type: 'mc', source: 'video', videoId: 'rainbow',
        q: '비니쿤카가 세상에 알려진 건 2015년쯤이에요. 그전엔 왜 아무도 몰랐을까?',
        choices: ['눈과 얼음에 덮여 있어서', '구름에 늘 가려져 있어서', '들어가면 안 되는 땅이어서'],
        answer: 0,
        explain: '지구가 더워져 얼음이 녹으면서 색이 드러났어요. 아름답지만, 빙하가 사라지고 있다는 신호이기도 해요.',
        hint: '높은 산꼭대기를 덮고 있는 하얀 것!' },
      { id: 'q_cu_r5', type: 'mc', source: 'video', videoId: 'rainbow',
        q: '옛날 화가들은 물감을 무엇으로 만들었을까?',
        choices: ['흙과 돌을 곱게 갈아서', '플라스틱 알갱이를 녹여서', '전기로 색을 만들어서'],
        answer: 0,
        explain: '그래서 "오커(황토색)"처럼 물감 색 이름에 흙 이름이 붙었어요. 색 이름이 땅에서 왔대요!',
        hint: '옛날 동굴 벽화를 그린 재료를 떠올려 봐요.' },
      { id: 'q_cu_r6', type: 'mc', source: 'video', videoId: 'rainbow', cardId: 'card_cu_paint',
        q: '파란색 "울트라마린"이라는 이름은 무슨 뜻일까?',
        choices: ['바다 건너에서 온', '하늘에서 내린 눈물', '깊은 바다 밑바닥 색'],
        answer: 0,
        explain: '청금석이라는 파란 보석을 갈아 만들었는데, 바다 건너에서 들여와야 했어요. 금보다 비쌌대요!',
        hint: '"마린"은 바다와 관련된 말이에요.' },
      { id: 'q_cu_r7', type: 'ox', source: 'video', videoId: 'rainbow',
        q: '알록달록한 무지개산은 남미 안데스산맥에 여러 곳 있다.',
        choices: OX, answer: 0,
        explain: '페루뿐 아니라 아르헨티나, 칠레에도 있어요. 아르헨티나에는 "14색 산"도 있대요.',
        hint: '안데스산맥은 아주 길어요.' },

      { id: 'q_cu_e1', type: 'mc', source: 'video', videoId: 'rainbow', cardId: 'card_cu_rust',
        q: '빨간 물감을 만들려면 어느 층 흙을 써야 할까?',
        choices: ['녹슨 철이 많은 빨간 층', '하얀 모래가 쌓인 층', '초록 광물이 든 층'],
        answer: 0,
        explain: '자전거가 녹슬면 붉어지듯, 철이 산소와 만나 녹슬면 빨간색이 돼요.',
        hint: '녹슨 못은 무슨 색이죠?' },
      { id: 'q_cu_e2', type: 'mc', source: 'video', videoId: 'rainbow',
        q: '흰색 물감은 어느 층 흙으로 만들까?',
        choices: ['하얀 모래와 석회가 쌓인 층', '녹슨 철이 많은 빨간 층', '초록 광물이 들어 있는 깊은 층'],
        answer: 0,
        explain: '호수가 넓어질 때 강물이 실어 온 하얀 모래와 석회 성분이 쌓여 흰 층이 됐어요.',
        hint: '하얀 모래사장을 떠올려 봐요.' },
      { id: 'q_cu_e3', type: 'mc', source: 'video', videoId: 'rainbow',
        q: '무지개산이 남미에 유난히 많은 이유는?',
        choices: ['바다 밑 땅판이 대륙을 밀어 올려서', '남미 하늘에 무지개가 아주 자주 떠서', '옛날 사람들이 산을 색칠해서'],
        answer: 0,
        explain: '나스카판이 남미 밑으로 파고들며 대륙 안쪽 깊숙이까지 땅을 밀어 올리고 접었어요. 그래서 색 층이 비스듬히 드러났어요.',
        hint: '줄무늬를 기울게 만든 힘을 생각해 봐요.' },

      /* ===== 우유니 ===== */
      { id: 'q_uy_l1', type: 'mc', source: 'video', videoId: 'uyuni', cardId: 'card_uy_salt',
        q: '세계에서 가장 큰 소금사막, 우유니는 어느 나라에 있을까?',
        choices: ['볼리비아', '이집트', '오스트레일리아'],
        answer: 0,
        explain: '우유니는 남미 볼리비아의 높은 고원에 있어요. 넓이가 제주도의 5배가 넘어요!',
        hint: '지금 우리가 있는 나라예요.' },
      { id: 'q_uy_l2', type: 'mc', source: 'video', videoId: 'uyuni',
        q: '비 오는 계절에 우유니가 특히 유명한 이유는?',
        choices: ['얕은 물이 거울처럼 하늘을 비춰서', '하얀 눈이 소금 위에 쌓여서', '땅에서 뜨거운 물이 솟아서'],
        answer: 0,
        explain: '소금 땅이 아주 평평해서 물이 얇게 고이면 거대한 거울이 돼요. 하늘과 땅이 똑같이 보여요.',
        hint: '잔잔한 물은 무엇처럼 보일까요?' },
      { id: 'q_uy_l3', type: 'mc', source: 'video', videoId: 'uyuni',
        q: '옛날 이곳 호수는 가장 깊을 때 140m였어요. 어느 정도일까?',
        choices: ['40층 빌딩이 다 잠길 만큼', '어른 무릎이 잠길 만큼', '동네 수영장 정도'],
        answer: 0,
        explain: '빙하기에는 비가 지금보다 훨씬 많이 와서, 지금 소금사막 자리에 40층 빌딩이 잠길 만큼 물이 찼어요.',
        hint: '140m는 정말 깊어요!' },

      { id: 'q_uy_r1', type: 'ox', source: 'video', videoId: 'uyuni',
        q: '우유니 소금사막은 옛날에 바다였다.',
        choices: OX, answer: 1,
        explain: '바다 생물 화석이 하나도 안 나왔어요. 여기는 빗물과 녹은 얼음물이 고인 아주 큰 호수였어요.',
        hint: '땅속에서 조개 화석이 나왔을까요?' },
      { id: 'q_uy_r2', type: 'mc', source: 'video', videoId: 'uyuni',
        q: '빗물이 고인 호수가 어떻게 짠 소금사막이 됐을까?',
        choices: ['물이 못 빠져나가고 증발만 해서', '누가 소금을 잔뜩 부어서', '먼 바닷물이 강을 타고 올라와서'],
        answer: 0,
        explain: '산에 둘러싸여 물이 나갈 곳이 없었어요. 햇볕에 물만 날아가고 소금은 남아 차곡차곡 쌓였어요.',
        hint: '소금물을 햇볕에 두면 어떻게 될까요?' },
      { id: 'q_uy_r3', type: 'mc', source: 'video', videoId: 'uyuni',
        q: '소금의 재료(나트륨)는 어디서 왔을까?',
        choices: ['화산 암석이 빗물에 녹아서', '바닷바람에 실려 와서', '별똥별이 떨어져서'],
        answer: 0,
        explain: '안데스 화산 암석에 든 성분이 빗물에 녹아 흘러들고, 화산 가스와 온천에서 나온 성분과 만나 소금이 됐어요.',
        hint: '우유니 주변에는 화산이 많아요.' },
      { id: 'q_uy_r4', type: 'mc', source: 'video', videoId: 'uyuni',
        q: '그렇게 큰 호수가 왜 말라 버렸을까?',
        choices: ['빙하기가 끝나 건조해져서', '사람들이 물을 다 끌어 써서', '지진으로 땅이 갈라져서'],
        answer: 0,
        explain: '약 1만 3천 년 전 빙하기가 끝나며 날씨가 건조해졌어요. 낮은 곳에 있던 우유니는 바짝 말라 소금만 남았어요.',
        hint: '비가 많이 오던 시절이 끝났어요.' },
      { id: 'q_uy_r5', type: 'mc', source: 'video', videoId: 'uyuni', cardId: 'card_uy_lithium',
        q: '우유니 소금 아래에 많은 "리튬"은 어디에 쓰일까?',
        choices: ['휴대폰과 전기차 배터리', '음식에 넣는 조미료', '건물을 짓는 시멘트'],
        answer: 0,
        explain: '리튬은 배터리를 만드는 중요한 재료예요. 볼리비아는 세계 리튬의 많은 양을 갖고 있어요.',
        hint: '충전하는 물건과 관련 있어요.' },
      { id: 'q_uy_r6', type: 'mc', source: 'video', videoId: 'uyuni', cardId: 'card_uy_cactus',
        q: '소금사막 섬의 거대 선인장은 1년에 얼마나 자랄까?',
        choices: ['약 1cm', '약 1m', '약 10cm'],
        answer: 0,
        explain: '1년에 1cm씩 아주 천천히 자라요. 그래서 12m짜리 선인장은 1,200살쯤 됐대요!',
        hint: '아주아주 느리게 자라요.' },
      { id: 'q_uy_r7', type: 'mc', source: 'video', videoId: 'uyuni',
        q: '옛날 지질학자는 화산 중턱의 하얀 줄무늬를 보고 무엇을 알아챘을까?',
        choices: ['옛날 호숫물이 찼던 흔적', '누가 분필로 그은 낙서', '녹은 눈이 흘러간 자국'],
        answer: 0,
        explain: '소금사막보다 훨씬 높은 곳에 물결 자국이 계단처럼 남아 있었어요. 옛날 호수가 그만큼 컸다는 증거예요.',
        hint: '욕조에 물때 자국이 남는 걸 떠올려 봐요.' },

      { id: 'q_uy_e1', type: 'mc', source: 'video', videoId: 'uyuni',
        q: '정말 바다였다면, 땅을 깊이 팠을 때 무엇이 나와야 할까?',
        choices: ['바다 생물 화석', '공룡 알 화석', '반짝이는 금덩이'],
        answer: 0,
        explain: '바다였다면 바다에 살던 생물의 흔적이 화석으로 남아 있어야 해요.',
        hint: '바다에 사는 생물을 떠올려 봐요.' },
      { id: 'q_uy_e2', type: 'mc', source: 'video', videoId: 'uyuni',
        q: '과학자들이 땅을 121m 깊이까지 파서 수천 개를 조사했어요. 결과는?',
        choices: ['바다 생물 화석이 하나도 없었다', '고래 뼈 화석이 잔뜩 나왔다', '조개껍데기가 층층이 나왔다'],
        answer: 0,
        explain: '조개껍데기도, 물고기 뼈도 없었어요. 그러니 바다였던 적이 없는 거예요!',
        hint: '페드로 아저씨 말이 틀렸을 수도 있어요.' },
      { id: 'q_uy_e3', type: 'mc', source: 'video', videoId: 'uyuni', cardId: 'card_uy_stromatolite',
        q: '섬의 산호처럼 생긴 구멍 숭숭 바위의 정체는?',
        choices: ['작은 생물이 쌓아 만든 돌', '옛날 바다에 살던 진짜 산호', '화산에서 날아온 돌'],
        answer: 0,
        explain: '스트로마톨라이트는 호수 속 작은 생물들이 층층이 쌓아 만든 돌이에요. 산호가 아니니까 여기가 호수였다는 증거예요.',
        hint: '산호처럼 보이지만 산호가 아니래요.' },

      /* ===== 카나이마 · 테이블산 ===== */
      { id: 'q_ca_l1', type: 'mc', source: 'video', videoId: 'tepui', cardId: 'card_ca_angel',
        q: '세계에서 가장 높은 폭포는?',
        choices: ['앙헬 폭포', '나이아가라 폭포', '이구아수 폭포'],
        answer: 0,
        explain: '앙헬 폭포는 979m로, 나이아가라 폭포보다 15배도 넘게 높아요.',
        hint: '지금 보고 있는 폭포예요!' },
      { id: 'q_ca_l2', type: 'mc', source: 'video', videoId: 'tepui',
        q: '앙헬 폭포라는 이름은 어디서 왔을까?',
        choices: ['발견한 비행사의 이름', '폭포에 산다는 천사', '물 떨어지는 소리'],
        answer: 0,
        explain: '1933년 비행사 지미 엔젤이 정글 위를 날다가 발견했어요. "엔젤"을 스페인어로 "앙헬"이라고 해요.',
        hint: '발견한 사람과 관련 있어요.' },
      { id: 'q_ca_l3', type: 'mc', source: 'video', videoId: 'tepui', cardId: 'card_ca_tepui',
        q: '로라이마산 꼭대기는 어떤 모양일까?',
        choices: ['식탁처럼 평평하다', '뾰족한 삼각형이다', '둥그런 공 모양이다'],
        answer: 0,
        explain: '꼭대기는 칼로 자른 듯 평평하고, 사방은 1,000m 가까운 절벽이에요. 이런 산을 "테푸이"라고 해요.',
        hint: '"테이블산"이라는 별명이 있어요.' },

      { id: 'q_ca_r1', type: 'mc', source: 'video', videoId: 'tepui',
        q: '로라이마 같은 식탁 산은 어떻게 생겨났을까?',
        choices: ['큰 모래 고원이 깎이고 남아서', '화산이 여러 번 폭발해서', '땅이 위로 불쑥 솟아서'],
        answer: 0,
        explain: '솟아오른 산이 아니라 깎이고 남은 산이에요. 약 18억 년 전 쌓인 큰 모래 고원이 100개 넘는 조각으로 나뉘었어요.',
        hint: '생겨난 게 아니라 남은 거래요.' },
      { id: 'q_ca_r2', type: 'mc', source: 'video', videoId: 'tepui',
        q: '빗물은 고원을 어떻게 깎았을까?',
        choices: ['갈라진 틈을 따라 옆을 깎았다', '꼭대기를 위에서부터 조금씩 깎았다', '바위를 하나도 못 깎았다'],
        answer: 0,
        explain: '바위에 난 세로 틈으로 빗물이 스며 옆을 깎았어요. 그래서 절벽이 한 칸씩 뒤로 물러났어요.',
        hint: '케이크에 칼집을 내면 거기부터 갈라져요.' },
      { id: 'q_ca_r3', type: 'mc', source: 'video', videoId: 'tepui',
        q: '오랫동안 깎였는데도 꼭대기가 평평하게 남은 이유는?',
        choices: ['단단한 돌층이 모자처럼 덮어서', '사람들이 꼭대기를 다듬어서', '얼음이 늘 꼭대기를 덮어서'],
        answer: 0,
        explain: '꼭대기에는 아주 단단한 사암층이 있어요. 단단한 모자가 윗면을 지켜 준 셈이에요.',
        hint: '머리를 지켜 주는 건 뭘까요?' },
      { id: 'q_ca_r4', type: 'mc', source: 'video', videoId: 'tepui',
        q: '테푸이 꼭대기를 "하늘섬"이라고 부르는 이유는?',
        choices: ['절벽에 둘러싸여 떨어져 있어서', '구름 위에 둥둥 떠 있어서', '하늘에서 떨어진 산이라서'],
        answer: 0,
        explain: '갈라파고스가 바다로 둘러싸인 섬이라면, 테푸이 꼭대기는 절벽으로 둘러싸인 섬이에요.',
        hint: '섬은 무엇에 둘러싸여 있나요?' },
      { id: 'q_ca_r5', type: 'ox', source: 'video', videoId: 'tepui',
        q: '로라이마산의 검정두꺼비와 10km 떨어진 옆 산의 두꺼비는 같은 종이다.',
        choices: OX, answer: 1,
        explain: '산마다 따로 떨어져 오랫동안 살면서 서로 다른 종이 됐어요.',
        hint: '하늘섬마다 따로 살았어요.' },
      { id: 'q_ca_r6', type: 'mc', source: 'video', videoId: 'tepui', cardId: 'card_ca_plant',
        q: '테푸이 꼭대기에 벌레를 잡아먹는 식물이 많은 이유는?',
        choices: ['흙에 영양분이 부족해서', '벌레가 너무 많아 귀찮아서', '햇빛이 거의 들지 않아서'],
        answer: 0,
        explain: '꼭대기 흙에는 영양분이 적어요. 그래서 벌레를 잡아 영양분을 얻도록 진화한 식물이 많아요.',
        hint: '식물도 영양분이 필요해요.' },
      { id: 'q_ca_r7', type: 'mc', source: 'video', videoId: 'tepui',
        q: '옛날에 두꺼비들이 다른 산으로 건너갈 수 있었던 때는?',
        choices: ['빙하기에 산 아래가 숲이 됐을 때', '사람이 산 사이에 다리를 놓았을 때', '큰 새가 두꺼비를 물어 옮겼을 때'],
        answer: 0,
        explain: '빙하기에 날씨가 서늘해지자 산 아래 평원이 두꺼비가 살기 좋은 숲이 됐어요. 그 길로 건너갔대요.',
        hint: '날씨가 추워졌던 시절이에요.' },

      { id: 'q_ca_e1', type: 'mc', source: 'video', videoId: 'tepui', cardId: 'card_ca_toad',
        q: '로라이마 검정두꺼비는 어떻게 태어날까?',
        choices: ['올챙이 없이 작은 두꺼비로', '알에서 올챙이로 태어나', '어미 등에서 알로 태어나'],
        answer: 0,
        explain: '몸길이 약 2cm인 이 두꺼비는 올챙이 시기 없이 바로 작은 두꺼비로 태어나요. 빨리 뛰지도 못해요.',
        hint: '보통 개구리와 다르대요.' },
      { id: 'q_ca_e2', type: 'mc', source: 'video', videoId: 'tepui',
        q: '두꺼비를 옆 산에 데려다주면 어떨까?',
        choices: ['원래 산에 둔다, 산마다 종이 달라서', '옆 산에 데려다준다, 거기가 더 넓어서', '집에 데려가 키운다, 안전해서'],
        answer: 0,
        explain: '산마다 그곳에 맞게 진화한 다른 종이 살아요. 섞이면 원래 살던 생물에게 문제가 생길 수 있어요.',
        hint: '옆 산 두꺼비는 다른 종이었죠?' },
      { id: 'q_ca_e3', type: 'mc', source: 'video', videoId: 'tepui',
        q: '이 두꺼비가 혼자 산 아래로 내려가지 못하는 이유는?',
        choices: ['산 아래는 덥고 건조해서', '산 아래는 너무 추워서', '산 아래는 늘 눈이 쌓여서'],
        answer: 0,
        explain: '테푸이 두꺼비는 서늘하고 축축한 곳에서만 살 수 있어요. 지금 산 아래는 덥고 건조한 초원이에요.',
        hint: '꼭대기와 아래의 날씨가 달라요.' },

      /* ===== 갈라파고스 · 바다이구아나 ===== */
      { id: 'q_ga_l1', type: 'mc', source: 'video', videoId: 'iguana', cardId: 'card_ga_marine',
        q: '바다이구아나는 어떤 점이 특별할까?',
        choices: ['바다에 사는 유일한 도마뱀', '날개로 나는 유일한 도마뱀', '불을 뿜는 유일한 도마뱀'],
        answer: 0,
        explain: '도마뱀은 7천 종이 넘지만, 바다에 들어가 먹이를 먹는 건 바다이구아나뿐이에요.',
        hint: '이름에 답이 있어요!' },
      { id: 'q_ga_l2', type: 'mc', source: 'video', videoId: 'iguana',
        q: '아침마다 바다이구아나가 바위에 누워 꼼짝 안 하는 이유는?',
        choices: ['바다에 가기 전 몸을 데우려고', '밤새 사냥해서 피곤해서', '적에게 죽은 척하려고'],
        answer: 0,
        explain: '파충류는 스스로 몸을 데우지 못해요. 햇볕으로 체온을 35도 넘게 올려야 바다에서 잘 움직일 수 있어요.',
        hint: '준비 운동 같은 거예요.' },
      { id: 'q_ga_l3', type: 'mc', source: 'video', videoId: 'iguana',
        q: '바다이구아나의 피부가 까만 이유는?',
        choices: ['햇빛을 잘 빨아들이려고', '흙탕물에서 매일 놀아서', '밤에만 돌아다녀서'],
        answer: 0,
        explain: '검은색은 햇빛을 잘 흡수해요. 여름에 검은 옷이 더 뜨거운 것과 같아요.',
        hint: '여름에 검은 옷을 입으면 어때요?' },

      { id: 'q_ga_r1', type: 'mc', source: 'video', videoId: 'iguana',
        q: '바다이구아나가 주로 먹는 것은?',
        choices: ['바위에 붙은 해조류', '작은 물고기와 새우', '섬에 자라는 선인장'],
        answer: 0,
        explain: '바다이구아나는 바위에 붙은 짧은 해조류를 뜯어 먹어요. 선인장을 먹는 건 육지이구아나예요.',
        hint: '바다에서 자라는 풀이에요.' },
      { id: 'q_ga_r2', type: 'mc', source: 'video', videoId: 'iguana',
        q: '바다이구아나의 짧고 뭉툭한 주둥이는 어디에 좋을까?',
        choices: ['바위의 해조류 긁어 먹기', '모래 속에 굴 파기', '물고기 꽉 물기'],
        answer: 0,
        explain: '바위에 딱 붙은 해조류를 이빨로 긁어내기 좋은 모양이에요. 이름도 "뭉툭한 주둥이"라는 뜻이래요.',
        hint: '먹이를 먹는 방법과 관련 있어요.' },
      { id: 'q_ga_r3', type: 'mc', source: 'video', videoId: 'iguana',
        q: '바다이구아나는 물속에서 심장을 어떻게 할까?',
        choices: ['천천히 뛰게 해 아낀다', '잠깐 완전히 멈춘다', '아주 빨리 뛰게 만든다'],
        answer: 0,
        explain: '심장을 천천히 뛰게 하고 피부로 가는 피를 줄여요. 그러면 산소도 아끼고 차가운 물에 열도 덜 빼앗겨요.',
        hint: '아껴 쓰는 작전이에요.' },
      { id: 'q_ga_r4', type: 'mc', source: 'video', videoId: 'iguana', cardId: 'card_ga_shrink',
        q: '엘니뇨로 바다가 따뜻해져 먹이가 부족하면 바다이구아나는?',
        choices: ['몸길이를 줄였다 다시 커진다', '먹이가 올 때까지 겨울잠을 잔다', '먹이를 찾아 다른 섬으로 간다'],
        answer: 0,
        explain: '먹이가 없으면 뼈까지 줄여서 몸길이를 최대 20%나 줄여요. 먹이가 돌아오면 다시 커져요.',
        hint: '정말 놀라운 능력이래요!' },
      { id: 'q_ga_r5', type: 'mc', source: 'video', videoId: 'iguana',
        q: '과학자들은 바다이구아나 조상이 어떻게 갈라파고스에 왔다고 생각할까?',
        choices: ['떠내려온 나무 뗏목을 타고', '먼 바다를 직접 헤엄쳐서 건너', '큰 새의 발에 매달려서'],
        answer: 0,
        explain: '큰 폭풍에 뽑힌 나무에 이구아나가 올라타 먼 섬까지 간 일이 실제로 있었대요. 조상도 그렇게 왔을 거래요.',
        hint: '폭풍에 뽑힌 나무를 생각해 봐요.' },
      { id: 'q_ga_r6', type: 'mc', source: 'video', videoId: 'iguana', cardId: 'card_ga_darwin',
        q: '1835년 바다이구아나를 처음 보고 일기에 "못생겼다"고 쓴 과학자는?',
        choices: ['찰스 다윈', '아이작 뉴턴', '토머스 에디슨'],
        answer: 0,
        explain: '다윈은 처음엔 못생겼다고 했지만, 물속에서 헤엄을 아주 잘하는 걸 보고 깜짝 놀랐대요.',
        hint: '갈라파고스 하면 떠오르는 과학자예요.' },
      { id: 'q_ga_r7', type: 'ox', source: 'video', videoId: 'iguana',
        q: '바다이구아나와 가장 가까운 친척은 선인장을 먹는 갈라파고스 육지이구아나다.',
        choices: OX, answer: 0,
        explain: '약 450만 년 전 한 무리가 둘로 나뉘어, 한쪽은 바다로, 한쪽은 육지에 남았어요.',
        hint: '같은 섬에 사는 이구아나예요.' },
      { id: 'q_ga_r8', type: 'mc', source: 'video', videoId: 'iguana',
        q: '바다이구아나를 지키려면 어떻게 해야 할까?',
        choices: ['바다에 쓰레기와 기름을 막는다', '섬에 고양이를 더 데려간다', '해조류를 몽땅 뽑아 준다'],
        answer: 0,
        explain: '바다이구아나는 보호가 필요한 동물이에요. 쥐·고양이, 기름과 플라스틱, 뜨거워지는 바다가 위협이에요.',
        hint: '바다를 깨끗하게!' },

      { id: 'q_ga_e1', type: 'mc', source: 'video', videoId: 'iguana', cardId: 'card_ga_salt',
        q: '바다이구아나가 코로 "에취!" 뿜는 것은 무엇일까?',
        choices: ['몸속 소금을 모은 소금물', '감기 때문에 나온 콧물', '화가 나서 뿜는 침'],
        answer: 0,
        explain: '코 안의 소금샘이 몸에 들어온 소금을 진한 소금물로 모아 밖으로 뿜어요. 머리 위 하얀 가루는 마른 소금이에요.',
        hint: '머리 위 하얀 가루가 단서예요.' },
      { id: 'q_ga_e2', type: 'mc', source: 'video', videoId: 'iguana',
        q: '소금은 왜 바다이구아나 몸속에 들어갔을까?',
        choices: ['해조류를 먹다 바닷물을 삼켜서', '소금을 좋아해서 바위를 핥아 먹어서', '바닷바람을 들이마셔서'],
        answer: 0,
        explain: '바닷속 해조류를 먹다 보면 짠 바닷물도 꿀꺽하게 돼요. 그래서 소금을 빼는 장치가 꼭 필요해요.',
        hint: '바다에서 밥을 먹으면 어떻게 될까요?' },
      { id: 'q_ga_e3', type: 'mc', source: 'general', videoId: null,
        q: '아프지 않은 야생 이구아나를 만나면 어떻게 하는 게 좋을까?',
        choices: ['멀리서 조용히 지켜본다', '안아서 병원에 데려간다', '과자를 나눠 주며 달랜다'],
        answer: 0,
        explain: '갈라파고스에서는 야생 동물을 만지거나 먹이를 주면 안 돼요. 거리를 두고 지켜보는 게 동물을 돕는 거예요.',
        hint: '야생 동물에게는 거리가 필요해요.' }
    ],

    /* ------------------------------------------------------------------ */
    /* 아이템 (slot: hat | face | neck | body | back | hand)                */
    /* ------------------------------------------------------------------ */
    items: [
      { id: 'drone',         name: '드론',             emoji: '🚁', slot: 'hand', description: '하늘에서 나스카 그림을 내려다볼 수 있어요.' },
      { id: 'explorer_hat',  name: '탐험가 모자',       emoji: '🧢', slot: 'hat',  price: 50, description: '사막의 뜨거운 햇볕을 막아 줘요.' },
      { id: 'palette',       name: '무지개 팔레트',     emoji: '🎨', slot: 'hand', description: '무지개산 흙으로 만든 물감이 담겨 있어요.' },
      { id: 'alpaca_hat',    name: '알파카 털모자',     emoji: '🧶', slot: 'hat',  price: 60, description: '귀까지 덮는 안데스 털모자예요.' },
      { id: 'poncho',        name: '판초',             emoji: '🟥', slot: 'body', price: 80, description: '머리를 쏙 넣어 입는 따뜻한 안데스 망토예요.' },
      { id: 'sunglasses',    name: '선글라스',          emoji: '🕶️', slot: 'face', description: '하얀 소금이 반사하는 눈부신 햇빛을 막아 줘요.' },
      { id: 'salt_necklace', name: '소금 결정 목걸이',   emoji: '💎', slot: 'neck', price: 40, description: '반짝이는 네모 소금 결정이 달려 있어요.' },
      { id: 'raincoat',      name: '비옷',             emoji: '🧥', slot: 'body', description: '비가 자주 오는 테푸이에서 꼭 필요해요.' },
      { id: 'toad_badge',    name: '두꺼비 배지',       emoji: '🐸', slot: 'body', price: 40, description: '손톱만 한 로라이마 검정두꺼비 배지예요.' },
      { id: 'snorkel',       name: '스노클 마스크',     emoji: '🤿', slot: 'face', description: '바닷속에서 헤엄치는 이구아나를 볼 수 있어요.' },
      { id: 'iguana_bag',    name: '이구아나 인형 가방', emoji: '🦎', slot: 'back', price: 70, description: '등에 매달린 귀여운 바다이구아나 인형이에요.' },
      { id: 'monkey_tshirt',        name: '원숭이 그림 티셔츠', emoji: '👕', slot: 'body', price: 60, description: '나스카 원숭이 그림이 그려진 티셔츠예요.' },
      { id: 'hummingbird_necklace', name: '벌새 목걸이',       emoji: '🐦', slot: 'neck', price: 40, description: '나스카 벌새 그림을 본뜬 목걸이예요.' },
      { id: 'sand_goggles',         name: '모래바람 고글',     emoji: '🥽', slot: 'face', price: 50, description: '사막 모래바람에서 눈을 지켜 줘요.' },
      { id: 'pan_flute',            name: '팬플루트',          emoji: '🎶', slot: 'hand', price: 50, description: '갈대 관을 나란히 묶은 안데스 피리예요.' },
      { id: 'llama_bag',            name: '라마 인형 가방',     emoji: '🦙', slot: 'back', price: 70, description: '복슬복슬한 라마 인형이 등에 매달려요.' },
      { id: 'salt_cap',             name: '소금사막 챙모자',    emoji: '👒', slot: 'hat',  price: 50, description: '하얀 소금사막의 햇볕을 가려 주는 넓은 챙모자예요.' },
      { id: 'flamingo_bag',         name: '플라밍고 가방',      emoji: '🦩', slot: 'back', price: 70, description: '분홍 플라밍고 모양 가방이에요.' },
      { id: 'cactus_staff',         name: '선인장 지팡이',      emoji: '🌵', slot: 'hand', price: 50, description: '거대 선인장을 닮은 초록 지팡이예요(가시는 없어요).' },
      { id: 'jungle_hat',           name: '정글 탐험 모자',     emoji: '🪖', slot: 'hat',  price: 50, description: '정글 탐험가들이 쓰는 둥근 모자예요.' },
      { id: 'binoculars',           name: '쌍안경',            emoji: '🔭', slot: 'neck', price: 60, description: '멀리 있는 폭포와 새를 볼 수 있어요.' },
      { id: 'canoe_paddle',         name: '카누 노',           emoji: '🛶', slot: 'hand', price: 50, description: '강을 거슬러 앙헬 폭포로 가는 카누의 노예요.' },
      { id: 'turtle_hat',           name: '거북 등딱지 모자',   emoji: '🐢', slot: 'hat',  price: 60, description: '갈라파고스 땅거북 등딱지 모양 모자예요.' },
      { id: 'darwin_notebook',      name: '다윈 관찰 수첩',     emoji: '📓', slot: 'hand', price: 40, description: '다윈처럼 동물을 관찰해 적는 수첩이에요.' },
      { id: 'shell_necklace',       name: '조개 목걸이',        emoji: '🐚', slot: 'neck', price: 40, description: '바닷가 조개로 만든 목걸이예요.' }
    ],

    /* ------------------------------------------------------------------ */
    /* 도감 카드                                                            */
    /* ------------------------------------------------------------------ */
    cards: [
      { id: 'card_nz_lines',  name: '나스카 땅 그림', emoji: '🗿', videoId: 'nazca', fact: '약 2,000년 전, 사막의 검붉은 돌을 치워 그린 거대한 그림이에요.' },
      { id: 'card_nz_monkey', name: '원숭이 그림',   emoji: '🐒', videoId: 'nazca', fact: '사막에 없는 숲 동물 그림. 비를 바라는 마음이 담겼을 거래요.' },
      { id: 'card_nz_ai',     name: 'AI 탐정',      emoji: '🤖', videoId: 'nazca', fact: 'AI 덕분에 6개월 만에 새 그림 303개를 찾았어요.' },

      { id: 'card_cu_rainbow', name: '비니쿤카',     emoji: '🌈', videoId: 'rainbow', fact: '층마다 다른 광물이 쌓이고 기울어져 생긴 무지개산이에요.' },
      { id: 'card_cu_rust',    name: '녹슨 철(산화철)', emoji: '🟥', videoId: 'rainbow', fact: '철이 산소를 만나 녹슬면 빨간색이 돼요.' },
      { id: 'card_cu_paint',   name: '울트라마린',    emoji: '🟦', videoId: 'rainbow', fact: '"바다 건너에서 온" 파란색. 보석을 갈아 만들어 금보다 비쌌어요.' },

      { id: 'card_uy_salt',         name: '우유니 소금사막', emoji: '🧂', videoId: 'uyuni', fact: '바다가 아니라 거대한 호수가 말라서 생긴 세계 최대 소금사막이에요.' },
      { id: 'card_uy_stromatolite', name: '스트로마톨라이트', emoji: '🪨', videoId: 'uyuni', fact: '작은 생물들이 층층이 쌓아 만든 돌. 산호처럼 생겼지만 산호가 아니에요.' },
      { id: 'card_uy_cactus',       name: '1,200살 선인장', emoji: '🌵', videoId: 'uyuni', fact: '1년에 1cm씩 자라 12m가 된 거대 선인장이에요.' },
      { id: 'card_uy_lithium',      name: '리튬',          emoji: '🔋', videoId: 'uyuni', fact: '소금 아래 숨은 보물. 휴대폰과 전기차 배터리 재료예요.' },

      { id: 'card_ca_tepui', name: '로라이마산',      emoji: '⛰️', videoId: 'tepui', fact: '솟은 산이 아니라 깎이고 남은 식탁 모양 산(테푸이)이에요.' },
      { id: 'card_ca_angel', name: '앙헬 폭포',       emoji: '💧', videoId: 'tepui', fact: '높이 979m, 세계에서 가장 높은 폭포예요.' },
      { id: 'card_ca_toad',  name: '로라이마 검정두꺼비', emoji: '🐸', videoId: 'tepui', fact: '몸길이 약 2cm. 올챙이 시절 없이 작은 두꺼비로 태어나요.' },
      { id: 'card_ca_plant', name: '벌레잡이 식물',    emoji: '🪴', videoId: 'tepui', fact: '영양분이 부족한 꼭대기에서 벌레를 잡아 영양분을 얻어요.' },

      { id: 'card_ga_marine', name: '바다이구아나', emoji: '🦎', videoId: 'iguana', fact: '세상에서 유일하게 바다에서 먹이를 먹는 도마뱀이에요.' },
      { id: 'card_ga_salt',   name: '소금 재채기', emoji: '🤧', videoId: 'iguana', fact: '코의 소금샘으로 몸속 소금을 "에취!" 뿜어내요.' },
      { id: 'card_ga_shrink', name: '줄어드는 몸', emoji: '📏', videoId: 'iguana', fact: '먹이가 부족하면 뼈까지 줄여 몸길이를 최대 20% 줄여요.' },
      { id: 'card_ga_darwin', name: '찰스 다윈',   emoji: '🧔', videoId: 'iguana', fact: '1835년 갈라파고스에서 바다이구아나를 관찰한 과학자예요.' }
    ]
  };
})();
