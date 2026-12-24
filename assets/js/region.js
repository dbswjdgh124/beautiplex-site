(function () {
  var map;
  var markers = {};
  var zone = "all";
  var activeId = null;
  var userLoc = null;
  var userMarker = null;

  var VIEWS = {
    "서울": {
      center: [37.545, 126.992],
      zoom: 12,
      minZoom: 11,
      bounds: [[37.425, 126.76], [37.705, 127.185]]
    },
    "경기도": {
      center: [37.395, 127.055],
      zoom: 10,
      minZoom: 9,
      bounds: [[36.95, 126.45], [38.08, 127.80]]
    },
    "인천": {
      center: [37.468, 126.632],
      zoom: 11,
      minZoom: 10,
      bounds: [[37.15, 126.20], [37.84, 126.82]]
    }
  };

  function view() {
    return VIEWS[document.body.getAttribute("data-sido")] || VIEWS["서울"];
  }

  function regionCenters() {
    var sido = document.body.getAttribute("data-sido");
    return (BP.CENTERS || []).filter(function (c) { return c.sido === sido; });
  }

  function visibleCenters() {
    var list = regionCenters().filter(function (c) {
      return zone === "all" || c.zone === zone;
    });
    if (userLoc && window.BPGeo) {
      list.sort(function (a, b) { return BPGeo.distanceKm(userLoc, a) - BPGeo.distanceKm(userLoc, b); });
    }
    return list;
  }

  function syncDistances() {
    document.querySelectorAll("[data-region-row]").forEach(function (row) {
      var id = row.getAttribute("data-region-row");
      var center = BP.getCenter(id);
      var top = row.querySelector(".center-row-top");
      if (!top || !center) return;
      var dist = top.querySelector(".center-distance");
      if (!userLoc || !window.BPGeo) {
        if (dist) dist.remove();
        return;
      }
      if (!dist) {
        dist = document.createElement("span");
        dist.className = "center-distance";
        top.appendChild(dist);
      }
      dist.textContent = BPGeo.formatKm(BPGeo.distanceKm(userLoc, center));
    });
  }

  function reorderRows(list) {
    var box = document.getElementById("region-center-list");
    if (!box) return;
    list.forEach(function (center) {
      var row = box.querySelector('[data-region-row="' + center.id + '"]');
      if (row) box.appendChild(row);
    });
    regionCenters().forEach(function (center) {
      if (list.indexOf(center) !== -1) return;
      var row = box.querySelector('[data-region-row="' + center.id + '"]');
      if (row) box.appendChild(row);
    });
  }

  function syncUserMarker() {
    if (!map || !userLoc || !window.BPGeo) return;
    if (userMarker) map.removeLayer(userMarker);
    userMarker = L.marker([userLoc.lat, userLoc.lng], {
      icon: BPGeo.userIcon(),
      title: "현재 위치",
      zIndexOffset: 600
    }).addTo(map);
  }

  function focusNear(nearest) {
    if (!mapVisible() || !userLoc || !nearest) return;
    try {
      map.invalidateSize();
      var bounds = L.latLngBounds([[userLoc.lat, userLoc.lng], [nearest.lat, nearest.lng]]);
      var conf = view();
      map.setMaxBounds(L.latLngBounds(conf.bounds).extend(bounds).pad(0.25));
      map.fitBounds(bounds.pad(0.4), { maxZoom: 13 });
    } catch (err) {}
  }

  function pinIcon(n, active) {
    return L.divIcon({
      className: "",
      html: '<div class="map-pin' + (active ? " is-active" : "") + '"><span>' + n + "</span></div>",
      iconSize: [24, 24],
      iconAnchor: [12, 24]
    });
  }

  function mapVisible() {
    if (!map) return false;
    var el = map.getContainer();
    return !!(el && el.clientWidth > 0 && el.clientHeight > 0);
  }

  function ensureSummary() {
    var pane = document.querySelector(".region-map-pane");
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

  function resetView() {
    if (!mapVisible()) return;
    var conf = view();
    try {
      map.invalidateSize();
      map.setView(conf.center, conf.zoom);
    } catch (err) {}
  }

  function focusCenter(center) {
    if (!center || !mapVisible()) return;
    if (!isFinite(center.lat) || !isFinite(center.lng)) return;
    try {
      map.invalidateSize();
      map.flyTo([center.lat, center.lng], 13, { duration: 0.5 });
    } catch (err) {}
  }

  function renderMap(list, move) {
    if (!map) return;
    Object.keys(markers).forEach(function (id) { map.removeLayer(markers[id]); });
    markers = {};
    list.forEach(function (c, i) {
      if (!isFinite(c.lat) || !isFinite(c.lng)) return;
      var marker = L.marker([c.lat, c.lng], {
        icon: pinIcon(i + 1, String(c.id) === String(activeId)),
        title: c.name
      }).addTo(map);
      marker.on("click", function () {
        activeId = c.id;
        highlightRow(c.id);
        highlightMarker(c.id);
        focusCenter(c);
        showSummary(c);
        var card = document.querySelector(".region-map-pane .map-summary");
        var call = document.querySelector(".mobile-call-dock");
        if (card && call && window.innerWidth <= 900) {
          var cardRect = card.getBoundingClientRect();
          var callTop = call.getBoundingClientRect().top;
          if (cardRect.bottom > callTop - 8) window.scrollBy(0, cardRect.bottom - callTop + 12);
        }
      });
      markers[c.id] = marker;
    });
    syncUserMarker();
    if (!mapVisible()) return;
    if (userLoc && list[0] && move) {
      focusNear(list[0]);
      return;
    }
    if (!move) {
      resetView();
      return;
    }
    try {
      if (list.length === 1) map.flyTo([list[0].lat, list[0].lng], 13, { duration: 0.55 });
      else if (list.length) {
        map.flyToBounds(list.map(function (c) { return [c.lat, c.lng]; }), {
          padding: [28, 28],
          maxZoom: 13,
          duration: 0.55
        });
      }
    } catch (err) {}
  }

  function highlightRow(id) {
    document.querySelectorAll("[data-region-row]").forEach(function (row) {
      var on = String(row.getAttribute("data-region-row")) === String(id);
      row.classList.toggle("is-active", on);
      var pin = row.querySelector(".num-pin");
      if (pin) pin.classList.toggle("is-active", on);
    });
  }

  function highlightMarker(id) {
    var list = visibleCenters();
    list.forEach(function (c, i) {
      var marker = markers[c.id];
      if (marker) marker.setIcon(pinIcon(i + 1, String(c.id) === String(id)));
    });
  }

  function renumberVisible() {
    var n = 0;
    document.querySelectorAll("[data-region-row]").forEach(function (row) {
      if (row.hidden) return;
      n += 1;
      var pin = row.querySelector(".num-pin span");
      if (pin) pin.textContent = String(n);
    });
  }

  function applyFilter(move) {
    var list = visibleCenters();
    reorderRows(list);
    document.querySelectorAll("[data-zone-card]").forEach(function (card) {
      card.hidden = zone !== "all" && card.getAttribute("data-zone-card") !== zone;
    });
    renumberVisible();
    syncDistances();
    var count = document.getElementById("region-count");
    if (count) count.textContent = list.length + "곳";
    renderMap(list, move || !!userLoc);
  }

  function requestLocation() {
    if (!window.BPGeo) return;
    BPGeo.request(function (loc) {
      userLoc = loc;
      applyFilter(true);
    }, function () {});
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (window.BPChrome) BPChrome.mount();
    var conf = view();
    var mapEl = document.getElementById("region-map");
    if (mapEl && window.L) {
      map = L.map("region-map", {
        scrollWheelZoom: false,
        zoomControl: true,
        minZoom: conf.minZoom,
        maxBounds: conf.bounds,
        maxBoundsViscosity: 1
      }).setView(conf.center, conf.zoom);
      L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
      }).addTo(map);
    }
    document.querySelectorAll("[data-zone]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        zone = btn.getAttribute("data-zone");
        document.querySelectorAll("[data-zone]").forEach(function (other) {
          other.classList.toggle("is-active", other === btn);
        });
        applyFilter(zone !== "all");
      });
    });
    var toggle = document.getElementById("btn-region-map");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var app = document.getElementById("region-app");
        var open = app.classList.toggle("show-map");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.querySelector("span").textContent = open ? "목록보기" : "지도보기";
        if (open && map) {
          var reveal = function () {
            var pane = document.querySelector(".region-map-pane");
            map.invalidateSize(true);
            var list = visibleCenters();
            if (userLoc && list[0]) focusNear(list[0]);
            else resetView();
            if (pane) {
              pane.scrollIntoView({ block: "nearest" });
              var call = document.querySelector(".mobile-call-dock");
              var rect = pane.getBoundingClientRect();
              var callTop = call ? call.getBoundingClientRect().top : window.innerHeight;
              if (window.innerWidth <= 900 && rect.bottom > callTop - 8) {
                window.scrollBy(0, rect.bottom - callTop + 8);
              }
            }
            map.invalidateSize(true);
          };
          requestAnimationFrame(function () {
            reveal();
            setTimeout(reveal, 80);
            setTimeout(reveal, 280);
          });
        } else {
          showSummary(null);
        }
      });
    }
    document.querySelectorAll("[data-region-row]").forEach(function (row) {
      row.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        var id = row.getAttribute("data-region-row");
        var center = BP.getCenter(id);
        activeId = id;
        highlightRow(id);
        highlightMarker(id);
        focusCenter(center);
        showSummary(center);
        row.scrollIntoView({ block: "nearest" });
      });
    });
    var nearBtn = document.getElementById("btn-near-sort");
    if (nearBtn) nearBtn.addEventListener("click", requestLocation);
    applyFilter(false);
    requestLocation();
    if (window.BPNoticeBoard) BPNoticeBoard.bind();
    else bindNoticeBoard();
  });

  function bindNoticeBoard() {
    var body = document.getElementById("notice-body");
    var pager = document.getElementById("notice-pager");
    var empty = document.getElementById("notice-empty");
    var count = document.getElementById("notice-count");
    var form = document.getElementById("notice-search");
    var input = document.getElementById("notice-q");
    if (!body || !pager || !input) return;
    var pageSize = 10;
    var page = 1;
    var query = "";

    function rows() {
      return Array.prototype.slice.call(body.querySelectorAll("[data-notice-row]"));
    }

    function panelOf(row) {
      var btn = row.querySelector(".board-toggle");
      var id = btn && btn.getAttribute("aria-controls");
      return id ? document.getElementById(id) : null;
    }

    function matched() {
      var q = query.trim();
      return rows().filter(function (row) {
        if (!q) return true;
        return (row.getAttribute("data-search") || "").indexOf(q) !== -1;
      });
    }

    function toggleButton(row) {
      return row.querySelector(".board-toggle");
    }

    function closeAll() {
      rows().forEach(function (row) {
        var btn = toggleButton(row);
        if (btn) btn.setAttribute("aria-expanded", "false");
        row.classList.remove("is-open");
        var panel = panelOf(row);
        if (panel) panel.hidden = true;
      });
    }

    function renderPager(totalPages) {
      pager.innerHTML = "";
      if (totalPages <= 1) return;
      for (var i = 1; i <= totalPages; i++) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = String(i);
        btn.setAttribute("aria-label", String(i));
        if (i === page) {
          btn.className = "is-active";
          btn.setAttribute("aria-current", "page");
        }
        btn.addEventListener("click", function (n) {
          return function () {
            page = n;
            render();
            document.getElementById("region-notice").scrollIntoView({ block: "start" });
          };
        }(i));
        pager.appendChild(btn);
      }
    }

    function render() {
      var list = matched();
      var totalPages = Math.max(1, Math.ceil(list.length / pageSize));
      if (page > totalPages) page = totalPages;
      closeAll();
      rows().forEach(function (row) {
        row.hidden = true;
        var panel = panelOf(row);
        if (panel) panel.hidden = true;
      });
      list.forEach(function (row, index) {
        var onPage = index >= (page - 1) * pageSize && index < page * pageSize;
        row.hidden = !onPage;
      });
      if (empty) {
        empty.hidden = list.length !== 0;
        empty.textContent = rows().length ? "해당 조건의 공지사항이 없습니다." : "등록된 공지사항이 없습니다.";
      }
      if (count) count.textContent = "소식 " + list.length + "건";
      renderPager(list.length ? totalPages : 0);
    }

    function toggle(row) {
      var btn = toggleButton(row);
      var open = btn && btn.getAttribute("aria-expanded") === "true";
      closeAll();
      if (open) return;
      if (btn) btn.setAttribute("aria-expanded", "true");
      row.classList.add("is-open");
      var panel = panelOf(row);
      if (panel) panel.hidden = false;
    }

    body.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      var row = e.target.closest("[data-notice-row]");
      if (row) toggle(row);
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      query = input.value;
      page = 1;
      render();
    });
    input.addEventListener("input", function () {
      query = input.value;
      page = 1;
      render();
    });
    render();
  }
})();
