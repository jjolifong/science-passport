/*
 * 과학 여권 ✈️ — 2장 북중미 편 콘텐츠 데이터 (v1.2 초안)
 *
 * 작성: 콘텐츠 작가(기획 보조) / 출처: 유튜브 '과학드림' 영상 8편 (2026년 공개)
 * - 자동 자막에서 사실만 골라 초등 2~3학년 눈높이로 다시 썼습니다. 자막 문장을 옮기지 않았습니다.
 * - 자막의 받아쓰기 오류(이름·용어)는 바로잡았고, 숫자·연도가 확실하지 않은 사실은 문제로 쓰지 않았습니다.
 * - mc(3지선다) 문제는 정답이 항상 0번입니다. 화면에 낼 때 반드시 섞으세요.
 * - ox 문제는 choices 순서를 바꾸지 마세요.
 * - source: 'video' = 영상에서 나온 사실, 'general' = 영상 밖의 일반 상식(안전·생활 정보)
 * - economy·items는 기획자가 따로 넣습니다. 가게(shop)는 비워 두었습니다.
 * - 메뉴 가격·배부름은 economy 기준(기획서 5-2)을 따르므로 여기에는 넣지 않았습니다.
 * - 개발자는 문장을 고치지 말고, 이상하면 기획자에게 알려주세요.
 */
window.SP_CONTENT = window.SP_CONTENT || { regions: {} };

