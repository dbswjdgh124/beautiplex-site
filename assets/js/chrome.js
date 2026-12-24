(function () {
  var ICONS = {
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5V20H4z"/><path d="M10 20v-6h4v6"/></svg>',
    shop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16l-1.2 10H5.2z"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7h12M8 12h12M8 17h12"/><path d="M4 7h.01M4 12h.01M4 17h.01"/></svg>',
    drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3s6 7 6 11a6 6 0 1 1-12 0c0-4 6-11 6-11z"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/><path d="M5 19c3-4 7-7 12-9"/></svg>',
    table: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14"/><path d="M4 10h16M10 10v9"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="6" width="16" height="14"/><path d="M8 4v4M16 4v4M4 11h16"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14v10H8l-3 3z"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h6v14H5zM13 5h6v14h-6z"/></svg>',
    guide: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8h.01"/></svg>',
    help: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.8.4-1.4 1-1.4 1.9M12 17h.01"/></svg>',
    building: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V6h9v14M14 10h5v10"/><path d="M8 9h3M8 13h3M8 17h3"/></svg>'
  };

  function megaHtml(item) {
    var cols = item.cols.map(function (col) {
      var links = col.links.map(function (l) {
        return '<li><a href="' + l[1] + '">' + l[0] + "</a></li>";
      }).join("");
      return '<div class="mega-col"><h3>' + col.title + "</h3><ul>" + links + "</ul></div>";
    }).join("");
    return (
      '<div class="mega" id="mega-' + item.id + '" hidden>' +
        '<div class="mega-inner">' +
          '<div class="mega-cols">' + cols + "</div>" +
          '<aside class="mega-aside">' +
            "<h3>" + item.aside.title + "</h3>" +
            "<p>" + item.aside.text + "</p>" +
            '<a class="btn" href="' + item.aside.href + '">' + item.aside.cta + "</a>" +
          "</aside>" +
        "</div>" +
      "</div>"
    );
  }

  var BRAND_MARK = '<svg class="brand-mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#145C46"/><path fill="#FFFFFF" d="M8.2 6.4h8.6c3.5 0 5.8 1.9 5.8 4.7 0 1.9-1 3.3-2.7 4 2.1.7 3.5 2.3 3.5 4.6 0 3.2-2.5 5.5-6.5 5.5H8.2V6.4zm4.3 3.3v4.2h3.8c1.6 0 2.5-.8 2.5-2.1s-.9-2.1-2.5-2.1h-3.8zm0 7.4v4.6h4.3c1.8 0 2.8-.9 2.8-2.3s-1-2.3-2.8-2.3h-4.3z"/></svg>';

  function brandLockup() {
    return '<span class="brand-lockup">' + BRAND_MARK + '<span class="brand-word">BEAUTIPLEX</span></span>';
  }

  function headerHtml() {
    var gnb = BP.NAV.map(function (item) {
      return (
        '<div class="gnb-item" data-menu="' + item.id + '">' +
          '<a class="gnb-link" href="' + item.href + '" aria-expanded="false" aria-controls="mega-' + item.id + '">' + item.label + "</a>" +
        "</div>"
      );
    }).join("");
    return (
      '<a class="skip-link" href="#main">본문 바로가기</a>' +
      '<div class="utility-bar"><div class="container">' +
        '<a href="/company/">회사소개</a>' +
        '<a href="/partner/">파트너센터</a>' +
        '<a href="/support/">고객지원</a>' +
      "</div></div>" +
      '<header class="site-header" id="site-header">' +
        '<div class="header-main"><div class="container">' +
          '<a class="brand-logo" href="/" aria-label="뷰티플렉스 BEAUTIPLEX">' + brandLockup() + "</a>" +
          '<nav class="gnb" aria-label="주 메뉴">' + gnb + "</nav>" +
          '<div class="header-tools">' +
            '<button class="header-search" type="button" id="btn-search">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16.5 20 20.5"/></svg>' +
              "<span>검색어를 입력해 주세요.</span>" +
            "</button>" +
            '<button class="icon-btn" type="button" id="btn-search-m" aria-label="통합 검색">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16.5 20 20.5"/></svg>' +
            "</button>" +
            '<button class="icon-btn" type="button" id="btn-sitemap" aria-label="전체 메뉴">' +
              '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
            "</button>" +
            '<button class="icon-btn mobile-toggle" type="button" id="btn-drawer" aria-label="전체 메뉴 열기">' +
              '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
            "</button>" +
          "</div>" +
        "</div></div>" +
        BP.NAV.map(megaHtml).join("") +
      "</header>"
    );
  }

  function footerHtml() {
    return (
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-top">' +
            '<a href="/company/">회사소개</a>' +
            '<a href="/support/find-center/">센터찾기</a>' +
            '<a href="/programs/">프로그램</a>' +
            '<a href="/pricing/">요금안내</a>' +
            '<a href="/reservation/">예약안내</a>' +
            '<a href="/guide/">이용가이드</a>' +
            '<a href="/partner/">파트너센터</a>' +
            '<a href="/support/">고객지원</a>' +
            '<a href="/sitemap/">사이트맵</a>' +
          "</div>" +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              brandLockup() +
              "<p>서울·경기·인천 수도권 출장안마·출장마사지 정보 플랫폼입니다.</p>" +
            "</div>" +
            '<div class="footer-col"><h2>서비스</h2>' +
              '<a href="/services/outcall/">방문절차</a>' +
              '<a href="/services/shop/">마사지숍</a>' +
              '<a href="/programs/">프로그램</a>' +
              '<a href="/pricing/">요금비교</a>' +
            "</div>" +
            '<div class="footer-col"><h2>안내</h2>' +
              '<a href="/support/find-center/">센터찾기</a>' +
              '<a href="/guide/">이용가이드</a>' +
              '<a href="/magazine/">매거진</a>' +
              '<a href="/support/">고객지원</a>' +
            "</div>" +
            '<div class="footer-col"><h2>운영</h2>' +
              '<a href="/company/">회사소개</a>' +
              '<a href="/partner/">파트너센터</a>' +
              '<a href="/policy/">이용정책</a>' +
              '<a href="/sitemap/">HTML 사이트맵</a>' +
            "</div>" +
          "</div>" +
          '<div class="legal-row">' +
            '<a href="/policy/">이용약관</a>' +
            '<a href="/policy/">개인정보처리방침</a>' +
            '<a href="/sitemap/">사이트맵</a>' +
          "</div>" +
          '<p class="brand-sep">뷰티플렉스는 동명의 다른 브랜드와 제휴·공식 관계가 없는 독자 플랫폼입니다.</p>' +
        "</div>" +
      "</footer>"
    );
  }

  function overlaysHtml() {
    var banners = (window.BP_BANNERS || []).map(function (b, i) {
      var thumbSrc = b.img ? b.img.replace(/\.webp$/, "-card.webp") : "";
      var thumb = thumbSrc ? '<img src="' + thumbSrc + '" alt="' + b.title + '" width="120" height="68" loading="lazy" decoding="async">' : "<span></span>";
      return '<button type="button" data-goto="' + i + '">' + thumb + "<span>" + (i + 1) + "  " + b.title + "</span></button>";
    }).join("");
    var quick = BP.QUICK.map(function (q) {
      return '<a href="' + q[1] + '">' + q[0] + "</a>";
    }).join("");
    var acc = BP.NAV.map(function (item) {
      var links = item.cols.map(function (col) {
        return col.links.map(function (l) { return '<a href="' + l[1] + '">' + l[0] + "</a>"; }).join("");
      }).join("");
      return '<button class="acc-btn" type="button" aria-expanded="false">' + item.label + '</button><div class="acc-panel">' + links + "</div>";
    }).join("");
    return (
      '<div class="overlay" id="overlay"></div>' +
      '<div class="modal search-modal" id="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-title">' +
        '<button class="icon-btn modal-close" type="button" data-close aria-label="검색 닫기">닫기</button>' +
        '<h2 id="search-title">통합 검색</h2>' +
        '<input id="search-input" type="search" placeholder="검색어를 입력해 주세요." autocomplete="off">' +
        '<div class="search-results" id="search-results"></div>' +
      "</div>" +
      '<div class="modal banner-modal" id="banner-modal" role="dialog" aria-modal="true" aria-labelledby="banner-title">' +
        '<button class="icon-btn modal-close" type="button" data-close aria-label="전체 배너 닫기">닫기</button>' +
        '<h2 id="banner-title">전체 배너 보기</h2>' +
        '<div class="banner-grid">' + banners + "</div>" +
      "</div>" +
      '<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="전체 메뉴">' +
        '<div class="drawer-top"><a class="brand-logo" href="/" aria-label="뷰티플렉스 BEAUTIPLEX">' + brandLockup() + "</a>" +
        '<button class="icon-btn" type="button" id="drawer-close" aria-label="전체 메뉴 닫기">닫기</button></div>' +
        '<div class="drawer-body">' +
          '<p><a href="/company/">회사소개</a> · <a href="/partner/">파트너센터</a> · <a href="/support/">고객지원</a></p>' +
          acc +
          '<div class="drawer-quick">' + quick + "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function closeAll() {
    document.querySelectorAll(".mega").forEach(function (m) {
      m.classList.remove("is-open");
      m.hidden = true;
    });
    document.querySelectorAll(".gnb-link").forEach(function (a) { a.setAttribute("aria-expanded", "false"); });
    document.querySelectorAll(".gnb-item").forEach(function (el) { el.classList.remove("is-open"); });
    ["overlay", "search-modal", "banner-modal", "drawer"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove("is-open");
    });
    if (!document.getElementById("center-modal") || !document.getElementById("center-modal").classList.contains("is-open")) {
      document.body.style.overflow = "";
    }
  }

  function openOverlay(id) {
    document.getElementById("overlay").classList.add("is-open");
    document.getElementById(id).classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function openSearch() {
    closeAll();
    openOverlay("search-modal");
    document.getElementById("search-input").focus();
  }

  function bindChrome() {
    var header = document.getElementById("site-header");
    document.querySelectorAll(".gnb-item").forEach(function (item) {
      var link = item.querySelector(".gnb-link");
      var mega = document.getElementById("mega-" + item.dataset.menu);
      function open() {
        closeAll();
        item.classList.add("is-open");
        link.setAttribute("aria-expanded", "true");
        mega.hidden = false;
        mega.classList.add("is-open");
      }
      item.addEventListener("mouseenter", open);
      link.addEventListener("focus", open);
      link.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (mega.classList.contains("is-open")) closeAll();
          else open();
        }
      });
    });
    header.addEventListener("mouseleave", function () {
      if (window.matchMedia("(min-width: 1025px)").matches) closeAll();
    });

    document.getElementById("btn-search").addEventListener("click", openSearch);
    var searchM = document.getElementById("btn-search-m");
    if (searchM) searchM.addEventListener("click", openSearch);
    document.getElementById("btn-sitemap").addEventListener("click", function () {
      location.href = "/sitemap/";
    });
    var drawerBtn = document.getElementById("btn-drawer");
    if (drawerBtn) {
      drawerBtn.addEventListener("click", function () {
        closeAll();
        document.getElementById("drawer").classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    }
    document.getElementById("drawer-close").addEventListener("click", closeAll);
    document.getElementById("overlay").addEventListener("click", closeAll);
    document.querySelectorAll("[data-close]").forEach(function (btn) {
      btn.addEventListener("click", closeAll);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAll();
    });

    document.querySelectorAll(".acc-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panel = btn.nextElementSibling;
        var open = panel.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });

    var input = document.getElementById("search-input");
    var results = document.getElementById("search-results");
    function renderSearch(q) {
      var query = q.trim().toLowerCase();
      var extra = (BP.CENTERS || []).map(function (c) {
        return { title: c.name, href: "/support/center/" + c.slug + "/", meta: c.keyword + " · " + c.address };
      });
      var pool = BP.SEARCH_INDEX.concat(extra);
      var hits = pool.filter(function (item) {
        return !query || (item.title + " " + item.meta).toLowerCase().indexOf(query) !== -1;
      }).slice(0, 12);
      results.innerHTML = hits.map(function (h) {
        return '<a href="' + h.href + '"><strong>' + h.title + "</strong><small>" + h.meta + "</small></a>";
      }).join("") || "<p>검색 결과가 없습니다.</p>";
    }
    input.addEventListener("input", function () { renderSearch(input.value); });
    renderSearch("");

    document.querySelectorAll("#banner-modal [data-goto]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeAll();
        if (window.BPHero) window.BPHero.go(Number(btn.dataset.goto));
      });
    });
  }

  function ensureCallDock() {
    if (document.body.classList.contains("embed-page")) return;
    var dock = document.querySelector("body > .mobile-call-dock");
    if (!dock) {
      document.body.insertAdjacentHTML(
        "beforeend",
        '<div class="mobile-call-dock"><iframe data-src="/embed/mobile-call-bar.html" title="대표상담하기" width="100%" height="64"></iframe></div>'
      );
      dock = document.querySelector("body > .mobile-call-dock");
    }
    var legacy = document.getElementById("mobile-call-frame");
    if (legacy && dock && !dock.contains(legacy)) legacy.remove();
    if (dock && dock.parentElement === document.body && document.body.lastElementChild !== dock) {
      document.body.appendChild(dock);
    }
    var frame = dock && dock.querySelector("iframe[data-src]");
    if (frame) {
      frame.src = frame.getAttribute("data-src");
      frame.removeAttribute("data-src");
    }
  }

  window.BPChrome = {
    mount: function () {
      if (document.documentElement.classList.contains("is-popup")) {
        var popupTop = document.getElementById("chrome-top");
        var popupBottom = document.getElementById("chrome-bottom");
        if (popupTop) popupTop.remove();
        if (popupBottom) popupBottom.remove();
        ensureCallDock();
        return;
      }
      var top = document.getElementById("chrome-top");
      var bottom = document.getElementById("chrome-bottom");
      if (top) top.outerHTML = headerHtml();
      if (bottom) bottom.outerHTML = footerHtml();
      document.body.insertAdjacentHTML("beforeend", overlaysHtml());
      ensureCallDock();
      bindChrome();
    },
    icons: ICONS
  };
})();
