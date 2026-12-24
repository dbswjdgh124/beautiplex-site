/* Center keywords, addresses, and notices are loaded from generated centers.js. */
window.BP = window.BP || {};

BP.INCHEON_ALIAS = {
  "중구": { targets: ["영종구", "제물포"], label: "구 중구(영종구·제물포) 검색 결과" },
  "동구": { targets: ["제물포"], label: "구 동구(현 제물포) 검색 결과" },
  "서구": { targets: ["서해구", "검단"], label: "구 서구(서해구·검단) 검색 결과" },
  "인천 중구": { targets: ["영종구", "제물포"], label: "구 중구(영종구·제물포) 검색 결과" },
  "인천 동구": { targets: ["제물포"], label: "구 동구(현 제물포) 검색 결과" },
  "인천 서구": { targets: ["서해구", "검단"], label: "구 서구(서해구·검단) 검색 결과" }
};

BP.PROGRAMS = {
  koreanSwedish: {
    name: "한국인스웨디시",
    photo: "/assets/img/photos/hero-04.webp",
    alt: "한국인스웨디시 코스 진행 장면",
    lead: "한국인 관리사가 진행하는 오일 기반 전신 코스입니다. 압의 세기와 집중 부위는 시작 전에 이용자와 담당자가 확인합니다.",
    duration: "60분 · 90분 · 120분",
    type: "오일 코스",
    check: "피부 상태, 오일 알레르기, 임신 여부를 예약 전에 고지합니다.",
    href: "/programs/korean-swedish/"
  },
  koreanMassage: {
    name: "한국인마사지",
    photo: "/assets/img/photos/hands-care.webp",
    alt: "한국인마사지 코스 진행 장면",
    lead: "한국인 관리사가 진행하는 마사지 코스입니다. 건식과 오일 진행 여부는 예약 시 선택한 세부 코스에 따릅니다.",
    duration: "60분 · 90분 · 120분",
    type: "선택 코스",
    check: "복장, 집중 부위, 제외 부위는 시작 전에 확인합니다.",
    href: "/programs/korean-massage/"
  },
  swedish: {
    name: "스웨디시",
    photo: "/assets/img/photos/hero-04.webp",
    alt: "스웨디시 코스 진행 장면",
    lead: "오일 기반의 전신 코스입니다. 압의 세기와 집중 부위는 시작 전에 이용자와 담당자가 확인합니다.",
    duration: "60분 · 90분 · 120분",
    type: "오일 코스",
    check: "피부 상태, 오일 알레르기, 임신 여부를 예약 전에 고지합니다.",
    href: "/programs/swedish/"
  },
  aroma: {
    name: "아로마",
    photo: "/assets/img/photos/aroma-oil.webp",
    alt: "아로마 오일 병",
    lead: "식물성 오일을 사용하는 코스입니다. 오일 종류와 향의 강도는 현장에서 선택합니다.",
    duration: "60분 · 90분 · 120분",
    type: "오일 코스",
    check: "향 민감도와 사용 금지 오일 여부를 사전에 확인합니다.",
    href: "/programs/aroma-care/"
  },
  thai: {
    name: "타이마사지",
    photo: "/assets/img/photos/hero-02.webp",
    alt: "건식 스트레칭 코스 준비 장면",
    lead: "오일 없이 진행하는 건식 코스입니다. 스트레칭 범위는 이용자 가동 범위에 맞춰 조정합니다.",
    duration: "60분 · 90분 · 120분",
    type: "건식 코스",
    check: "편한 복장 준비 여부와 관절 질환 고지 여부를 확인합니다.",
    href: "/programs/thai-care/"
  },
  sports: {
    name: "스포츠마사지",
    photo: "/assets/img/photos/hands-care.webp",
    alt: "근육 부위 수기 케어",
    lead: "운동 후 근육 부위를 중심으로 진행하는 코스입니다. 통증 부위의 강도는 시작 전에 합의합니다.",
    duration: "60분 · 90분",
    type: "집중 코스",
    check: "최근 부상, 수술 이력, 복용 약을 예약 시 고지합니다.",
    href: "/programs/sports-care/"
  },
  body: {
    name: "바디케어",
    photo: "/assets/img/photos/hero-03.webp",
    alt: "바디 오일 케어 장면",
    lead: "등·어깨·하체 등 지정 부위를 중심으로 진행합니다. 전신 코스와 소요 시간이 다릅니다.",
    duration: "60분 · 90분",
    type: "부위 코스",
    check: "집중 부위와 제외 부위를 시작 전에 지정합니다.",
    href: "/programs/body-care/"
  },
  foot: {
    name: "풋케어",
    photo: "/assets/img/photos/hero-06.webp",
    alt: "풋케어용 오일 준비",
    lead: "발과 종아리를 중심으로 진행하는 코스입니다. 다른 코스와 소요 시간·요금 체계가 구분됩니다.",
    duration: "40분 · 60분",
    type: "부위 코스",
    check: "발 피부 상태와 압박 강도를 시작 전에 확인합니다.",
    href: "/programs/foot-care/"
  }
};