(function () {
  var OX = ['⭕ 맞아요', '❌ 아니에요'];

  window.SP_CONTENT.regions.northAmerica = {
    id: 'northAmerica',
    name: '북중미',
    chapter: 2,

    route: ['cancun', 'mexicocity', 'deathvalley', 'wyoming', 'florida', 'incheonReturn2'],

    videos: {
      chicxulub:  { title: '백악기 대멸종은 어떻게 마야 문명을 탄생시켰을까?｜나비효과 미쳤다..ㄷㄷ', url: 'https://www.youtube.com/watch?v=5nipp48v6b0', date: '2026-01-09' },
      corn:       { title: '아니다, 옥수수가 인간을 길들인 건가? (ft.옥수수의 진화)', url: 'https://www.youtube.com/watch?v=YwtUidvUjkk', date: '2026-07-31' },
      screwworm:  { title: '미국이 매주 5천만 마리의 파리를 숲에 살포하는 이유!', url: 'https://www.youtube.com/watch?v=hRTTUnNt8gw', date: '2026-04-24' },
      pupfish:    { title: '그것도 물고기가... 200마리도 안 남은 물고기의 사막 고립기!', url: 'https://www.youtube.com/watch?v=yviSHdii6f0', date: '2026-04-03' },
      mummy:      { title: '피부와 발굽까지 완벽히 보존된 공룡 에드몬토사우루스! (ft.공룡 미라 zone)', url: 'https://www.youtube.com/watch?v=6uABQFVeAmc', date: '2026-08-28' },
      camel:      { title: '옛날 옛적, 낙타와 라마가 미국에 살았던 시절의 이야기!', url: 'https://www.youtube.com/watch?v=nm2f8NrsX94', date: '2026-10-02' },
      snail:      { title: '아프리카왕달팽이가 아프리카를 벗어나면 벌어지는 일!', url: 'https://www.youtube.com/watch?v=_vBhyptG77I', date: '2026-12-04' },
      units:      { title: '이게 고작 단위 하나 때문이라고? (ft. 우주 개발 최악의 사고들)', url: 'https://www.youtube.com/watch?v=yJrsZ5Y72RU', date: '2026-07-24' }
    },

    /* ------------------------------------------------------------------ */
    /* 도시                                                                */
    /* ------------------------------------------------------------------ */
    cities: [
      /* ---------- 6. 칸쿤·유카탄 (멕시코) ---------- */
      {
        id: 'cancun', name: '칸쿤·유카탄', country: '멕시코', flag: '🇲🇽',
        lat: 21.16, lon: -86.85, videoId: 'chicxulub',
        intro: '숲 곳곳에 맑은 물이 고인 땅속 샘이 숨어 있어요. 그런데 이 샘이 공룡 멸종과 관련 있대요!',
        ticketToNext: 60,
        restaurant: {
          name: '숲속 식당 "세노테"',
          host: { emoji: '👩‍🍳', name: '이첼 아주머니' },
          menu: [
            { tier: 'free',   name: '물과 빵', emoji: '🍞' },
            { tier: 'easy',   name: '나초와 과카몰레', emoji: '🥑' },
            { tier: 'medium', name: '소파 데 리마 (라임 수프)', emoji: '🍋' },
            { tier: 'hard',   name: '코치니타 피빌 (바나나잎 돼지고기 구이)', emoji: '🍖' }
          ]
        },
        landmark: {
          name: '세노테(땅속 샘) 수영', emoji: '🏊',
          description: '숲 바닥에 뻥 뚫린 구멍 아래로 내려가면 바닥까지 보이는 맑은 물이 있어요. 햇빛이 물속으로 기둥처럼 쏟아져요. 이 물은 땅속 동굴을 따라 아주 멀리까지 이어져 있대요.',
          questions: ['q_cn_l1', 'q_cn_l2', 'q_cn_l3']
        },
        event: {
          title: '강 없는 땅의 큰 도시',
          host: { emoji: '👵', name: '마야 후손 이시도라 할머니' },
          intro: '"우리 조상 마야 사람들은 강 하나 없는 이 땅에 커다란 도시를 지었단다. 물도 없이 어떻게 그랬을까? 같이 수수께끼를 풀어 보겠니?"',
          steps: [
            { scene: '할머니가 세계 지도를 펼쳐요. "이집트, 인도, 중국의 옛 도시들 옆에는 공통으로 뭐가 있을까?"', questionId: 'q_cn_e1' },
            { scene: '"그런데 유카탄에는 강이 하나도 없어. 그럼 우리 조상들은 물을 어디서 구했을까?" 할머니가 숲속 구멍을 가리켜요.', questionId: 'q_cn_e2' },
            { scene: '할머니가 하늘에서 찍은 사진을 보여 줘요. 세노테들이 반달처럼 휘어진 커다란 고리 모양으로 줄지어 있어요!', questionId: 'q_cn_e3' }
          ],
          outro: '"놀랍구나! 공룡을 사라지게 한 소행성이 우리 조상들의 우물을 만드는 데 한몫했다니. 어두운 세노테 동굴을 비춰 볼 손전등을 선물하마!"',
          rewardItem: 'flashlight'
        },
        job: {
          name: '마야 유적 안내 보조', emoji: '🛕',
          host: { emoji: '🧑‍🏫', name: '가이드 마르코' },
          description: '마야 유적을 찾은 관광객에게 세노테와 소행성 이야기를 들려주는 일이에요.',
          questionPool: ['q_cn_j1', 'q_cn_j2', 'q_cn_j3', 'q_cn_j4', 'q_cn_j5', 'q_cn_j6']
        },
        shop: ['jaguar_hat', 'meteor_necklace', 'pyramid_tshirt', 'maya_calendar'],
        cards: ['card_cn_cenote', 'card_cn_maya', 'card_cn_crater', 'card_cn_iridium']
      },

      /* ---------- 7. 멕시코시티 (멕시코) ---------- */
      {
        id: 'mexicocity', name: '멕시코시티', country: '멕시코', flag: '🇲🇽',
        lat: 19.43, lon: -99.13, videoId: 'corn',
        intro: '시장마다 노랑, 보라, 빨강 옥수수가 산더미처럼 쌓여 있어요. 멕시코는 옥수수의 고향이래요!',
        ticketToNext: 100,
        restaurant: {
          name: '시장 식당 "엘 마이스"',
          host: { emoji: '👨‍🍳', name: '파블로 아저씨' },
          menu: [
            { tier: 'free',   name: '물과 빵', emoji: '🍞' },
            { tier: 'easy',   name: '엘로테 (옥수수 구이)', emoji: '🌽' },
            { tier: 'medium', name: '타코', emoji: '🌮' },
            { tier: 'hard',   name: '몰레 (초콜릿 소스 닭 요리)', emoji: '🍗' }
          ]
        },
        landmark: {
          name: '옥수수 박물관·시장', emoji: '🌽',
          description: '박물관에는 손가락만 한 옛날 옥수수 조상부터 오늘날의 커다란 옥수수까지 나란히 놓여 있어요. 밖으로 나오면 시장에서 갓 구운 옥수수 냄새가 솔솔 나요.',
          questions: ['q_mx_l1', 'q_mx_l2', 'q_mx_l3']
        },
        event: {
          title: '토르티야 할머니의 비밀 레시피',
          host: { emoji: '👩‍🍳', name: '토르티야 가게 루피타 아주머니' },
          intro: '"우리 가게는 옥수수를 꼭 석회물에 삶아서 토르티야를 만들어요. 할머니의 할머니 때부터 그랬대요. 왜 그런지 같이 알아볼래요?"',
          steps: [
            { scene: '루피타 아주머니가 옛날이야기를 해 줘요. "옥수수가 유럽에 건너간 뒤, 옥수수만 먹던 사람들이 많이 아팠대요."', questionId: 'q_mx_e1' },
            { scene: '아주머니가 하얀 석회 가루를 물에 풀고 옥수수를 넣어 보글보글 끓여요. "이렇게 하면 뭐가 달라질까요?"', questionId: 'q_mx_e2' },
            { scene: '"그런데 옛날 마야 사람들은 화학을 몰랐잖아요. 이 방법을 어떻게 알았을까요?"', questionId: 'q_mx_e3' }
          ],
          outro: '"맞아요! 할머니들의 요리법에 과학이 숨어 있었네요. 이 옥수수 바구니에 시장 간식을 가득 담아 가세요!"',
          rewardItem: 'corn_basket'
        },
        job: {
          name: '불임 파리 공장 일손 돕기', emoji: '🪰',
          host: { emoji: '👨‍🔬', name: '곤충학자 미겔 박사' },
          description: '가축을 괴롭히는 해충 파리를 막으려고, 새끼를 못 남기게 만든 파리를 길러 내보내는 공장이에요.',
          questionPool: ['q_mx_j1', 'q_mx_j2', 'q_mx_j3', 'q_mx_j4', 'q_mx_j5', 'q_mx_j6']
        },
        shop: ['corn_hat', 'butterfly_wings', 'maracas', 'taco_tshirt'],
        cards: ['card_mx_teosinte', 'card_mx_corn', 'card_mx_nixtamal', 'card_mx_screwworm']
      },

      /* ---------- 8. 데스밸리 (미국) ---------- */
      {
        id: 'deathvalley', name: '데스밸리', country: '미국', flag: '🇺🇸',
        lat: 36.46, lon: -116.87, videoId: 'pupfish',
        intro: '이름부터 무시무시한 "죽음의 계곡"이에요! 그런데 이 뜨거운 사막에 물고기가 산대요.',
        ticketToNext: 80,
        restaurant: {
          name: '사막 휴게소 식당 "오아시스"',
          host: { emoji: '🧑‍🍳', name: '행크 아저씨' },
          menu: [
            { tier: 'free',   name: '물과 빵', emoji: '🍞' },
            { tier: 'easy',   name: '대추야자 셰이크', emoji: '🥤' },
            { tier: 'medium', name: '칠리 (콩 고기 스튜)', emoji: '🍲' },
            { tier: 'hard',   name: '카우보이 스테이크', emoji: '🥩' }
          ]
        },
        landmark: {
          name: '데빌스홀 관찰대', emoji: '🔭',
          description: '사막 언덕 사이, 철망 너머로 작은 웅덩이 하나가 보여요. 바닥이 어딘지 모를 만큼 깊은 웅덩이인데, 수면 가까이에서 손가락만 한 파란 물고기들이 헤엄쳐요.',
          questions: ['q_dv_l1', 'q_dv_l2', 'q_dv_l3']
        },
        event: {
          title: '사막에 물고기가 어떻게?',
          host: { emoji: '👧', name: '캠핑 온 꼬마 릴리' },
          intro: '"말도 안 돼! 비가 거의 안 오는 사막에 물고기가 산대요. 물고기가 걸어서 왔을 리는 없잖아요? 같이 알아봐요!"',
          steps: [
            { scene: '릴리가 언덕에 가로로 그어진 줄무늬를 가리켜요. "저건 꼭 욕조에 남은 물 자국 같아!"', questionId: 'q_dv_e1' },
            { scene: '"그럼 그 많던 물은 다 어디 갔을까?" 릴리가 발밑의 하얀 소금 땅을 툭툭 차 봐요.', questionId: 'q_dv_e2' },
            { scene: '"호수가 말랐는데 물고기는 어떻게 아직 살아 있지?" 릴리가 데빌스홀 웅덩이를 내려다봐요.', questionId: 'q_dv_e3' }
          ],
          outro: '"그렇구나! 땅속 샘물이 물고기들의 마지막 집이었네. 여긴 정말 뜨거우니까 이 물통에 물을 꼭 챙겨 다녀!"',
          rewardItem: 'canteen'
        },
        job: {
          name: '국립공원 레인저 보조', emoji: '🧢',
          host: { emoji: '🤠', name: '레인저 샘' },
          description: '사막 국립공원을 지키며 관광객 안전과 퍼피시 보호를 돕는 일이에요.',
          questionPool: ['q_dv_j1', 'q_dv_j2', 'q_dv_j3', 'q_dv_j4', 'q_dv_j5', 'q_dv_j6']
        },
        shop: ['cowboy_hat', 'pupfish_badge', 'desert_scarf', 'star_map'],
        cards: ['card_dv_pupfish', 'card_dv_lake', 'card_dv_fin', 'card_dv_court']
      },

      /* ---------- 9. 와이오밍 (미국) ---------- */
      {
        id: 'wyoming', name: '와이오밍', country: '미국', flag: '🇺🇸',
        lat: 42.76, lon: -104.45, videoId: 'mummy',
        intro: '넓은 들판 땅속에서 비늘 무늬까지 남은 "공룡 미라"가 나온대요! 발굴 현장에 가 볼까요?',
        ticketToNext: 120,
        restaurant: {
          name: '목장 식당 "티렉스"',
          host: { emoji: '🤠', name: '조 할아버지' },
          menu: [
            { tier: 'free',   name: '물과 빵', emoji: '🍞' },
            { tier: 'easy',   name: '팬케이크', emoji: '🥞' },
            { tier: 'medium', name: '들소 버거', emoji: '🍔' },
            { tier: 'hard',   name: '바비큐 립', emoji: '🍖' }
          ]
        },
        landmark: {
          name: '공룡 발굴 현장', emoji: '⛏️',
          description: '바람 부는 황무지에서 발굴단이 붓으로 조심조심 흙을 털어요. 흙 속에서 오돌토돌한 비늘 무늬가 나타나요!',
          questions: ['q_wy_l1', 'q_wy_l2', 'q_wy_l3']
        },
        event: {
          title: '진짜 공룡 피부일까?',
          host: { emoji: '👩‍🔬', name: '발굴 대장 엘라 박사' },
          intro: '"탐험가님, 이 화석 좀 보세요! 비늘 하나하나가 다 보여요. 정말 6,600만 년 전 공룡 피부가 그대로 남은 걸까요?"',
          steps: [
            { scene: '엘라 박사가 돋보기로 비늘 무늬를 들여다봐요. "만져 보니 살이 아니라 딱딱해요. 이건 뭘까요?"', questionId: 'q_wy_e1' },
            { scene: '"그런데 진흙이 어떻게 공룡 몸에 착 달라붙었을까요?" 박사님이 현미경 사진을 보여 줘요.', questionId: 'q_wy_e2' },
            { scene: '"이 동네에서 공룡 미라가 여러 마리나 나왔어요. 왜 하필 여기일까요?" 박사님이 땅속 지층 그림을 펼쳐요.', questionId: 'q_wy_e3' }
          ],
          outro: '"맞아요, 진짜 피부가 아니라 진흙이 남긴 본이었어요! 이 화석 붓으로 조심조심 흙을 털어 보세요."',
          rewardItem: 'fossil_brush'
        },
        job: {
          name: '화석 박물관 도우미', emoji: '🦴',
          host: { emoji: '🧑‍🏫', name: '큐레이터 노아' },
          description: '박물관에서 낙타와 라마 조상 화석을 정리하고 손님에게 설명하는 일이에요.',
          questionPool: ['q_wy_j1', 'q_wy_j2', 'q_wy_j3', 'q_wy_j4', 'q_wy_j5', 'q_wy_j6']
        },
        shop: ['dino_hood', 'tooth_necklace', 'camel_bag', 'dig_vest'],
        cards: ['card_wy_edmonto', 'card_wy_hoof', 'card_wy_clay', 'card_wy_camel']
      },

      /* ---------- 10. 플로리다 (미국) ---------- */
      {
        id: 'florida', name: '플로리다', country: '미국', flag: '🇺🇸',
        lat: 25.76, lon: -80.19, videoId: 'snail',
        intro: '야자수와 바다, 로켓이 날아오르는 우주센터가 있는 곳이에요. 그런데 동네에 커다란 달팽이 경보가 울렸대요!',
        ticketToNext: 0,
        freeTicketText: '북중미 여행을 끝까지 마친 탐험가에게 귀국 비행기표를 선물해요! 🎁',
        restaurant: {
          name: '해변 식당 "로켓"',
          host: { emoji: '👩‍🍳', name: '로지 아주머니' },
          menu: [
            { tier: 'free',   name: '물과 빵', emoji: '🍞' },
            { tier: 'easy',   name: '키라임 파이', emoji: '🥧' },
            { tier: 'medium', name: '쿠바 샌드위치', emoji: '🥪' },
            { tier: 'hard',   name: '새우튀김 바구니', emoji: '🍤' }
          ]
        },
        landmark: {
          name: '우주센터', emoji: '🚀',
          description: '거대한 로켓과 우주선을 가까이서 볼 수 있어요. 안내판에는 "아주 작은 실수 하나가 큰 사고가 될 수 있다"는 이야기도 적혀 있어요.',
          questions: ['q_fl_l1', 'q_fl_l2', 'q_fl_l3']
        },
        event: {
          title: '마당에 나타난 왕달팽이',
          host: { emoji: '👦', name: '동네 꼬마 벤' },
          intro: '"우와, 내 손바닥보다 큰 달팽이를 마당에서 찾았어! 그런데 동네에 달팽이 경보가 붙었대. 이 달팽이가 뭐가 문제야?"',
          steps: [
            { scene: '벤의 엄마가 경고문을 읽어 줘요. "아프리카왕달팽이를 보면 알려 주세요!"', questionId: 'q_fl_e1' },
            { scene: '"아프리카 달팽이가 왜 플로리다에 있지?" 벤이 할아버지께 옛날이야기를 들어요.', questionId: 'q_fl_e2' },
            { scene: '"그럼 이 달팽이는 어떻게 하지?" 벤이 달팽이를 집으려고 손을 뻗어요.', questionId: 'q_fl_e3' }
          ],
          outro: '"알았어! 몰래 키우거나 풀어 주면 안 되겠다. 고마워! 이 우주 헬멧 쓰고 우주센터 구경 가!"',
          rewardItem: 'space_helmet'
        },
        job: {
          name: '달팽이 탐지견 훈련 보조', emoji: '🐕',
          host: { emoji: '👩‍🦰', name: '훈련사 줄리' },
          description: '숨어 있는 왕달팽이를 냄새로 찾는 탐지견을 함께 훈련하는 일이에요.',
          questionPool: ['q_fl_j1', 'q_fl_j2', 'q_fl_j3', 'q_fl_j4', 'q_fl_j5', 'q_fl_j6']
        },
        shop: ['astronaut_suit', 'rocket_bag', 'snail_hat', 'star_glasses'],
        cards: ['card_fl_snail', 'card_fl_wolfsnail', 'card_fl_mco', 'card_fl_test']
      },

      {
        id: 'incheonReturn2', name: '인천', country: '한국', flag: '🇰🇷',
        lat: 37.46, lon: 126.44, offMap: true, ending: true,
        intro: '집에 돌아왔어요! 소행성, 옥수수, 사막 물고기, 공룡 미라, 왕달팽이… 북중미에서 모은 과학 이야기를 여행 앨범으로 정리해 볼까요?'
      }
    ],

    /* ------------------------------------------------------------------ */
    /* 문제                                                                */
    /* ------------------------------------------------------------------ */
    items: [
      /* 사건 보상 */
      { id: 'flashlight',      name: '동굴 손전등',       emoji: '🔦', slot: 'hand', description: '어두운 세노테 동굴을 비춰 줘요.' },
      { id: 'corn_basket',     name: '옥수수 바구니',     emoji: '🧺', slot: 'back', description: '알록달록한 옥수수가 담긴 바구니예요.' },
      { id: 'canteen',         name: '사막 물통',         emoji: '🫗', slot: 'neck', description: '뜨거운 사막에서 꼭 필요한 물통이에요.' },
      { id: 'fossil_brush',    name: '화석 붓',           emoji: '🖌️', slot: 'hand', description: '화석 위의 흙을 살살 털어 내는 붓이에요.' },
      { id: 'space_helmet',    name: '우주 헬멧',         emoji: '👨‍🚀', slot: 'hat',  description: '우주센터에서 받은 진짜 같은 헬멧이에요.' },
      /* 기념품 가게 */
      { id: 'jaguar_hat',      name: '재규어 모자',       emoji: '🐆', slot: 'hat',  price: 60, description: '정글의 왕 재규어 얼굴 모자예요.' },
      { id: 'meteor_necklace', name: '운석 목걸이',       emoji: '☄️', slot: 'neck', price: 50, description: '공룡 시대를 끝낸 소행성을 본뜬 목걸이예요.' },
      { id: 'pyramid_tshirt',  name: '피라미드 티셔츠',    emoji: '🛕', slot: 'body', price: 60, description: '마야 피라미드가 그려진 티셔츠예요.' },
      { id: 'maya_calendar',   name: '마야 달력 원판',     emoji: '🗓️', slot: 'hand', price: 50, description: '마야 사람들의 달력 그림을 본떠 만든 둥근 원판이에요.' },
      { id: 'corn_hat',        name: '옥수수 모자',       emoji: '🌽', slot: 'hat',  price: 50, description: '노란 옥수수 모양 모자예요.' },
      { id: 'butterfly_wings', name: '제왕나비 날개',      emoji: '🦋', slot: 'back', price: 80, description: '멕시코 숲으로 날아오는 주황색 나비 날개예요.' },
      { id: 'maracas',         name: '마라카스',          emoji: '🪇', slot: 'hand', price: 40, description: '흔들면 차락차락 소리 나는 악기예요.' },
      { id: 'taco_tshirt',     name: '타코 티셔츠',       emoji: '🌮', slot: 'body', price: 60, description: '옥수수 반죽으로 만든 타코가 그려진 티셔츠예요.' },
      { id: 'cowboy_hat',      name: '카우보이 모자',      emoji: '🤠', slot: 'hat',  price: 60, description: '사막의 햇볕을 막아 주는 챙 넓은 모자예요.' },
      { id: 'pupfish_badge',   name: '사막 물고기 배지',   emoji: '🐟', slot: 'body', price: 40, description: '사막 웅덩이에 사는 작은 파란 물고기 배지예요.' },
      { id: 'desert_scarf',    name: '사막 스카프',       emoji: '🧣', slot: 'neck', price: 50, description: '모래바람과 햇볕을 막는 스카프예요.' },
      { id: 'star_map',        name: '밤하늘 별지도',      emoji: '🌌', slot: 'hand', price: 50, description: '별이 쏟아지는 사막 밤하늘 지도예요.' },
      { id: 'dino_hood',       name: '공룡 후드 모자',     emoji: '🦕', slot: 'hat',  price: 70, description: '오리주둥이 공룡 모양 후드 모자예요.' },
      { id: 'tooth_necklace',  name: '공룡 이빨 목걸이',   emoji: '🦷', slot: 'neck', price: 50, description: '공룡 이빨 화석을 본뜬 목걸이예요(진짜 화석은 아니에요).' },
      { id: 'camel_bag',       name: '낙타 인형 가방',     emoji: '🐫', slot: 'back', price: 70, description: '옛날 북아메리카에 살던 낙타 인형 가방이에요.' },
      { id: 'dig_vest',        name: '발굴단 조끼',       emoji: '🦺', slot: 'body', price: 60, description: '주머니가 많은 화석 발굴단 조끼예요.' },
      { id: 'astronaut_suit',  name: '우주복',            emoji: '🧑‍🚀', slot: 'body', price: 90, description: '하얀 우주복이에요. 우주센터 기념품!' },
      { id: 'rocket_bag',      name: '로켓 가방',         emoji: '🚀', slot: 'back', price: 80, description: '등에 멘 작은 로켓 모양 가방이에요.' },
      { id: 'snail_hat',       name: '달팽이 모자',       emoji: '🐌', slot: 'hat',  price: 50, description: '동그란 달팽이 껍데기 모양 모자예요.' },
      { id: 'star_glasses',    name: '별 안경',           emoji: '⭐', slot: 'face', price: 50, description: '별 모양 테두리 안경이에요.' }
    ],

    questions: [
      /* ===== 칸쿤·유카탄 · 세노테와 소행성 ===== */
      { id: 'q_cn_l1', type: 'mc', source: 'video', videoId: 'chicxulub', cardId: 'card_cn_cenote',
        q: '세노테 같은 땅속 샘은 어떻게 생겼을까?',
        choices: ['석회암 동굴 천장이 무너져서', '사람들이 땅을 깊이 파서', '화산이 터진 구멍에 물이 차서'],
        answer: 0,
        explain: '빗물과 지하수가 석회암을 조금씩 녹여 땅속에 동굴을 만들어요. 동굴 천장이 얇아져 무너지면 하늘이 뚫린 우물이 돼요.',
        hint: '빗물이 오랫동안 돌을 녹이면 무엇이 생길까요?' },
      { id: 'q_cn_l2', type: 'ox', source: 'video', videoId: 'chicxulub',
        q: '세노테가 많은 유카탄 반도의 땅은 대부분 석회암이다.',
        choices: OX, answer: 0,
        explain: '아주 오랫동안 이곳은 얕은 바다였어요. 조개처럼 단단한 껍데기를 가진 생물이 쌓이고 쌓여 두꺼운 석회암이 됐어요.',
        hint: '석회암이 녹아야 세노테가 생겨요.' },
      { id: 'q_cn_l3', type: 'mc', source: 'video', videoId: 'chicxulub',
        q: '세노테에 고인 맑은 물은 어디서 왔을까?',
        choices: ['땅속을 흐르는 지하수', '강에서 흘러온 강물', '산꼭대기 눈이 녹은 물'],
        answer: 0,
        explain: '유카탄 땅속에는 아주 긴 물길 동굴이 거미줄처럼 이어져 있어요. 그래서 그 지하수가 세노테로 차올라요.',
        hint: '땅 위가 아니라 땅 밑을 생각해 봐요.' },

      { id: 'q_cn_e1', type: 'mc', source: 'video', videoId: 'chicxulub',
        q: '이집트, 인도, 중국의 옛 문명은 보통 무엇 옆에서 생겨났을까?',
        choices: ['큰 강', '높은 산꼭대기', '깊은 동굴'],
        answer: 0,
        explain: '이집트는 나일강, 인도는 인더스강 옆에서 문명이 생겼어요. 강물로 농사를 짓고 마실 물을 얻을 수 있었기 때문이에요.',
        hint: '농사를 지으려면 무엇이 많이 필요할까요?' },
      { id: 'q_cn_e2', type: 'mc', source: 'video', videoId: 'chicxulub', cardId: 'card_cn_maya',
        q: '강이 없는 유카탄에서 마야 사람들은 물을 어디서 얻었을까?',
        choices: ['땅속 우물 세노테', '바닷물을 그대로 마셔서', '선인장 속 물을 짜서'],
        answer: 0,
        explain: '세노테는 마야 사람들에게 귀한 마실 물을 주었어요. 그래서 마야 유적은 세노테 가까이에 많이 모여 있어요.',
        hint: '할머니가 가리킨 숲속 구멍이 단서예요.' },
      { id: 'q_cn_e3', type: 'mc', source: 'video', videoId: 'chicxulub', cardId: 'card_cn_crater',
        q: '세노테들이 커다란 반원 모양으로 늘어선 까닭은?',
        choices: ['소행성 충돌로 땅이 금 가서', '마야 왕이 둥글게 파라고 해서', '거대한 공룡들이 발로 쿵쿵 밟아서'],
        answer: 0,
        explain: '6,600만 년 전 소행성이 떨어지면서 그 둘레 땅에 금이 쫙 갔어요. 금 사이로 지하수가 잘 흘러 석회암이 빨리 녹았기 때문이에요.',
        hint: '하늘에서 떨어진 아주 큰 돌을 떠올려 봐요.' },

      { id: 'q_cn_j1', type: 'mc', source: 'video', videoId: 'chicxulub',
        q: '관광객이 물어요. "공룡을 멸종시킨 소행성은 어디에 떨어졌나요?"',
        choices: ['멕시코 유카탄 반도', '아프리카 사하라 사막', '남극 얼음 한가운데'],
        answer: 0,
        explain: '칙술루브 마을 근처 땅속과 바닷속에 지름 약 180km의 충돌구가 묻혀 있어요. 그래서 이 근처 세노테가 고리처럼 늘어서 있어요.',
        hint: '바로 우리가 서 있는 곳이에요!' },
      { id: 'q_cn_j2', type: 'mc', source: 'video', videoId: 'chicxulub',
        q: '공룡을 멸종시킨 소행성이 떨어진 건 언제일까?',
        choices: ['약 6,600만 년 전', '약 6,600년 전쯤', '어제 저녁 일곱 시쯤'],
        answer: 0,
        explain: '약 6,600만 년 전 일이에요. 사람은 그보다 아주아주 나중에 나타났기 때문에 공룡과 사람은 만난 적이 없어요.',
        hint: '공룡은 사람보다 훨씬 옛날에 살았어요.' },
      { id: 'q_cn_j3', type: 'mc', source: 'video', videoId: 'chicxulub', cardId: 'card_cn_iridium',
        q: '공룡이 사라질 무렵 지층에 많은 "이리듐"은 원래 어디에 많은 물질일까?',
        choices: ['우주에서 온 운석', '깊은 바닷물 속', '공룡의 뼈와 이빨'],
        answer: 0,
        explain: '이리듐은 지구 겉에는 아주 드물고 운석에 많아요. 그래서 그 지층에 이리듐이 많다는 건 우주 돌이 떨어졌다는 증거였어요.',
        hint: '하늘에서 떨어지는 돌을 뭐라고 할까요?' },
      { id: 'q_cn_j4', type: 'ox', source: 'video', videoId: 'chicxulub',
        q: '어떤 세노테 바닥에서는 마야 사람들이 바친 그릇과 보물이 나온다.',
        choices: OX, answer: 0,
        explain: '세노테는 물을 주는 귀한 곳이라 신성하게 여겼어요. 그래서 비가 오고 농사가 잘되길 빌며 그릇과 보물을 바쳤대요.',
        hint: '마야 사람들에게 세노테는 아주 소중한 곳이었어요.' },
      { id: 'q_cn_j5', type: 'mc', source: 'video', videoId: 'chicxulub',
        q: '세노테가 마야 사람들에게 그토록 귀했던 이유는?',
        choices: ['귀한 마실 물을 줘서', '바닥에 금이 가득 있어서', '시원한 수영장이 필요해서'],
        answer: 0,
        explain: '유카탄에는 강이 없어서 세노테가 거의 유일한 물 창고였어요. 물이 있어야 사람이 모여 살고 도시도 생겨요.',
        hint: '강이 없는 땅에서 가장 귀한 건 뭘까요?' },
      { id: 'q_cn_j6', type: 'mc', source: 'video', videoId: 'chicxulub',
        q: '소행성이 떨어진 뒤에도 살아남은 공룡의 후손은?',
        choices: ['새', '티라노사우루스', '트리케라톱스'],
        answer: 0,
        explain: '새는 공룡의 한 무리에서 나왔어요. 그래서 하늘을 나는 새를 "살아남은 공룡"이라고 부르기도 해요.',
        hint: '오늘도 창밖에서 볼 수 있는 동물이에요.' },

      /* ===== 멕시코시티 · 옥수수 ===== */
      { id: 'q_mx_l1', type: 'mc', source: 'video', videoId: 'corn', cardId: 'card_mx_teosinte',
        q: '옥수수의 야생 조상 "테오신트" 이삭에는 알갱이가 몇 개쯤 달렸을까?',
        choices: ['열 개 남짓', '천 개 넘게', '딱 한 개'],
        answer: 0,
        explain: '테오신트 이삭은 손가락 한 마디만 하고 알갱이도 열 개쯤이었어요. 사람들이 오랫동안 기르며 바꿔 와서 지금의 큰 옥수수가 됐어요.',
        hint: '손가락 한 마디만 한 작은 이삭이에요.' },
      { id: 'q_mx_l2', type: 'mc', source: 'video', videoId: 'corn',
        q: '사람들이 테오신트를 처음 기르기 시작한 나라는?',
        choices: ['멕시코', '이탈리아', '대한민국'],
        answer: 0,
        explain: '약 9,000년 전 멕시코 남쪽 강가 사람들이 처음 기르기 시작했어요. 그래서 멕시코를 옥수수의 고향이라고 불러요.',
        hint: '지금 우리가 있는 나라예요!' },
      { id: 'q_mx_l3', type: 'ox', source: 'video', videoId: 'corn', cardId: 'card_mx_corn',
        q: '지금의 옥수수는 사람이 심어 주지 않아도 야생에서 혼자 잘 퍼진다.',
        choices: OX, answer: 1,
        explain: '옥수수 알은 자루에 꽉 붙어 있어서 저절로 흩어지지 못해요. 한자리에서 한꺼번에 싹이 트면 비좁아서 거의 다 자라지 못해요.',
        hint: '옥수수 알이 저절로 떨어져 날아가는 걸 본 적 있나요?' },

      { id: 'q_mx_e1', type: 'mc', source: 'video', videoId: 'corn',
        q: '옛날 유럽에서 옥수수만 먹던 사람들이 병에 걸린 까닭은?',
        choices: ['비타민이 모자라서', '옥수수 속 독 때문에', '옥수수 알이 딱딱해서'],
        answer: 0,
        explain: '옥수수 속 비타민(나이아신)은 단단히 묶여 있어 몸이 잘 흡수하지 못해요. 그래서 옥수수만 먹으면 비타민이 모자라 병이 났어요.',
        hint: '음식을 골고루 먹어야 하는 이유와 관련 있어요.' },
      { id: 'q_mx_e2', type: 'mc', source: 'video', videoId: 'corn', cardId: 'card_mx_nixtamal',
        q: '옥수수를 석회물에 삶으면 무엇이 좋아질까?',
        choices: ['묶인 비타민이 풀려나요', '옥수수가 파랗게 변해요', '옥수수 알이 쑥쑥 커져요'],
        answer: 0,
        explain: '석회물에 삶으면 묶여 있던 비타민이 풀려 몸에 흡수돼요. 그래서 마야·아즈텍 사람들은 옥수수를 주식으로 먹어도 건강했어요.',
        hint: '앞 문제에서 모자랐던 것을 떠올려 봐요.' },
      { id: 'q_mx_e3', type: 'mc', source: 'video', videoId: 'corn',
        q: '화학을 몰랐던 옛날 사람들은 이 요리법을 어떻게 알아냈을까?',
        choices: ['오랫동안 해 보고 고치면서', '화학책에서 공식을 읽고', '외계인이 몰래 알려 줘서'],
        answer: 0,
        explain: '수천 년 동안 해 보고, 결과를 살피고, 고치기를 되풀이했어요. 그래서 과학을 몰라도 과학적인 요리법을 찾아낼 수 있었어요.',
        hint: '과학자도 실험을 여러 번 되풀이해요.' },

      { id: 'q_mx_j1', type: 'mc', source: 'video', videoId: 'screwworm',
        q: '박사님이 말해요. "나선구더기파리는 왜 골칫거리일까?"',
        choices: ['동물 상처에 알을 낳아서', '꽃꿀을 몽땅 먹어 치워서', '밤새 시끄럽게 윙윙대서'],
        answer: 0,
        explain: '이 파리는 살아 있는 소나 사슴의 상처에 알을 낳아요. 깨어난 애벌레가 상처를 더 크게 만들어서 동물이 많이 아파요.',
        hint: '가축을 기르는 목장 사람들이 싫어하는 파리예요.' },
      { id: 'q_mx_j2', type: 'mc', source: 'video', videoId: 'screwworm', cardId: 'card_mx_screwworm',
        q: '공장에서 기른 파리를 풀면 해충 파리가 줄어드는 비밀은?',
        choices: ['수컷이 새끼를 못 남겨서', '파리가 독을 뿜어서', '파리를 아주 크게 키워서'],
        answer: 0,
        explain: '암컷이 공장 수컷과 짝을 지으면 알이 깨어나지 않아요. 그래서 다음 세대 해충 파리가 확 줄어들어요.',
        hint: '이 공장 이름에 "불임"이 들어 있어요.' },
      { id: 'q_mx_j3', type: 'mc', source: 'video', videoId: 'screwworm',
        q: '암컷 파리의 어떤 특별한 점 때문에 이 방법이 잘 통할까?',
        choices: ['평생 한 번만 짝짓기해요', '하루에 백 번 짝짓기해요', '짝짓기를 아예 안 해요'],
        answer: 0,
        explain: '암컷은 평생 딱 한 번만 짝을 지어요. 그래서 공장 수컷을 한 번 만나면 그 암컷은 새끼를 남기지 못해요.',
        hint: '기회가 딱 한 번뿐이라면 어떻게 될까요?' },
      { id: 'q_mx_j4', type: 'mc', source: 'video', videoId: 'screwworm',
        q: '수컷 파리가 새끼를 못 남기게 하려고 번데기에 쪼이는 것은?',
        choices: ['방사선', '뜨거운 물', '비눗방울'],
        answer: 0,
        explain: '알맞은 양의 방사선을 쪼이면 파리는 건강하지만 수컷 정자 속 유전 정보가 망가져요. 그래서 짝을 지어도 알이 자라지 못해요.',
        hint: '병원에서 뼈 사진을 찍을 때 쓰는 것과 비슷해요.' },
      { id: 'q_mx_j5', type: 'mc', source: 'video', videoId: 'screwworm',
        q: '이 방법을 처음 크게 시험한 곳은 바다 위 섬이었어요. 왜 섬이었을까?',
        choices: ['바깥 파리가 덜 들어와서', '섬에는 비가 안 와서', '섬 파리가 제일 커서'],
        answer: 0,
        explain: '섬은 바다로 둘러싸여 다른 곳 파리가 잘 못 들어와요. 그래서 효과가 있는지 정확히 확인하기 좋았어요.',
        hint: '섬은 무엇에 둘러싸여 있나요?' },
      { id: 'q_mx_j6', type: 'ox', source: 'video', videoId: 'screwworm',
        q: '새끼를 못 남기는 수컷 파리를 몇 마리만 풀어도 해충 파리를 막을 수 있다.',
        choices: OX, answer: 1,
        explain: '야생 수컷보다 훨씬 많이 풀어야 암컷이 공장 수컷을 만날 확률이 높아져요. 그래서 비행기로 수천만 마리씩 뿌려요.',
        hint: '영상 제목에 나온 파리 숫자를 떠올려 봐요.' },

      /* ===== 데스밸리 · 데빌스홀 퍼피시 ===== */
      { id: 'q_dv_l1', type: 'mc', source: 'video', videoId: 'pupfish', cardId: 'card_dv_pupfish',
        q: '데빌스홀 퍼피시는 세계 어디에 살고 있을까?',
        choices: ['이 웅덩이 한 곳에만', '미국의 모든 강에', '전 세계 바다 곳곳에'],
        answer: 0,
        explain: '데빌스홀 퍼피시는 지구에서 오직 이 웅덩이에만 살아요. 사막 한가운데 갇혀 다른 곳으로 갈 수 없기 때문이에요.',
        hint: '이름에 사는 곳이 들어 있어요.' },
      { id: 'q_dv_l2', type: 'mc', source: 'video', videoId: 'pupfish',
        q: '데빌스홀 물은 1년 내내 약 33도예요. 왜 늘 따뜻할까?',
        choices: ['땅속 따뜻한 물이 솟아서', '햇볕이 하루 종일 비춰서', '물고기들이 열을 내서'],
        answer: 0,
        explain: '데빌스홀은 땅속 깊은 곳에서 데워진 지하수가 차오르는 곳이에요. 그래서 겨울에도 목욕물처럼 따뜻해요.',
        hint: '온천물은 어디서 나올까요?' },
      { id: 'q_dv_l3', type: 'mc', source: 'video', videoId: 'pupfish',
        q: '퍼피시가 먹이를 먹고 알을 낳는 곳은 어디일까?',
        choices: ['물 위쪽 얕은 바위 선반', '바닥이 안 보이는 깊은 물속', '웅덩이 밖 모래땅 위'],
        answer: 0,
        explain: '얕은 바위 선반에만 햇빛이 들어 먹이(조류)가 자라요. 그래서 아래에 깊은 물이 있어도 늘 선반 근처에서 살아요.',
        hint: '먹이가 자라려면 햇빛이 필요해요.' },

      { id: 'q_dv_e1', type: 'mc', source: 'video', videoId: 'pupfish', cardId: 'card_dv_lake',
        q: '빙하기 때 데스밸리에는 무엇이 있었을까?',
        choices: ['커다란 호수', '지금보다 더 뜨거운 사막', '불을 뿜는 화산'],
        answer: 0,
        explain: '빙하기에는 이곳에 아주 큰 호수(맨리 호수)가 출렁였어요. 언덕에 남은 물결 자국이 그 증거예요.',
        hint: '릴리가 말한 욕조 물 자국을 떠올려 봐요.' },
      { id: 'q_dv_e2', type: 'mc', source: 'video', videoId: 'pupfish',
        q: '빙하기가 끝나고 날이 더워지자 그 호수는 어떻게 됐을까?',
        choices: ['다 증발하고 소금만 남았다', '강을 따라 바다로 흘러갔다', '꽁꽁 얼어붙어 빙하가 됐다'],
        answer: 0,
        explain: '이곳은 물이 밖으로 빠져나갈 길이 없는 분지예요. 그래서 물만 날아가고 소금만 하얗게 남았어요.',
        hint: '발밑의 하얀 땅은 무엇일까요?' },
      { id: 'q_dv_e3', type: 'mc', source: 'video', videoId: 'pupfish',
        q: '호수가 말랐는데도 퍼피시가 지금까지 살아 있는 까닭은?',
        choices: ['샘물이 마르지 않아서', '모래 속에서 잠자며 버텨서', '지느러미로 땅을 걸어서'],
        answer: 0,
        explain: '땅이 갈라진 틈으로 지하수가 차오른 데빌스홀은 마르지 않았어요. 그래서 그 샘물 속 물고기들은 살아남을 수 있었어요.',
        hint: '물고기는 물이 있어야 살 수 있어요.' },

      { id: 'q_dv_j1', type: 'mc', source: 'video', videoId: 'pupfish',
        q: '관광객이 물어요. "데스밸리 한여름 낮 기온은 몇 도까지 올라가요?"',
        choices: ['50도 가까이', '20도쯤', '영하 10도'],
        answer: 0,
        explain: '데스밸리는 지구에서 가장 뜨겁고 메마른 곳 중 하나예요. 그래서 여름 낮에는 기온이 50도 가까이 치솟아요.',
        hint: '이름이 "죽음의 계곡"이에요.' },
      { id: 'q_dv_j2', type: 'ox', source: 'general', videoId: null,
        q: '아주 더운 사막에서는 목이 마르지 않아도 물을 자주 마시는 게 좋다.',
        choices: OX, answer: 0,
        explain: '더우면 땀으로 몸속 물이 빠르게 빠져나가요. 목이 마를 땐 이미 물이 모자란 거라서 미리미리 마셔야 해요.',
        hint: '땀을 많이 흘리면 몸속 물은 어떻게 될까요?' },
      { id: 'q_dv_j3', type: 'mc', source: 'video', videoId: 'pupfish',
        q: '따뜻한 데빌스홀 물에서 퍼피시가 숨쉬기 힘든 이유는?',
        choices: ['따뜻한 물엔 산소가 적어서', '물이 너무 짜고 써서', '물살이 너무너무 세서'],
        answer: 0,
        explain: '물이 따뜻할수록 산소가 물에 덜 녹아 있어요. 그래서 퍼피시는 산소가 부족한 물에서 버티며 살아요.',
        hint: '탄산음료도 따뜻해지면 김이 빨리 빠져요.' },
      { id: 'q_dv_j4', type: 'mc', source: 'video', videoId: 'pupfish', cardId: 'card_dv_fin',
        q: '데빌스홀 퍼피시 몸에서 사라진 지느러미는?',
        choices: ['배지느러미', '꼬리지느러미', '등지느러미'],
        answer: 0,
        explain: '빠른 물살도, 잡아먹는 천적도 없어서 방향을 홱 바꿀 일이 적어요. 그래서 오랜 세월에 걸쳐 배지느러미가 없어졌대요.',
        hint: '배 쪽을 살펴봐요.' },
      { id: 'q_dv_j5', type: 'mc', source: 'video', videoId: 'pupfish', cardId: 'card_dv_court',
        q: '근처 목장에서 지하수를 많이 퍼 올리자 데빌스홀에 무슨 일이 생겼을까?',
        choices: ['물이 줄어 바위 선반이 드러났다', '물이 넘쳐 사막에 큰 홍수가 났다', '물고기들이 갑자기 커다래졌다'],
        answer: 0,
        explain: '물이 줄면 퍼피시가 알을 낳는 선반이 물 밖으로 드러나요. 그래서 1976년 미국 대법원은 물고기가 살 물을 지켜 주라고 판결했어요.',
        hint: '땅속 물은 서로 이어져 있어요.' },
      { id: 'q_dv_j6', type: 'mc', source: 'video', videoId: 'pupfish',
        q: '2013년 35마리까지 줄었던 퍼피시는 2024년 봄 몇 마리가 됐을까?',
        choices: ['약 190마리', '약 19마리', '약 1만 9천 마리'],
        answer: 0,
        explain: '과학자들이 먹이를 주고 숨을 곳을 만들어 정성껏 돌봤어요. 그 덕분에 25년 만에 가장 많은 191마리로 늘었어요.',
        hint: '영상 제목에 "200마리도 안 남은"이라고 나와요.' },

      /* ===== 와이오밍 · 공룡 미라 ===== */
      { id: 'q_wy_l1', type: 'mc', source: 'video', videoId: 'mummy', cardId: 'card_wy_edmonto',
        q: '이곳에서 나온 에드몬토사우루스는 어떤 공룡일까?',
        choices: ['오리 주둥이 초식 공룡', '날카로운 이빨 육식 공룡', '하늘을 나는 익룡'],
        answer: 0,
        explain: '주둥이가 오리 부리처럼 넓적해서 "오리 주둥이 공룡"이라고 불려요. 나뭇잎과 나뭇가지 같은 식물을 먹는 초식 공룡이에요.',
        hint: '물가에서 꽥꽥 우는 새의 입을 떠올려 봐요.' },
      { id: 'q_wy_l2', type: 'mc', source: 'video', videoId: 'mummy',
        q: '다 자란 에드몬토사우루스는 몸길이가 약 12m예요. 무엇만 할까?',
        choices: ['시내버스 한 대', '고양이 한 마리', '어른 한 명'],
        answer: 0,
        explain: '12m는 시내버스 한 대 길이와 비슷해요. 이렇게 큰 몸인데도 피부 무늬까지 남아서 공룡 미라가 귀한 거예요.',
        hint: '12m는 교실 하나보다 길어요.' },
      { id: 'q_wy_l3', type: 'ox', source: 'video', videoId: 'mummy', cardId: 'card_wy_hoof',
        q: '이곳 에드몬토사우루스 화석의 뒷발끝에는 말처럼 발굽이 있었다.',
        choices: OX, answer: 0,
        explain: '뒷발가락 끝이 발굽으로 덮여 있었어요. 파충류에서 진짜 발굽이 확인된 건 처음이라 과학자들이 깜짝 놀랐어요.',
        hint: '최초로 발굽이 확인된 공룡이래요.' },

      { id: 'q_wy_e1', type: 'mc', source: 'video', videoId: 'mummy', cardId: 'card_wy_clay',
        q: '공룡 미라에서 피부처럼 보이는 것의 정체는?',
        choices: ['얇은 진흙이 본뜬 모양', '그대로 남은 진짜 피부', '사람이 만든 고무 모형'],
        answer: 0,
        explain: '피부처럼 보이는 건 몸에 착 달라붙은 아주 얇은 진흙 막이에요. 진흙이 겉모양을 그대로 본떠서 비늘까지 보여요.',
        hint: '박사님이 만져 보니 살이 아니라 딱딱했대요.' },
      { id: 'q_wy_e2', type: 'mc', source: 'video', videoId: 'mummy',
        q: '진흙이 공룡 몸에 착 달라붙게 도와준 것은?',
        choices: ['미생물이 만든 끈적한 막', '공룡이 바른 진흙팩', '화산재가 녹은 뜨거운 물'],
        answer: 0,
        explain: '묻힌 몸 겉에서 아주 작은 미생물이 자라 끈적한 막을 만들었어요. 이 막이 고운 진흙을 끌어당겨 몸의 본을 떴대요.',
        hint: '현미경으로 봐야 보이는 아주 작은 생물이에요.' },
      { id: 'q_wy_e3', type: 'mc', source: 'video', videoId: 'mummy',
        q: '이 동네에서 공룡 미라가 유난히 많이 나오는 이유는?',
        choices: ['모래가 쉬지 않고 쌓여서', '공룡들이 이곳에만 살아서', '땅이 늘 꽁꽁 얼어 있어서'],
        answer: 0,
        explain: '이 일대는 땅이 계속 가라앉으며 모래가 빠르게 쌓였어요. 그래서 죽은 공룡이 금방 묻혀 공기에 덜 드러났어요.',
        hint: '박사님이 펼친 지층 그림에 모래층이 아주 두꺼워요.' },

      { id: 'q_wy_j1', type: 'mc', source: 'video', videoId: 'camel', cardId: 'card_wy_camel',
        q: '손님이 물어요. "낙타와 라마의 조상은 처음에 어디서 살았나요?"',
        choices: ['북아메리카', '아라비아 사막', '아프리카 초원'],
        answer: 0,
        explain: '낙타 무리의 아주 오래된 화석은 북아메리카에서 나와요. 여기서 생겨나 한쪽은 아시아로, 한쪽은 남미로 건너갔어요.',
        hint: '이 박물관이 있는 대륙이에요!' },
      { id: 'q_wy_j2', type: 'mc', source: 'video', videoId: 'camel',
        q: '낙타와 라마의 피 속 적혈구는 어떤 모양일까?',
        choices: ['길쭉한 타원 모양', '가운데가 파인 동그라미', '뾰족뾰족한 별 모양'],
        answer: 0,
        explain: '길쭉한 적혈구는 몸에 물이 부족해도 혈관 속을 잘 흘러가요. 그래서 낙타와 라마는 목마름을 잘 견뎌요.',
        hint: '사람 적혈구와는 모양이 달라요.' },
      { id: 'q_wy_j3', type: 'mc', source: 'video', videoId: 'camel',
        q: '낙타 조상의 뼈가 나와서 과학자들을 놀라게 한 곳은?',
        choices: ['추운 북극 근처 섬', '따뜻한 바닷속', '뜨거운 화산 꼭대기'],
        answer: 0,
        explain: '캐나다 북쪽 끝 섬에서 약 350만 년 전 낙타 뼈가 나왔어요. 그래서 넓적한 발과 혹이 원래 눈과 추위를 견디려고 생겼을 수도 있대요.',
        hint: '사막과 정반대로 추운 곳이에요.' },
      { id: 'q_wy_j4', type: 'mc', source: 'video', videoId: 'camel',
        q: '낙타 등의 혹 속에 주로 들어 있는 것은?',
        choices: ['지방', '물', '모래'],
        answer: 0,
        explain: '혹에는 물이 아니라 지방이 들어 있어요. 먹이가 부족할 때 이 지방을 에너지로 써서 버틸 수 있어요.',
        hint: '많은 사람이 "물"이라고 착각해요.' },
      { id: 'q_wy_j5', type: 'mc', source: 'video', videoId: 'camel',
        q: '라마의 조상은 북아메리카에서 남미로 어떻게 건너갔을까?',
        choices: ['두 대륙이 땅으로 이어져서', '사람이 탄 큰 배에 숨어서', '먼 바다를 헤엄쳐 건너서'],
        answer: 0,
        explain: '약 300만 년 전 파나마 땅이 생겨 남미와 북미가 이어졌어요. 그 길로 라마 조상과 여러 동물이 남미로 내려갔어요.',
        hint: '지도에서 남미와 북미 사이를 봐요.' },
      { id: 'q_wy_j6', type: 'ox', source: 'video', videoId: 'camel',
        q: '라마는 야생 과나코를, 알파카는 야생 비쿠냐를 사람이 길들인 동물이다.',
        choices: OX, answer: 0,
        explain: '안데스 사람들은 짐을 나르려고 과나코를, 털을 얻으려고 비쿠냐를 길들였어요. 그래서 라마와 알파카가 생겼어요.',
        hint: '1장 남미 여행에서 만난 동물들이에요.' },

      /* ===== 플로리다 · 왕달팽이 / 우주센터 ===== */
      { id: 'q_fl_l1', type: 'mc', source: 'video', videoId: 'units', cardId: 'card_fl_mco',
        q: '1999년, 화성으로 간 탐사선이 타 버린 까닭은?',
        choices: ['단위를 서로 다르게 써서', '외계인이 붙잡아 가서', '연료를 깜빡 안 넣어서'],
        answer: 0,
        explain: '한 팀은 파운드 단위, 다른 팀은 미터법 단위로 계산했어요. 단위를 바꾸지 않아 화성에 너무 낮게 들어가 타 버렸어요.',
        hint: '영상 제목에 답이 있어요.' },
      { id: 'q_fl_l2', type: 'ox', source: 'general', videoId: null,
        q: '같은 숫자라도 단위가 다르면 전혀 다른 양이 된다.',
        choices: OX, answer: 0,
        explain: '10cm와 10m는 숫자는 같아도 100배나 차이 나요. 그래서 과학자들은 숫자 옆 단위를 꼭 확인해요.',
        hint: '10cm 자와 10m 줄자를 떠올려 봐요.' },
      { id: 'q_fl_l3', type: 'mc', source: 'video', videoId: 'units', cardId: 'card_fl_test',
        q: '우주로 보낼 부품은 발사 전에 지구에서 어떻게 할까?',
        choices: ['우주처럼 만든 방에서 시험', '일단 쏘고 고장 나면 수리', '반짝반짝 예쁘게 색칠하기'],
        answer: 0,
        explain: '한번 우주로 가면 고치기가 아주 어려워요. 그래서 흔들림, 큰 온도 차, 공기 없는 상태를 지구에서 미리 겪게 해요.',
        hint: '우주에 가면 고쳐 줄 사람이 없어요.' },

      { id: 'q_fl_e1', type: 'mc', source: 'video', videoId: 'snail', cardId: 'card_fl_snail',
        q: '아프리카왕달팽이가 플로리다에서 골칫거리인 이유는?',
        choices: ['식물을 가리지 않고 먹어서', '사람을 쫓아와 꽉 물어서', '밤마다 큰 소리로 울어서'],
        answer: 0,
        explain: '500종이 넘는 식물을 가리지 않고 먹어 치워요. 게다가 알을 한 번에 수백 개씩 낳아서 금세 불어나요.',
        hint: '달팽이는 무엇을 먹고 살까요?' },
      { id: 'q_fl_e2', type: 'mc', source: 'video', videoId: 'snail',
        q: '1966년 플로리다의 첫 왕달팽이 소동은 어떻게 시작됐을까?',
        choices: ['몰래 가져온 3마리', '태풍에 실려 온 수백 마리', '비행기 바퀴에 붙은 알'],
        answer: 0,
        explain: '하와이 여행에서 몰래 가져온 3마리를 정원에 풀어 줬어요. 번식이 아주 빨라서 몇 년 만에 만 마리 넘게 불어났어요.',
        hint: '사람이 몰래 데려왔어요.' },
      { id: 'q_fl_e3', type: 'mc', source: 'general', videoId: null,
        q: '마당에서 아프리카왕달팽이를 찾으면 어떻게 해야 할까?',
        choices: ['만지지 말고 어른께 알려요', '상자에 넣어 몰래 키워요', '가까운 공원에 풀어 줘요'],
        answer: 0,
        explain: '왕달팽이는 사람에게 해로운 기생충을 옮길 수 있어요. 그래서 맨손으로 만지지 말고 어른께 알려 신고해야 해요.',
        hint: '몰래 키우거나 풀어 주면 첫 소동이 되풀이돼요.' },

      { id: 'q_fl_j1', type: 'mc', source: 'general', videoId: null,
        q: '훈련사가 물어요. "탐지견은 숨은 달팽이를 어떻게 찾아낼까?"',
        choices: ['냄새를 맡아서', '소리를 들어서', '맛을 봐서'],
        answer: 0,
        explain: '개는 사람보다 냄새를 훨씬 잘 맡아요. 그래서 덤불 속에 숨은 달팽이도 코로 찾아내요.',
        hint: '강아지가 킁킁대는 모습을 떠올려 봐요.' },
      { id: 'q_fl_j2', type: 'mc', source: 'video', videoId: 'snail',
        q: '눈에 보이는 왕달팽이를 다 잡아도 금세 다시 많아지는 이유는?',
        choices: ['땅속에서 잠자며 숨어 있어서', '비가 오면 하늘에서 떨어져서', '몸이 투명해져서 안 보여서'],
        answer: 0,
        explain: '날이 가물면 땅속에 들어가 껍데기 입구를 막고 몇 달씩 잠을 자요. 그래서 숨어 있던 달팽이와 알이 다시 나와 빈자리를 채워요.',
        hint: '그래서 코가 좋은 탐지견이 필요해요.' },
      { id: 'q_fl_j3', type: 'mc', source: 'video', videoId: 'snail',
        q: '2011년 다시 나타난 플로리다 왕달팽이를 모두 없애기까지 얼마나 걸렸을까?',
        choices: ['약 10년', '약 10일', '약 100년'],
        answer: 0,
        explain: '2011년부터 2021년까지 약 10년 동안 16만 8천 마리를 잡았어요. 한번 퍼지면 없애기가 그만큼 어렵기 때문이에요.',
        hint: '2011년부터 2021년까지예요.' },
      { id: 'q_fl_j4', type: 'mc', source: 'video', videoId: 'snail', cardId: 'card_fl_wolfsnail',
        q: '하와이에서 왕달팽이를 잡으려고 육식 달팽이를 풀었더니?',
        choices: ['토박이 달팽이를 주로 먹었다', '왕달팽이를 싹 다 없앴다', '풀만 먹는 달팽이로 변했다'],
        answer: 0,
        explain: '육식 달팽이는 덩치 큰 왕달팽이 대신 작고 약한 토박이 달팽이를 노렸어요. 그래서 하와이 토박이 달팽이가 많이 사라졌어요.',
        hint: '사냥꾼은 잡기 쉬운 먹잇감을 골라요.' },
      { id: 'q_fl_j5', type: 'mc', source: 'video', videoId: 'snail',
        q: '우리나라에서는 왕달팽이가 밖에서 퍼지지 못했어요. 왜일까?',
        choices: ['겨울이 춥기 때문에', '먹을 풀이 없어서', '고양이가 다 잡아서'],
        answer: 0,
        explain: '따뜻한 동아프리카 출신이라 한겨울 추위를 못 견뎌요. 하지만 겨울이 따뜻해지면 달라질 수 있어서 함부로 풀면 안 돼요.',
        hint: '아프리카와 우리나라 날씨를 비교해 봐요.' },
      { id: 'q_fl_j6', type: 'ox', source: 'general', videoId: null,
        q: '달팽이를 만진 뒤에는 비누로 손을 깨끗이 씻는 게 좋다.',
        choices: OX, answer: 0,
        explain: '달팽이 점액에는 해로운 기생충이나 세균이 있을 수 있어요. 그래서 만진 뒤에는 꼭 손을 씻어야 해요.',
        hint: '밖에서 놀고 들어오면 무엇부터 하나요?' }
    ],

    /* ------------------------------------------------------------------ */
    /* 도감 카드                                                            */
    /* ------------------------------------------------------------------ */
    cards: [
      { id: 'card_cn_cenote',  name: '세노테',        emoji: '💧', videoId: 'chicxulub', fact: '석회암 동굴 천장이 무너져 생긴 천연 우물이에요. 유카탄에만 수천 개가 있어요.' },
      { id: 'card_cn_maya',    name: '마야 문명',      emoji: '🛕', videoId: 'chicxulub', fact: '강이 없는 유카탄에서 세노테 물 덕분에 꽃핀 문명이에요.' },
      { id: 'card_cn_crater',  name: '칙술루브 충돌구', emoji: '☄️', videoId: 'chicxulub', fact: '6,600만 년 전 공룡을 멸종시킨 소행성이 떨어진 자리. 지금은 땅속에 묻혀 있어요.' },
      { id: 'card_cn_iridium', name: '이리듐',        emoji: '🌠', videoId: 'chicxulub', fact: '운석에 많은 물질. 6,600만 년 전 지층에 잔뜩 있어 소행성 충돌의 증거가 됐어요.' },

      { id: 'card_mx_teosinte',  name: '테오신트',        emoji: '🌾', videoId: 'corn',      fact: '옥수수의 야생 조상. 이삭이 손가락 한 마디만 하고 알갱이는 열 개 남짓이에요.' },
      { id: 'card_mx_corn',      name: '사람이 심는 옥수수', emoji: '🌽', videoId: 'corn',    fact: '알갱이가 자루에 꽉 붙어 있어서 사람이 떼어 심어 줘야 잘 자라요.' },
      { id: 'card_mx_nixtamal',  name: '석회물 옥수수',    emoji: '🫓', videoId: 'corn',      fact: '석회물에 삶으면 묶여 있던 비타민이 풀려나요. 마야·아즈텍 사람들의 지혜예요.' },
      { id: 'card_mx_screwworm', name: '불임 파리 작전',   emoji: '🪰', videoId: 'screwworm', fact: '새끼를 못 남기는 수컷 파리를 잔뜩 풀어 해충 파리를 줄이는 방법이에요.' },

      { id: 'card_dv_pupfish', name: '데빌스홀 퍼피시', emoji: '🐟', videoId: 'pupfish', fact: '손가락만 한 파란 물고기. 지구에서 오직 데빌스홀 한 곳에만 살아요.' },
      { id: 'card_dv_lake',    name: '맨리 호수',      emoji: '🏞️', videoId: 'pupfish', fact: '빙하기에 데스밸리를 채웠던 커다란 호수. 지금은 말라서 소금만 남았어요.' },
      { id: 'card_dv_fin',     name: '사라진 배지느러미', emoji: '🐠', videoId: 'pupfish', fact: '물살도 천적도 없는 웅덩이에서 퍼피시는 배지느러미가 없어졌어요.' },
      { id: 'card_dv_court',   name: '물고기 편 판결',  emoji: '⚖️', videoId: 'pupfish', fact: '1976년 미국 대법원이 퍼피시가 살 물을 지켜 주라고 판결했어요.' },

      { id: 'card_wy_edmonto', name: '에드몬토사우루스', emoji: '🦕', videoId: 'mummy', fact: '몸길이 약 12m, 주둥이가 오리 부리처럼 넓적한 초식 공룡이에요.' },
      { id: 'card_wy_hoof',    name: '공룡 발굽',       emoji: '🦶', videoId: 'mummy', fact: '에드몬토사우루스 뒷발에서 파충류 최초로 진짜 발굽이 확인됐어요.' },
      { id: 'card_wy_clay',    name: '진흙 미라',       emoji: '🏺', videoId: 'mummy', fact: '피부처럼 보이지만 사실은 얇은 진흙 막이 몸의 본을 뜬 거예요.' },
      { id: 'card_wy_camel',   name: '낙타의 고향',     emoji: '🐪', videoId: 'camel', fact: '낙타와 라마의 조상은 북아메리카에서 생겨나 다른 대륙으로 퍼졌어요.' },

      { id: 'card_fl_snail',     name: '아프리카왕달팽이', emoji: '🐌', videoId: 'snail', fact: '식물 500종 넘게 먹어 치우는 침입종. 플로리다는 여러 번 박멸 작전을 벌였어요.' },
      { id: 'card_fl_wolfsnail', name: '육식 늑대달팽이', emoji: '🐚', videoId: 'snail', fact: '왕달팽이를 잡으라고 풀었더니 하와이 토박이 달팽이를 잡아먹었어요.' },
      { id: 'card_fl_mco',       name: '화성 기후 궤도선', emoji: '🛰️', videoId: 'units', fact: '1999년, 단위를 바꾸지 않은 실수 때문에 화성 대기에서 타 버린 탐사선이에요.' },
      { id: 'card_fl_test',      name: '우주 시험실',     emoji: '🧪', videoId: 'units', fact: '흔들림, 큰 온도 차, 공기 없는 상태를 지구에서 미리 겪게 해 보고 버틴 부품만 우주로 보내요.' }
    ]
  };
})();
