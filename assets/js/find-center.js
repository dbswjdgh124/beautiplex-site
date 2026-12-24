(function () {
  var map, markers = {};
  var activeId = null;
  var state = {
    tab: "region",
    metro: "",
    sigungu: "",
    q: "",
    line: "",
    station: "",
    aliasNote: "",
    near: null,
    userLoc: null
  };
  var userMarker = null;

  var SVC = {
    swedish: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14c4-6 12-6 16 0"/><path d="M7 17h10"/></svg>',
    aroma: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3s5 6 5 10a5 5 0 1 1-10 0c0-4 5-10 5-10z"/></svg>',
    visit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5V20H4z"/></svg>'
  };
  var SVC_ROW = '<div class="svc-row"><span>' + SVC.swedish + "스웨디시</span><span>" + SVC.aroma + "아로마</span><span>" + SVC.visit + "방문</span></div>";

  function params() { return new URLSearchParams(location.search); }

  function fillMetro() {
    document.getElementById("f-metro").innerHTML = '<option value="">광역시/도</option>' +
      ["서울특별시", "경기도", "인천광역시"].map(function (m) {
        return '<option value="' + m + '">' + m + "</option>";
      }).join("");
  }

  function districtsFor(metro) {
    if (metro === "서울특별시") return BP.SEOUL;
    if (metro === "경기도") return BP.GYEONGGI;
    if (metro === "인천광역시") return BP.INCHEON.concat(["중구", "동구", "서구"]);
    return BP.SEOUL.concat(BP.GYEONGGI, BP.INCHEON);
  }

  function fillSigungu() {
    var sel = document.getElementById("f-sigungu");
    sel.innerHTML = '<option value="">시/군/구</option>' + districtsFor(state.metro).map(function (d) {
      var label = (d === "중구" || d === "동구" || d === "서구") ? d + " (구 명칭)" : d;
      return '<option value="' + d + '">' + label + "</option>";
    }).join("");
    if (state.sigungu) sel.value = state.sigungu;
  }

  function fillStations() {
    var lines = [];
    BP.STATIONS.forEach(function (s) {
      if (s.line && s.name && lines.indexOf(s.line) === -1) lines.push(s.line);
    });
    document.getElementById("f-line").innerHTML = '<option value="">호선</option>' + lines.map(function (l) {
      return '<option value="' + l + '">' + l + "</option>";
    }).join("");
    fillStationNames();
  }

  function fillStationNames() {
    var names = BP.STATIONS.filter(function (s) {
      return s.name && (!state.line || s.line === state.line);
    });
    document.getElementById("f-station").innerHTML = '<option value="">역명</option>' + names.map(function (s) {
      return '<option value="' + s.name + '">' + s.name + "</option>";
    }).join("");
  }

  function distanceKm(a, b) {
    if (window.BPGeo) return BPGeo.distanceKm(a, b);
    var r = 6371;
    var dLat = (b.lat - a.lat) * Math.PI / 180;
    var dLng = (b.lng - a.lng) * Math.PI / 180;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * r * Math.asin(Math.sqrt(s));
  }

  function origin() {
    return state.near || state.userLoc;
  }

  function matches(center) {
    state.aliasNote = "";
    if (state.near) {
      return distanceKm(state.near, center) <= 25;
    }
    if (state.tab === "region") {
      if (state.metro && center.metro !== state.metro) return false;
      if (!state.sigungu) return true;
      var alias = BP.resolveIncheon(state.sigungu);
      if (alias && (!state.metro || state.metro === "인천광역시")) {
        state.aliasNote = alias.label;
        return alias.targets.indexOf(center.keyword) !== -1;
      }
      return center.keyword === state.sigungu;
    }
    if (state.tab === "search") {
      var q = state.q.trim();
      if (!q) return true;
      var aliasQ = BP.resolveIncheon(q);
      if (aliasQ) {
        state.aliasNote = aliasQ.label;
        return aliasQ.targets.indexOf(center.keyword) !== -1;
      }
      var hay = [center.name, center.keyword, center.address, center.roadAddress, center.metro, center.station, center.slug].join(" ");
      return hay.indexOf(q) !== -1;
    }
    if (state.station) return center.station.indexOf(state.station) !== -1;
    if (state.line) return center.station.indexOf(state.line) === 0;
    return true;
  }

  function currentList() {
    var list = BP.CENTERS.filter(matches);
    var from = origin();
    if (from) {
      list.sort(function (a, b) { return distanceKm(from, a) - distanceKm(from, b); });
    }
    return list;
  }

  function pinHtml(n, active) {
    return '<span class="num-pin' + (active ? " is-active" : "") + '"><span>' + n + "</span></span>";
  }

  function renderList(list) {
    document.getElementById("result-count").textContent = list.length + "건";
    var note = document.getElementById("alias-note");
    note.hidden = !state.aliasNote;
    note.textContent = state.aliasNote;
    document.getElementById("center-list").innerHTML = list.map(function (c, i) {
      var n = i + 1;
      var from = origin();
      var dist = from ? '<span class="center-distance">' + (window.BPGeo ? BPGeo.formatKm(distanceKm(from, c)) : distanceKm(from, c).toFixed(1) + "km") + "</span>" : "";
      return (
        '<article class="center-row' + (String(c.id) === String(activeId) ? " is-active" : "") + '" data-id="' + c.id + '">' +
          pinHtml(n, String(c.id) === String(activeId)) +
          "<div>" +
            '<div class="center-row-top"><strong>' + c.name + "</strong>" + dist + "</div>" +
            '<p class="center-addr">' + (c.roadAddress ? "<span>도로명 " + c.roadAddress + "</span>" : "") + "<span>지번 " + c.address + "</span></p>" +
            '<div class="center-row-hours"><span class="center-status">' + c.status + " · " + c.hours + '</span>' +
              '<a class="detail-link" href="/support/center/' + c.slug + '/" data-detail="' + c.id + '">상세보기 &gt;</a></div>' +
            SVC_ROW +
          "</div>" +
        "</article>"
      );
    }).join("") || "<p class='find-count'>해당 조건의 센터가 없습니다.</p>";
  }

  var CAPITAL_BOUNDS = [[36.90, 126.20], [38.08, 127.90]];
  var SEOUL_VIEW = { center: [37.517, 127.027], zoom: 12 };

  function pinIcon(n, active) {
    return L.divIcon({
      className: "",
      html: '<div class="map-pin' + (active ? " is-active" : "") + '"><span>' + n + "</span></div>",
      iconSize: [24, 24],
      iconAnchor: [12, 24]
    });
  }

  var METRO_VIEW = {
    "서울특별시": { center: [37.545, 126.992], zoom: 12 },
    "경기도": { center: [37.395, 127.055], zoom: 10 },
    "인천광역시": { center: [37.468, 126.632], zoom: 11 }
  };

  function moveMap(list) {
    if (!mapVisible() || !list.length) return;
    if (origin() && list[0]) {
      focusNear(origin(), list[0]);
      return;
    }
    if (state.metro && !state.sigungu && !state.q && !state.station && !state.near && METRO_VIEW[state.metro]) {
      var view = METRO_VIEW[state.metro];
      map.flyTo(view.center, view.zoom, { duration: 0.6 });
      return;
    }
    if (list.length === 1) {
      map.flyTo([list[0].lat, list[0].lng], 13, { duration: 0.6 });
      return;
    }
    var bounds = list.map(function (c) { return [c.lat, c.lng]; });
    map.flyToBounds(bounds, { padding: [36, 36], maxZoom: 12, duration: 0.6 });
  }

  function renderMarkers(list, move) {
    Object.keys(markers).forEach(function (id) { map.removeLayer(markers[id]); });
    markers = {};
    list.forEach(function (c, i) {
      var marker = L.marker([c.lat, c.lng], { icon: pinIcon(i + 1, String(c.id) === String(activeId)), title: c.name }).addTo(map);
      marker.on("click", function () { selectCenter(c.id, false); });
      markers[c.id] = marker;
    });
    syncUserMarker();
    if (move) moveMap(list);
  }

  function syncUserMarker() {
    if (!map || !origin() || !window.BPGeo) return;
    if (userMarker) map.removeLayer(userMarker);
    userMarker = L.marker([origin().lat, origin().lng], {
      icon: BPGeo.userIcon(),
      title: "현재 위치",
      zIndexOffset: 600
    }).addTo(map);
  }

  function focusNear(user, nearest) {
    if (!mapVisible() || !user || !nearest) return;
    try {
      map.invalidateSize();
      var bounds = L.latLngBounds([[user.lat, user.lng], [nearest.lat, nearest.lng]]);
      map.setMaxBounds(L.latLngBounds(CAPITAL_BOUNDS).extend(bounds).pad(0.2));
      map.fitBounds(bounds.pad(0.4), { maxZoom: 13 });
    } catch (err) {}
  }

  function refresh(move) {
    var list = currentList();
    renderList(list);
    if (map) renderMarkers(list, !!move);
  }

  function mapVisible() {
    if (!map) return false;
    var el = map.getContainer();
    return !!(el && el.clientWidth > 0 && el.clientHeight > 0);
  }

  function focusCenter(center) {
    if (!center || !mapVisible()) return;
    if (!isFinite(center.lat) || !isFinite(center.lng)) return;
    try {
      map.invalidateSize();
      map.flyTo([center.lat, center.lng], 13, { duration: 0.55 });
    } catch (err) {}
  }

  function mapPane() {
    return document.querySelector(".map-pane");
  }

  function ensureSummary() {
    var pane = mapPane();
    if (!pane) return null;
    var card = pane.querySelector(".map-summary");
    if (card) return card;
    card = document.createElement("div");
    card.className = "map-summary";
    card.hidden = true;
    pane.appendChild(card);
    return card;
  }

  function showSummary(center) {
    var card = ensureSummary();
    if (!card) return;
    if (!center) {
      card.hidden = true;
      card.innerHTML = "";
      return;
    }
    card.hidden = false;
    card.innerHTML =
      "<strong>" + center.name + "</strong>" +
      "<p>지번 " + center.address + "</p>" +
      '<a class="detail-link" href="/support/center/' + center.slug + '/" data-detail="' + center.id + '">상세보기 &gt;</a>';
  }

  function keepAboveCallBar(el) {
    if (!el || window.innerWidth > 900) return;
    var call = document.querySelector(".mobile-call-dock");
    var header = document.getElementById("chrome-top");
    var headerH = header ? header.getBoundingClientRect().height : 56;
    var rect = el.getBoundingClientRect();
    if (rect.top < headerH + 4) window.scrollBy(0, rect.top - headerH - 8);
    rect = el.getBoundingClientRect();
    var callTop = call ? call.getBoundingClientRect().top : window.innerHeight;
    if (rect.bottom > callTop - 8) window.scrollBy(0, rect.bottom - callTop + 8);
  }

  function revealFindMap() {
    if (!map) return;
    var pane = mapPane();
    if (pane && window.innerWidth <= 1024) {
      pane.scrollIntoView({ block: "start" });
      keepAboveCallBar(pane);
    }
    map.invalidateSize(true);
    var list = currentList();
    if (origin() && list[0]) focusNear(origin(), list[0]);
    else moveMap(list);
    map.invalidateSize(true);
  }

  function selectCenter(id, open) {
    activeId = id;
    refresh(false);
    var center = BP.getCenter(id);
    focusCenter(center);
    showSummary(center);
    var card = document.querySelector(".map-pane .map-summary");
    var call = document.querySelector(".mobile-call-dock");
    if (card && !card.hidden && call && window.innerWidth <= 900) {
      var cardRect = card.getBoundingClientRect();
      var callTop = call.getBoundingClientRect().top;
      if (cardRect.bottom > callTop - 8) window.scrollBy(0, cardRect.bottom - callTop + 12);
    }
    var row = document.querySelector('.center-row[data-id="' + id + '"]');
    if (row && !document.getElementById("find-app").classList.contains("show-map")) {
      row.scrollIntoView({ block: "nearest" });
    }
    if (open && window.BPCenterDetail) BPCenterDetail.open("/support/center/" + (center ? center.slug : id) + "/");
  }

  function closeModal() {
    var modal = document.getElementById("center-modal");
    modal.classList.remove("is-open");
    modal.innerHTML = "";
    document.body.style.overflow = "";
  }

  function openCenter(id) {
    if (window.matchMedia("(max-width: 1024px)").matches) {
      var mobileCenter = BP.getCenter(id);
      location.href = "/support/center/" + (mobileCenter ? mobileCenter.slug : id) + "/";
      return;
    }
    var modal = document.getElementById("center-modal");
    modal.innerHTML = "<p class='find-count'>센터 정보를 불러오는 중입니다.</p>";
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var sheetCenter = BP.getCenter(id);
    fetch("/support/center/" + (sheetCenter ? sheetCenter.slug : id) + "/")
      .then(function (res) { return res.text(); })
      .then(function (html) {
        var parsed = new DOMParser().parseFromString(html, "text/html");
        var sheet = parsed.querySelector(".center-doc");
        modal.innerHTML = "";
        modal.appendChild(document.importNode(sheet, true));
        BPCenter.bind(modal, { modal: { close: closeModal } });
      })
      .catch(function () {
        modal.innerHTML = "<p class='find-count'>센터 정보를 불러오지 못했습니다.</p>";
      });
  }

  function setTab(tab) {
    state.tab = tab;
    state.near = null;
    document.getElementById("near-note").hidden = true;
    document.querySelectorAll(".find-tabs button").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.tab === tab);
    });
    document.getElementById("panel-region").hidden = tab !== "region";
    document.getElementById("panel-search").hidden = tab !== "search";
    document.getElementById("panel-station").hidden = tab !== "station";
    refresh(false);
  }

  function readFilters() {
    state.metro = document.getElementById("f-metro").value;
    state.sigungu = document.getElementById("f-sigungu").value;
    state.q = document.getElementById("f-q").value;
    state.line = document.getElementById("f-line").value;
    state.station = document.getElementById("f-station").value;
    state.near = null;
    document.getElementById("near-note").hidden = true;
  }

  function initMap() {
    map = L.map("map", {
      scrollWheelZoom: true,
      zoomControl: false,
      minZoom: 9,
      maxBounds: CAPITAL_BOUNDS,
      maxBoundsViscosity: 1
    }).setView(SEOUL_VIEW.center, SEOUL_VIEW.zoom);
    L.control.zoom({ position: "topright" }).addTo(map);
    L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }).addTo(map);
  }

  document.addEventListener("DOMContentLoaded", function () {
    BPChrome.mount();
    var q = params();
    state.metro = q.get("metro") || "";
    state.sigungu = q.get("sigungu") || "";
    if (q.get("tab")) state.tab = q.get("tab");
    fillMetro();
    document.getElementById("f-metro").value = state.metro;
    fillSigungu();
    fillStations();
    initMap();
    setTab(state.tab);

    document.querySelectorAll(".find-tabs button").forEach(function (btn) {
      btn.addEventListener("click", function () { setTab(btn.dataset.tab); });
    });
    document.getElementById("f-metro").addEventListener("change", function () {
      state.metro = this.value;
      state.sigungu = "";
      fillSigungu();
      refresh(!!state.metro);
      if (!state.metro && map) map.flyTo(SEOUL_VIEW.center, SEOUL_VIEW.zoom, { duration: 0.55 });
    });
    document.getElementById("f-sigungu").addEventListener("change", function () {
      state.sigungu = this.value;
      refresh(!!(state.metro || state.sigungu));
    });
    document.getElementById("btn-region-search").addEventListener("click", function () {
      readFilters();
      refresh(!!(state.metro || state.sigungu));
    });
    document.getElementById("btn-text-search").addEventListener("click", function () {
      readFilters();
      refresh(!!state.q.trim());
    });
    document.getElementById("btn-station-search").addEventListener("click", function () {
      readFilters();
      refresh(!!(state.line || state.station));
    });
    document.getElementById("f-line").addEventListener("change", function () {
      state.line = this.value;
      state.station = "";
      fillStationNames();
    });
    function applyUserLoc(loc, asNear) {
      state.userLoc = loc;
      if (asNear) state.near = loc;
      refresh(true);
    }
    function requestLocation(asNear) {
      var ask = window.BPGeo ? BPGeo.request : null;
      if (!ask) return;
      ask(function (loc) { applyUserLoc(loc, asNear); }, function () {});
    }
    requestLocation(false);
    document.getElementById("btn-near-sort").addEventListener("click", function () {
      requestLocation(false);
    });
    document.getElementById("btn-near").addEventListener("click", function () {
      var note = document.getElementById("near-note");
      if (!navigator.geolocation) {
        note.hidden = false;
        note.textContent = "이 브라우저에서는 위치 검색을 사용할 수 없습니다.";
        return;
      }
      note.hidden = false;
      note.textContent = "현재 위치를 확인하는 중입니다.";
      navigator.geolocation.getCurrentPosition(function (pos) {
        state.near = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        state.userLoc = state.near;
        note.textContent = "현재 위치에서 25km 이내 센터를 가까운 순으로 표시합니다.";
        refresh(true);
      }, function () {
        note.textContent = "위치 권한을 허용하면 주변 센터를 조회할 수 있습니다.";
      });
    });
    document.getElementById("btn-addr").addEventListener("click", function () {
      setTab("search");
      document.getElementById("f-q").focus();
    });
    document.getElementById("center-list").addEventListener("click", function (e) {
      if (e.target.closest("a.detail-link")) return;
      var row = e.target.closest("[data-id]");
      if (row) selectCenter(row.dataset.id, false);
    });
    document.getElementById("btn-collapse").addEventListener("click", function () {
      var app = document.getElementById("find-app");
      var collapsed = app.classList.toggle("is-collapsed");
      this.textContent = collapsed ? ">" : "<";
      this.setAttribute("aria-label", collapsed ? "목록 펼치기" : "목록 접기");
      setTimeout(function () { if (mapVisible()) map.invalidateSize(); }, 80);
    });
    document.getElementById("btn-map-toggle").addEventListener("click", function () {
      var app = document.getElementById("find-app");
      var open = app.classList.toggle("show-map");
      this.setAttribute("aria-expanded", open ? "true" : "false");
      this.querySelector("span").textContent = open ? "목록보기" : "지도보기";
      if (open) {
        requestAnimationFrame(function () {
          revealFindMap();
          setTimeout(revealFindMap, 120);
          setTimeout(revealFindMap, 360);
        });
      } else {
        showSummary(null);
      }
    });
    window.addEventListener("resize", function () {
      if (map && mapVisible()) map.invalidateSize();
    });
    document.getElementById("center-modal").addEventListener("click", function (e) {
      if (e.target.id === "center-modal") closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  });
})();