BP.PRICES = [
  { program: "swedish", name: "스웨디시", min: 60, base: 90000, outcall: 20000, extra: "심야 할증 여부는 업체별 고지", pay: "현장 후불" },
  { program: "swedish", name: "스웨디시", min: 90, base: 120000, outcall: 20000, extra: "심야 할증 여부는 업체별 고지", pay: "현장 후불" },
  { program: "swedish", name: "스웨디시", min: 120, base: 150000, outcall: 20000, extra: "심야 할증 여부는 업체별 고지", pay: "현장 후불" },
  { program: "aroma", name: "아로마", min: 60, base: 95000, outcall: 20000, extra: "지정 오일 추가 시 별도 고지", pay: "현장 후불" },
  { program: "aroma", name: "아로마", min: 90, base: 125000, outcall: 20000, extra: "지정 오일 추가 시 별도 고지", pay: "현장 후불" },
  { program: "aroma", name: "아로마", min: 120, base: 155000, outcall: 20000, extra: "지정 오일 추가 시 별도 고지", pay: "현장 후불" },
  { program: "thai", name: "타이마사지", min: 60, base: 80000, outcall: 20000, extra: "별도 고지 없음", pay: "현장 후불" },
  { program: "thai", name: "타이마사지", min: 90, base: 110000, outcall: 20000, extra: "별도 고지 없음", pay: "현장 후불" },
  { program: "thai", name: "타이마사지", min: 120, base: 140000, outcall: 20000, extra: "별도 고지 없음", pay: "현장 후불" },
  { program: "sports", name: "스포츠마사지", min: 60, base: 100000, outcall: 20000, extra: "집중 부위 추가는 사전 고지", pay: "현장 후불" },
  { program: "sports", name: "스포츠마사지", min: 90, base: 130000, outcall: 20000, extra: "집중 부위 추가는 사전 고지", pay: "현장 후불" },
  { program: "body", name: "바디케어", min: 60, base: 85000, outcall: 20000, extra: "별도 고지 없음", pay: "현장 후불" },
  { program: "body", name: "바디케어", min: 90, base: 115000, outcall: 20000, extra: "별도 고지 없음", pay: "현장 후불" },
  { program: "foot", name: "풋케어", min: 60, base: 70000, outcall: 15000, extra: "별도 고지 없음", pay: "현장 후불" }
];

BP.CENTERS = BP.CENTERS || [];

