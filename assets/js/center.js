(function () {
  function copyText(text, statusEl) {
    function done() {
      if (statusEl) statusEl.textContent = "주소를 복사했습니다.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        window.prompt("아래 주소를 복사합니다.", text);
      });
    } else {
      window.prompt("아래 주소를 복사합니다.", text);
    }
  }

  function bindGallery(root) {
    var gallery = root.querySelector("[data-gallery]");
    if (!gallery) return;
    var figures = Array.prototype.slice.call(gallery.querySelectorAll(".gallery-track figure"));
    var items = figures.length ? figures : Array.prototype.slice.call(gallery.querySelectorAll(".gallery-track img"));
    var dots = gallery.querySelector("[data-gallery-dots]");
    var page = 0;
    function pageSize() {
      return window.innerWidth <= 900 ? 1 : 2;
    }
    var pages = Math.ceil(items.length / pageSize());
    function draw() {
      var size = pageSize();
      pages = Math.ceil(items.length / size) || 1;
      if (page >= pages) page = pages - 1;
      items.forEach(function (item, i) {
        item.classList.toggle("is-off", Math.floor(i / size) !== page);
      });
      dots.innerHTML = "";
      for (var i = 0; i < pages; i++) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("aria-label", (i + 1) + "번째 전경");
        if (i === page) btn.className = "is-active";
        btn.addEventListener("click", function (n) {
          return function () { page = n; draw(); };
        }(i));
        dots.appendChild(btn);
      }
    }
    draw();
  }

  function bindDirs(root) {
    root.querySelectorAll("[data-dir]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        root.querySelectorAll("[data-dir]").forEach(function (b) { b.classList.remove("is-active"); });
        root.querySelectorAll("[data-dir-panel]").forEach(function (p) { p.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var panel = root.querySelector('[data-dir-panel="' + btn.dataset.dir + '"]');
        if (panel) panel.classList.add("is-active");
      });
    });
  }

  function bindMap(root) {
    var el = root.querySelector("[data-center-map]");
    if (!el || !window.L) return null;
    var doc = root.classList.contains("center-doc") ? root : root.querySelector(".center-doc");
    var lat = Number(doc.dataset.lat);
    var lng = Number(doc.dataset.lng);
    el.innerHTML = "";
    var map = L.map(el, { scrollWheelZoom: false }).setView([lat, lng], 15);
    L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }).addTo(map);
    L.circleMarker([lat, lng], {
      radius: 8,
      color: "#145c46",
      fillColor: "#145c46",
      fillOpacity: 1
    }).addTo(map);
    setTimeout(function () { map.invalidateSize(); }, 80);
    return map;
  }

  function bindDoc(root, options) {
    var doc = root.classList && root.classList.contains("center-doc") ? root : root.querySelector(".center-doc");
    if (!doc) return;
    var status = doc.querySelector("[data-copy-status]");
    var centerRecord = window.BP && BP.getCenter ? BP.getCenter(doc.dataset.centerId) : null;
    var pageUrl = location.origin + "/support/center/" + (centerRecord ? centerRecord.slug : doc.dataset.centerId) + "/";
    var copyBtn = doc.querySelector("[data-copy-url]");
    var shareBtn = doc.querySelector("[data-share-place]");
    if (copyBtn) copyBtn.addEventListener("click", function () { copyText(pageUrl, status); });
    if (shareBtn) shareBtn.addEventListener("click", function () { copyText(pageUrl, status); });
    if (options && options.modal) {
      doc.querySelectorAll(".center-close, .close-wide").forEach(function (el) {
        el.addEventListener("click", function (e) {
          e.preventDefault();
          options.modal.close();
        });
      });
    } else if (document.documentElement.classList.contains("is-popup")) {
      doc.querySelectorAll(".center-close, .close-wide").forEach(function (el) {
        el.addEventListener("click", function (e) {
          e.preventDefault();
          window.close();
          if (!window.closed) location.href = "/support/find-center/";
        });
      });
    }
    bindDirs(doc);
    bindGallery(doc);
    bindMap(doc);
    if (window.BPNoticeBoard) BPNoticeBoard.bind(doc);
  }

  window.BPCenter = { bind: bindDoc };

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.body.classList.contains("center-page")) return;
    if (window.BPChrome) BPChrome.mount();
    bindDoc(document);
  });
})();
