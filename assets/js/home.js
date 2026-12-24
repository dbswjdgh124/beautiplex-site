(function () {
  var banners = [
    { tone: "dark", img: "/assets/img/banners/warm-interior.webp", title: "수도권 공식 센터 통합 조회", text: "서울·경기·인천 67개 지역 키워드로 센터를 조회합니다.", href: "/support/find-center/" },
    { tone: "dark", img: "/assets/img/banners/seoul-night.webp", title: "야간 예약 접수 안내", text: "야간 접수는 센터별 예약 화면에서 조건을 확인합니다.", href: "/reservation/" },
    { tone: "dark", img: "/assets/img/banners/hotel-linen.webp", title: "출장 홈케어 프로그램", text: "자택·숙소 방문 코스의 시간·진행 방식을 구분합니다.", href: "/services/outcall/" },
    { tone: "dark", img: "/assets/img/banners/stone-interior.webp", title: "매장 관리 코스 구성", text: "매장 방문 코스의 소요 시간과 사전 확인 항목을 안내합니다.", href: "/services/shop/" },
    { tone: "dark", img: "/assets/img/photos/city-arch.webp", title: "프로그램·요금 안내", text: "코스 유형과 이용시간 항목을 표로 비교합니다.", href: "/pricing/" },
    { tone: "dark", img: "/assets/img/photos/white-interior.webp", title: "이용 전 안전 확인 항목", text: "선입금 요구와 취소 기준을 예약 전에 확인합니다.", href: "/guide/" }
  ];
  window.BP_BANNERS = banners;

  var HOME_QUICK = [
    ["방문절차", "/services/outcall/", "home"],
    ["한국인스웨디시", "/programs/korean-swedish/", "drop"],
    ["한국인마사지", "/programs/korean-massage/", "leaf"],
    ["아로마케어", "/programs/aroma-care/", "drop"],
    ["타이케어", "/programs/thai-care/", "leaf"],
    ["스웨디시", "/programs/swedish/", "list"],
    ["센터찾기", "/support/find-center/", "pin"],
    ["전체프로그램", "/programs/", "list"],
    ["요금안내", "/pricing/", "table"],
    ["예약·혜택", "/benefits/", "ticket"],
    ["뷰티라이프", "/beauty/", "guide"],
    ["매거진", "/magazine/", "book"],
    ["파트너센터", "/partner/", "building"],
    ["고객지원", "/support/", "help"]
  ];

  var PROMOS = [
    { title: "이달의 예약 혜택", sub: "출장·매장 접수 조건 안내", href: "/benefits/", link: "혜택 안내", img: "/assets/img/gallery/linen.webp", alt: "예약 혜택 안내 이미지" },
    { title: "야간 예약 접수", sub: "센터별 야간 조건 안내", href: "/reservation/", link: "예약 안내", img: "/assets/img/photos/hotel-room.webp", alt: "야간 예약 안내 이미지" },
    { title: "공식 센터 조회", sub: "67개 지역 주소 안내", href: "/support/find-center/", link: "센터찾기", img: "/assets/img/photos/office-lobby.webp", alt: "공식 센터 안내 이미지" }
  ];

  var MD_ITEMS = [
    { channel: "outcall", name: "출장 한국인스웨디시", spec: "60분 · 오일 코스", img: "/assets/img/photos/hero-04.webp", href: "/programs/outcall-korean-swedish/" },
    { channel: "outcall", name: "출장 한국인마사지", spec: "90분 · 선택 코스", img: "/assets/img/photos/hands-care.webp", href: "/programs/outcall-korean-massage/" },
    { channel: "outcall", name: "출장 스웨디시", spec: "60분 · 오일 코스", img: "/assets/img/gallery/white-room.webp", href: "/programs/outcall-swedish/" },
    { channel: "outcall", name: "출장 아로마", spec: "90분 · 오일 코스", img: "/assets/img/photos/aroma-oil.webp", href: "/programs/outcall-aroma/" },
    { channel: "shop", name: "매장 타이케어", spec: "60분 · 건식 코스", img: "/assets/img/photos/hero-02.webp", href: "/programs/shop-thai/" },
    { channel: "shop", name: "매장 스웨디시", spec: "90분 · 오일 코스", img: "/assets/img/gallery/white-room.webp", href: "/programs/shop-swedish/" },
    { channel: "outcall", name: "출장 바디케어", spec: "60분 · 부위 코스", img: "/assets/img/photos/hero-03.webp", href: "/programs/outcall-body/" },
    { channel: "shop", name: "매장 풋케어", spec: "60분 · 부위 코스", img: "/assets/img/photos/hero-06.webp", href: "/programs/shop-foot/" },
    { channel: "outcall", name: "출장 스포츠케어", spec: "60분 · 집중 코스", img: "/assets/img/photos/hands-care.webp", href: "/programs/outcall-sports/" },
    { channel: "shop", name: "매장 아로마", spec: "120분 · 오일 코스", img: "/assets/img/gallery/still-life.webp", href: "/programs/shop-aroma/" }
  ];

  var DEALS = [
    { tag: "야간 가능", name: "출장 한국인스웨디시 야간 코스", desc: "자택·숙소 방문 전 출입·주차 조건을 확인합니다.", img: "/assets/img/photos/hero-04.webp", href: "/programs/night-korean-swedish/" },
    { tag: "수도권", name: "출장 한국인마사지 코스", desc: "건식과 오일 진행 여부는 예약 시 선택한 세부 코스에 따릅니다.", img: "/assets/img/photos/hands-care.webp", href: "/programs/outcall-korean-massage/" },
    { tag: "수도권", name: "출장 아로마 코스", desc: "오일 종류와 향 강도는 현장에서 선택합니다.", img: "/assets/img/photos/aroma-oil.webp", href: "/programs/outcall-aroma/" },
    { tag: "매장", name: "매장 타이케어 코스", desc: "건식 코스이며 스트레칭 범위는 시작 전에 맞춥니다.", img: "/assets/img/photos/hero-02.webp", href: "/programs/shop-thai/" },
  ];

  var RANK_CATS = [
    ["all", "전체", "/assets/img/photos/white-interior.webp"],
    ["korean", "한국인", "/assets/img/photos/hands-care.webp"],
    ["swedish", "스웨디시", "/assets/img/photos/hero-04.webp"],
    ["aroma", "아로마", "/assets/img/photos/aroma-oil.webp"],
    ["thai", "타이", "/assets/img/photos/hero-02.webp"],
    ["sports", "스포츠", "/assets/img/photos/hands-care.webp"],
    ["body", "바디", "/assets/img/photos/hero-03.webp"],
    ["foot", "풋케어", "/assets/img/photos/hero-06.webp"],
    ["outcall", "출장", "/assets/img/banners/hotel-linen.webp"],
    ["shop", "매장", "/assets/img/gallery/white-room.webp"],
    ["night", "야간", "/assets/img/banners/seoul-night.webp"],
    ["m60", "60분", "/assets/img/gallery/linen.webp"]
  ];

  var RANK_ITEMS = [
    { channel: "outcall", cats: ["korean", "swedish", "outcall", "night", "m60"], name: "출장 한국인스웨디시", spec: "60분 · 오일 코스", img: "/assets/img/photos/hero-04.webp", href: "/programs/outcall-korean-swedish/" },
    { channel: "outcall", cats: ["korean", "outcall", "m90"], name: "출장 한국인마사지", spec: "90분 · 선택 코스", img: "/assets/img/photos/hands-care.webp", href: "/programs/outcall-korean-massage/" },
    { channel: "outcall", cats: ["swedish", "outcall", "night", "m60"], name: "출장 스웨디시", spec: "60분 · 오일 코스", img: "/assets/img/gallery/white-room.webp", href: "/programs/outcall-swedish/" },
    { channel: "outcall", cats: ["aroma", "outcall", "m90"], name: "출장 아로마", spec: "90분 · 오일 코스", img: "/assets/img/photos/aroma-oil.webp", href: "/programs/outcall-aroma/" },
    { channel: "shop", cats: ["thai", "shop", "m60"], name: "매장 타이케어", spec: "60분 · 건식 코스", img: "/assets/img/photos/hero-02.webp", href: "/programs/shop-thai/" },
    { channel: "shop", cats: ["swedish", "shop", "m90"], name: "매장 스웨디시", spec: "90분 · 오일 코스", img: "/assets/img/gallery/white-room.webp", href: "/programs/shop-swedish/" },
    { channel: "outcall", cats: ["body", "outcall", "m60"], name: "출장 바디케어", spec: "60분 · 부위 코스", img: "/assets/img/photos/hero-03.webp", href: "/programs/outcall-body/" },
    { channel: "shop", cats: ["foot", "shop", "m60"], name: "매장 풋케어", spec: "60분 · 부위 코스", img: "/assets/img/photos/hero-06.webp", href: "/programs/shop-foot/" },
    { channel: "outcall", cats: ["sports", "outcall", "night", "m60"], name: "출장 스포츠케어", spec: "60분 · 집중 코스", img: "/assets/img/photos/hero-03.webp", href: "/programs/outcall-sports/" },
    { channel: "shop", cats: ["aroma", "shop", "m90"], name: "매장 아로마", spec: "90분 · 오일 코스", img: "/assets/img/gallery/still-life.webp", href: "/programs/shop-aroma/" }
  ];

  var PASTELS = [
    { title: "이달의 예약 혜택", text: "출장·매장 접수 조건을 혜택 안내에서 확인합니다.", href: "/benefits/" },
    { title: "야간 예약 안내", text: "야간 접수는 센터별 예약 화면에서 조건을 확인합니다.", href: "/reservation/" },
    { title: "기업 복지 제휴", text: "제휴 범위와 제출 항목은 회사소개 안내를 따릅니다.", href: "/company/" }
  ];

  var LINEUP = [
    { en: "KOREAN SWEDISH", ko: "한국인스웨디시", desc: "한국인 관리사가 진행하는 오일 기반 전신 코스. 압의 세기와 집중 부위를 시작 전에 맞춥니다.", img: "/assets/img/photos/hero-04.webp", href: "/programs/korean-swedish/" },
    { en: "KOREAN MASSAGE", ko: "한국인마사지", desc: "한국인 관리사가 진행하는 마사지 코스. 건식과 오일 진행 여부는 예약 시 선택한 세부 코스에 따릅니다.", img: "/assets/img/photos/hands-care.webp", href: "/programs/korean-massage/" },
    { en: "AROMA LINE", ko: "아로마 라인", desc: "식물성 오일 코스. 향 강도와 사용 금지 오일을 사전에 확인합니다.", img: "/assets/img/photos/aroma-oil.webp", href: "/programs/aroma-care/" },
    { en: "SWEDISH LINE", ko: "스웨디시 라인", desc: "오일 기반 전신 코스. 피부 상태와 오일 알레르기를 예약 전에 확인합니다.", img: "/assets/img/gallery/white-room.webp", href: "/programs/swedish/" },
  ];

  var NEWS = [
    { title: "코스 시간 선택 시 확인할 항목", img: "/assets/img/photos/magazine-desk.webp", href: "/magazine/course-time-check/" },
    { title: "자택 방문 전 공간 준비 목록", img: "/assets/img/photos/interior-light.webp", href: "/magazine/home-space-prep/" },
    { title: "숙소 방문 시 프런트 확인 사항", img: "/assets/img/photos/linen.webp", href: "/magazine/stay-front-check/" },
    { title: "선입금 요구 시 점검 기준", img: "/assets/img/photos/paper-docs.webp", href: "/guide/prepay-check/" }
  ];

  var LIFE = [
    { cat: "홈케어 라이프", title: "자택 방문 전 공간 준비 목록\n주차·출입·조명 상태 정리", img: "/assets/img/photos/interior-light.webp", href: "/magazine/home-space-prep/" },
    { cat: "마사지 가이드", title: "코스 시간 선택 시 확인할 항목\n60분과 90분 구분 기준", img: "/assets/img/photos/magazine-desk.webp", href: "/magazine/course-time-check/" },
    { cat: "안전 이용", title: "선입금 요구 시 점검 기준\n결제 시점과 취소 조건 확인", img: "/assets/img/photos/paper-docs.webp", href: "/guide/prepay-check/" },
    { cat: "뷰티 트렌드", title: "아로마 오일 표기 확인 방법\n원료명과 알레르기 고지 문구", img: "/assets/img/photos/aroma-oil.webp", href: "/beauty/tip-aroma-label/" }
  ];

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var index = 0;
  var timer = null;
  var playing = !reduce;
  var startX = 0;
  var promoIndex = 0;
  var pastelIndex = 0;
  var mdChannel = "all";
  var rankChannel = "all";
  var rankCat = "all";

  function thumb(src) {
    if (/\/(banners\/[^/]+|photos\/(city-arch|white-interior|office-lobby))\.webp$/.test(src)) {
      return src.replace(/\.webp$/, "-card.webp");
    }
    return src;
  }

  function heroSrc(src) {
    if (window.matchMedia("(max-width: 480px)").matches && /\/assets\/img\/banners\/[^/]+\.webp$/.test(src) && src.indexOf("-m.webp") === -1) {
      return src.replace(/\.webp$/, "-m.webp");
    }
    return src;
  }

  function slideHtml(b, i) {
    var img = i === 0
      ? '<img src="' + b.img + '" alt="' + b.title + '" width="1600" height="844" fetchpriority="high">'
      : '<img data-src="' + heroSrc(b.img) + '" alt="' + b.title + '" width="1600" height="844" decoding="async" loading="lazy" fetchpriority="low">';
    return (
      '<article class="hero-slide tone-' + b.tone + (i === 0 ? " is-active" : "") + '">' +
        '<a class="hero-hit" href="' + b.href + '">' +
          img +
          '<div class="hero-copy"><h2>' + b.title + "</h2><p>" + b.text + "</p></div>" +
        "</a>" +
      "</article>"
    );
  }

  function renderHero() {
    var track = document.getElementById("hero-track");
    if (!track) return;
    if (track.querySelector(".hero-slide")) {
      track.insertAdjacentHTML("beforeend", banners.slice(1).map(function (b, i) { return slideHtml(b, i + 1); }).join(""));
      return;
    }
    track.innerHTML = banners.map(slideHtml).join("");
  }

  function loadSlide(slide) {
    if (!slide) return;
    var img = slide.querySelector("img[data-src]");
    if (!img) return;
    img.src = img.getAttribute("data-src");
    img.removeAttribute("data-src");
  }

  function go(n) {
    var slides = document.querySelectorAll(".hero-slide");
    if (!slides.length) return;
    index = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle("is-active", i === index); });
    loadSlide(slides[index]);
    if (index !== 0) loadSlide(slides[(index + 1) % slides.length]);
    var count = document.getElementById("hero-count");
    if (count) count.textContent = (index + 1) + " | " + slides.length;
  }

  function play() {
    stop();
    if (!playing || reduce) return;
    timer = setInterval(function () { go(index + 1); }, 5500);
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  function bindHero() {
    if (!document.getElementById("hero-track")) return;
    renderHero();
    go(0);
    document.getElementById("hero-prev").addEventListener("click", function (e) {
      e.preventDefault();
      go(index - 1);
      play();
    });
    document.getElementById("hero-next").addEventListener("click", function (e) {
      e.preventDefault();
      go(index + 1);
      play();
    });
    document.getElementById("hero-toggle").addEventListener("click", function () {
      playing = !playing;
      this.textContent = playing ? "||" : "▶";
      this.setAttribute("aria-pressed", playing ? "false" : "true");
      this.setAttribute("aria-label", playing ? "배너 일시정지" : "배너 재생");
      if (playing) play(); else stop();
    });
    document.getElementById("btn-all-banners").addEventListener("click", function () {
      document.getElementById("overlay").classList.add("is-open");
      document.getElementById("banner-modal").classList.add("is-open");
      document.body.style.overflow = "hidden";
    });
    if (reduce) {
      playing = false;
      var t = document.getElementById("hero-toggle");
      t.textContent = "▶";
      t.setAttribute("aria-pressed", "true");
    } else {
      play();
    }
    var hero = document.getElementById("hero");
    hero.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "ArrowRight") go(index + 1);
    });
    hero.addEventListener("touchstart", function (e) { startX = e.changedTouches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  function renderQuick() {
    var list = document.getElementById("quick-list");
    if (!list) return;
    list.innerHTML = HOME_QUICK.map(function (q) {
      return '<li><a href="' + q[1] + '"><span class="quick-ico">' + BPChrome.icons[q[2]] + "</span><span>" + q[0] + "</span></a></li>";
    }).join("");
  }

  function renderPromo() {
    var frame = document.getElementById("promo-frame");
    var dots = document.getElementById("promo-dots");
    if (!frame) return;
    var p = PROMOS[promoIndex];
    frame.innerHTML =
      '<a class="promo-card" href="' + p.href + '">' +
        '<div class="promo-copy"><strong>' + p.title + "<br>" + p.sub + '</strong><span>' + p.link + "</span></div>" +
        '<img src="' + thumb(p.img) + '" alt="' + p.alt + '" width="640" height="426" loading="lazy" decoding="async" fetchpriority="low">' +
      "</a>";
    dots.innerHTML = PROMOS.map(function (_, i) {
      return '<button type="button" class="' + (i === promoIndex ? "is-active" : "") + '" data-promo="' + i + '" aria-label="프로모션 ' + (i + 1) + '"></button>';
    }).join("");
    dots.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        promoIndex = Number(btn.dataset.promo);
        renderPromo();
      });
    });
  }

  function productCard(item) {
    return (
      '<a class="product-card" href="' + item.href + '">' +
        '<span class="product-photo"><img src="' + thumb(item.img) + '" alt="' + item.name + '" width="640" height="426" loading="lazy" decoding="async" fetchpriority="low"></span>' +
        '<span class="product-meta"><strong>' + item.name + "</strong><em>" + item.spec + '</em><b>요금 안내</b></span>' +
      "</a>"
    );
  }

  function renderMd() {
    var rail = document.getElementById("md-rail");
    if (!rail) return;
    rail.innerHTML = MD_ITEMS.filter(function (item) {
      return mdChannel === "all" || item.channel === mdChannel;
    }).map(productCard).join("");
    updateProgress("md-rail");
  }

  function renderDeals() {
    var grid = document.getElementById("deal-grid");
    if (!grid) return;
    grid.innerHTML = DEALS.map(function (item) {
      return (
        '<a class="deal-card" href="' + item.href + '">' +
          '<span class="deal-photo"><img src="' + thumb(item.img) + '" alt="' + item.name + '" width="640" height="426" loading="lazy" decoding="async" fetchpriority="low"><i>' + item.tag + "</i></span>" +
          '<span class="deal-body"><strong>' + item.name + "</strong><em>" + item.desc + '</em><b>오늘 예약 가능 · 요금 안내</b></span>' +
        "</a>"
      );
    }).join("");
    updateProgress("deal-grid");
  }

  function renderRankCats() {
    var bar = document.getElementById("rank-cats");
    if (!bar) return;
    bar.innerHTML = RANK_CATS.map(function (c) {
      return '<button type="button" class="' + (c[0] === rankCat ? "is-active" : "") + '" data-rank-cat="' + c[0] + '"><img src="' + thumb(c[2]) + '" alt="' + c[1] + ' 분류" width="640" height="426" loading="lazy" decoding="async" fetchpriority="low"><span>' + c[1] + "</span></button>";
    }).join("");
    bar.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        rankCat = btn.dataset.rankCat;
        renderRankCats();
        renderRank();
      });
    });
  }

  function renderRank() {
    var grid = document.getElementById("rank-grid");
    if (!grid) return;
    var items = RANK_ITEMS.filter(function (item) {
      var channelOk = rankChannel === "all" || item.channel === rankChannel;
      var catOk = rankCat === "all" || item.cats.indexOf(rankCat) !== -1 || item.channel === rankCat;
      return channelOk && catOk;
    }).slice(0, 4);
    grid.innerHTML = items.map(function (item, i) {
      return (
        '<a class="rank-card" href="' + item.href + '">' +
          '<span class="rank-photo"><img src="' + thumb(item.img) + '" alt="' + item.name + '" width="640" height="426" loading="lazy" decoding="async" fetchpriority="low"><i>' + (i + 1) + "</i></span>" +
          '<span class="product-meta"><strong>' + item.name + "</strong><em>" + item.spec + '</em><b>요금 안내</b></span>' +
        "</a>"
      );
    }).join("") || "<p>해당 조건의 코스 안내가 없습니다.</p>";
  }

  function renderPastel() {
    var track = document.getElementById("hub-pastel-track");
    var dots = document.getElementById("hub-pastel-dots");
    if (!track) return;
    var p = PASTELS[pastelIndex];
    track.innerHTML =
      '<a class="hub-pastel-card" href="' + p.href + '">' +
        "<strong>" + p.title + "</strong><span>" + p.text + '</span><i aria-hidden="true">→</i>' +
      "</a>";
    dots.innerHTML = PASTELS.map(function (_, i) {
      return '<button type="button" class="' + (i === pastelIndex ? "is-active" : "") + '" data-pastel="' + i + '" aria-label="혜택 카드 ' + (i + 1) + '"></button>';
    }).join("");
    dots.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pastelIndex = Number(btn.dataset.pastel);
        renderPastel();
      });
    });
  }

  function renderLineup() {
    var rail = document.getElementById("lineup-rail");
    if (!rail) return;
    rail.innerHTML = LINEUP.map(function (item) {
      return (
        '<a class="lineup-card" href="' + item.href + '">' +
          '<span class="lineup-photo"><img src="' + thumb(item.img) + '" alt="' + item.ko + '" width="640" height="426" loading="lazy" decoding="async" fetchpriority="low"><span><small>' + item.en + "</small><strong>" + item.ko + "</strong></span></span>" +
          "<em>" + item.desc + "</em>" +
        "</a>"
      );
    }).join("");
    updateProgress("lineup-rail");
  }

  function renderNews() {
    var grid = document.getElementById("news-grid");
    if (!grid) return;
    grid.innerHTML = NEWS.map(function (item) {
      return (
        '<a class="news-card" href="' + item.href + '">' +
          '<img src="' + thumb(item.img) + '" alt="' + item.title + '" width="640" height="426" loading="lazy" decoding="async" fetchpriority="low">' +
          "<span><strong>" + item.title + "</strong><i>&gt;</i></span>" +
        "</a>"
      );
    }).join("");
    updateProgress("news-grid");
  }

  function renderLife() {
    var grid = document.getElementById("life-mag-grid");
    if (!grid) return;
    grid.innerHTML = LIFE.map(function (item) {
      var lines = item.title.split("\n");
      return (
        '<a class="life-card" href="' + item.href + '">' +
          '<img src="' + thumb(item.img) + '" alt="' + lines[0] + '" width="640" height="426" loading="lazy" decoding="async" fetchpriority="low">' +
          "<small>" + item.cat + "</small>" +
          "<strong>" + lines[0] + "<br>" + lines[1] + "</strong>" +
        "</a>"
      );
    }).join("");
  }

  function updateProgress(id) {
    var el = document.getElementById(id);
    var bar = document.querySelector('[data-progress="' + id + '"] span');
    if (!el || !bar) return;
    var max = el.scrollWidth - el.clientWidth;
    var ratio = max > 0 ? el.scrollLeft / max : 0;
    var visible = el.scrollWidth ? el.clientWidth / el.scrollWidth : 1;
    bar.style.width = Math.max(18, visible * 100) + "%";
    bar.style.transform = "translateX(" + ratio * ((100 / Math.max(visible, 0.18)) - 100) + "%)";
  }

  function bindRails() {
    ["md-rail", "deal-grid", "lineup-rail", "news-grid"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("scroll", function () { updateProgress(id); }, { passive: true });
      updateProgress(id);
    });
    document.querySelectorAll(".rail-next").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var el = document.getElementById(btn.dataset.rail);
        if (!el) return;
        el.scrollBy({ left: Math.min(320, el.clientWidth * 0.8), behavior: reduce ? "auto" : "smooth" });
      });
    });
  }

  function bindTabs() {
    document.querySelectorAll("#md-tabs button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("#md-tabs button").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        mdChannel = btn.dataset.md;
        renderMd();
      });
    });
    document.querySelectorAll("#rank-tabs button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("#rank-tabs button").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        rankChannel = btn.dataset.rankChannel;
        renderRank();
      });
    });
  }

  function fillHubIcons() {
    document.querySelectorAll(".hub-ico").forEach(function (el) {
      el.innerHTML = BPChrome.icons[el.dataset.ico] || "";
    });
  }

  function bootHome() {
    BPChrome.mount();
    bindHero();
    renderQuick();
    renderPromo();
    function renderBelow() {
      renderMd();
      renderDeals();
      renderRankCats();
      renderRank();
      renderPastel();
      fillHubIcons();
      renderLineup();
      renderNews();
      renderLife();
      bindTabs();
      bindRails();
    }
    if ("requestIdleCallback" in window) requestIdleCallback(renderBelow, { timeout: 900 });
    else setTimeout(renderBelow, 1);
    document.querySelectorAll(".faq-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panel = btn.nextElementSibling;
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
        panel.hidden = open;
      });
    });
    window.setInterval(function () {
      promoIndex = (promoIndex + 1) % PROMOS.length;
      renderPromo();
    }, 6500);
    window.setTimeout(function () {
      var slides = document.querySelectorAll(".hero-slide");
      if (slides.length > 1) loadSlide(slides[1]);
    }, 2500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootHome);
  else bootHome();

  window.BPHero = { go: go };
})();