BP.NAV = [
  {
    id: "services",
    label: "서비스",
    href: "/services/outcall/",
    cols: [
      { title: "방문 케어", links: [
        ["방문 절차", "/services/outcall/"],
        ["자택 준비", "/magazine/home-space-prep/"],
        ["숙소 확인", "/magazine/stay-front-check/"],
        ["이용가이드", "/guide/"],
        ["방문 가능 지역", "/support/find-center/"]
      ]},
      { title: "마사지숍", links: [
        ["마사지숍 찾기", "/services/shop/"],
        ["테라피숍", "/services/shop/"],
        ["스파", "/services/shop/"],
        ["시설 안내", "/services/shop/"]
      ]}
    ],
    aside: { title: "수도권 센터찾기", text: "서울 25구, 경기 31시·군, 인천 11군·구 기준으로 센터를 조회합니다.", href: "/support/find-center/", cta: "센터찾기" }
  },
  {
    id: "find",
    label: "센터찾기",
    href: "/support/find-center/",
    cols: [
      { title: "검색", links: [
        ["수도권 통합 센터찾기", "/support/find-center/"],
        ["서울 공식 센터", "/support/center/seoul/"],
        ["경기 공식 센터", "/support/center/gyeonggi/"],
        ["인천 공식 센터", "/support/center/incheon/"],
        ["센터명 검색", "/support/find-center/?tab=search"],
        ["지하철역 검색", "/support/find-center/?tab=station"]
      ]},
      { title: "센터 상세", links: [
        ["뷰티플렉스 강남센터", "/support/center/gangnam/"],
        ["뷰티플렉스 성남센터", "/support/center/seongnam/"],
        ["뷰티플렉스 연수구센터", "/support/center/yeonsu/"]
      ]}
    ],
    aside: { title: "이용 안내", text: "물리적 매장 주소와 방문 가능 범위는 상세 페이지에서 구분해 표시합니다.", href: "/support/find-center/", cta: "지도에서 찾기" }
  },
  {
    id: "programs",
    label: "프로그램 및 요금",
    href: "/programs/",
    cols: [
      { title: "프로그램", links: [
        ["한국인스웨디시", "/programs/korean-swedish/"],
        ["한국인마사지", "/programs/korean-massage/"],
        ["스웨디시", "/programs/swedish/"],
        ["아로마", "/programs/aroma-care/"],
        ["타이마사지", "/programs/thai-care/"],
        ["스포츠마사지", "/programs/sports-care/"],
        ["바디케어", "/programs/body-care/"],
        ["풋케어", "/programs/foot-care/"]
      ]},
      { title: "요금비교", links: [
        ["시간별 비교", "/pricing/"],
        ["프로그램별 비교", "/pricing/"],
        ["방문 비용", "/pricing/"],
        ["결제방식", "/pricing/"]
      ]}
    ],
    aside: { title: "요금비교", text: "프로그램과 이용시간별 요금 항목을 비교합니다. 실제 금액은 상담·예약 안내에서 확인합니다.", href: "/pricing/", cta: "요금비교" }
  },
  {
    id: "reserve",
    label: "예약·혜택",
    href: "/reservation/",
    cols: [
      { title: "예약센터", links: [
        ["예약 안내", "/reservation/"],
        ["예약 조회", "/reservation/"],
        ["예약 변경", "/reservation/"],
        ["예약 취소", "/reservation/"]
      ]},
      { title: "혜택·후기", links: [
        ["혜택모음", "/benefits/"],
        ["이용 기준", "/reviews/"]
      ]}
    ],
    aside: { title: "안전 이용", text: "선입금 요구, 과도한 할인 유도 여부를 예약 전에 확인합니다.", href: "/guide/", cta: "이용가이드" }
  },
  {
    id: "life",
    label: "뷰티라이프",
    href: "/magazine/",
    cols: [
      { title: "뷰티·웰니스", links: [
        ["뷰티케어", "/beauty/"],
        ["웰니스", "/wellness/"]
      ]},
      { title: "매거진", links: [
        ["마사지 가이드", "/magazine/course-time-check/"],
        ["홈케어 라이프", "/magazine/home-space-prep/"],
        ["웰니스 스토리", "/wellness/"],
        ["안전 이용 가이드", "/guide/prepay-check/"]
      ]}
    ],
    aside: { title: "정보성 콘텐츠", text: "코스 선택, 방문 준비, 안전 이용 안내를 매거진과 가이드에서 제공합니다.", href: "/magazine/", cta: "매거진" }
  },
  {
    id: "support",
    label: "고객지원",
    href: "/support/",
    cols: [
      { title: "고객지원", links: [
        ["공지사항", "/support/"],
        ["자주 묻는 질문", "/support/"],
        ["센터찾기", "/support/find-center/"],
        ["1:1 문의", "/support/"],
        ["이용정책", "/policy/"]
      ]},
      { title: "이용가이드", links: [
        ["처음 이용하기", "/guide/first-use/"],
        ["예약 가이드", "/guide/cancel-change/"],
        ["안전 이용", "/guide/safety-manner/"],
        ["피해 예방", "/guide/prepay-check/"]
      ]}
    ],
    aside: { title: "HTML 사이트맵", text: "공개 페이지를 한 화면에서 확인합니다.", href: "/sitemap/", cta: "사이트맵" }
  }
];

BP.QUICK = [
  ["센터찾기", "/support/find-center/", "pin"],
  ["방문절차", "/services/outcall/", "home"],
  ["마사지숍", "/services/shop/", "shop"],
  ["프로그램", "/programs/", "list"],
  ["뷰티케어", "/beauty/", "drop"],
  ["웰니스", "/wellness/", "leaf"],
  ["요금비교", "/pricing/", "table"],
  ["예약센터", "/reservation/", "calendar"],
  ["혜택모음", "/benefits/", "ticket"],
  ["이용 기준", "/reviews/", "chat"],
  ["매거진", "/magazine/", "book"],
  ["이용가이드", "/guide/", "guide"],
  ["고객지원", "/support/", "help"],
  ["파트너센터", "/partner/", "building"]
];

BP.SEARCH_INDEX = [
  { title: "수도권 센터찾기", href: "/support/find-center/", meta: "고객지원" },
  { title: "서울출장안마 서울출장마사지", href: "/support/center/seoul/", meta: "서울 공식 센터" },
  { title: "경기출장안마 경기도출장마사지", href: "/support/center/gyeonggi/", meta: "경기 공식 센터" },
  { title: "인천출장안마 인천출장마사지", href: "/support/center/incheon/", meta: "인천 공식 센터" },
  { title: "뷰티플렉스 강남센터", href: "/support/center/gangnam/", meta: "서울 강남" },
  { title: "뷰티플렉스 성남센터", href: "/support/center/seongnam/", meta: "경기도 성남" },
  { title: "뷰티플렉스 연수구센터", href: "/support/center/yeonsu/", meta: "인천 연수구" },
  { title: "프로그램 안내", href: "/programs/", meta: "한국인스웨디시·한국인마사지·스웨디시·아로마·타이" },
  { title: "한국인스웨디시", href: "/programs/korean-swedish/", meta: "프로그램" },
  { title: "한국인마사지", href: "/programs/korean-massage/", meta: "프로그램" },
  { title: "아로마케어", href: "/programs/aroma-care/", meta: "프로그램" },
  { title: "타이케어", href: "/programs/thai-care/", meta: "프로그램" },
  { title: "스웨디시", href: "/programs/swedish/", meta: "프로그램" },
  { title: "딥케어", href: "/programs/deep-care/", meta: "프로그램" },
  { title: "요금비교", href: "/pricing/", meta: "프로그램·이용시간" },
  { title: "이용가이드", href: "/guide/", meta: "예약·안전" },
  { title: "첫 이용 안내", href: "/guide/first-use/", meta: "이용가이드" },
  { title: "매거진", href: "/magazine/", meta: "정보성 콘텐츠" },
  { title: "뷰티라이프", href: "/beauty/", meta: "전문가 Q&A·케어 노하우" },
  { title: "웰니스 가이드", href: "/wellness/", meta: "컨디션 관리" },
  { title: "회사소개", href: "/company/", meta: "브랜드" },
  { title: "파트너센터", href: "/partner/", meta: "입점 안내" },
  { title: "고객지원", href: "/support/", meta: "공지·문의" },
  { title: "HTML 사이트맵", href: "/sitemap/", meta: "전체 메뉴" }
];

BP.won = function (n) {
  return n.toLocaleString("ko-KR") + "원";
};

BP.resolveIncheon = function (input) {
  var key = String(input || "").trim();
  if (BP.INCHEON_ALIAS[key]) return BP.INCHEON_ALIAS[key];
  var short = key.replace(/^인천(광역시)?\s*/, "");
  if (BP.INCHEON_ALIAS[short]) return BP.INCHEON_ALIAS[short];
  return null;
};

BP.getCenter = function (id) {
  return BP.CENTERS.find(function (c) { return String(c.id) === String(id); });
};
