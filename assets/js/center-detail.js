(function () {
  function isMobile() {
    return window.innerWidth <= 1024;
  }

  function closeModal() {
    var modal = document.getElementById("center-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.innerHTML = "";
    document.body.style.overflow = "";
  }

  function ensureModal() {
    var modal = document.getElementById("center-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "center-modal";
    modal.className = "center-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "센터 정보");
    document.body.appendChild(modal);
    return modal;
  }

  function openSheet(url) {
    var modal = ensureModal();
    modal.innerHTML = "<p class='find-count'>센터 정보를 불러오는 중입니다.</p>";
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    fetch(url)
      .then(function (res) { return res.text(); })
      .then(function (html) {
        var parsed = new DOMParser().parseFromString(html, "text/html");
        var sheet = parsed.querySelector(".center-doc");
        modal.innerHTML = "";
        if (!sheet) {
          modal.innerHTML = "<p class='find-count'>센터 정보를 불러오지 못했습니다.</p>";
          return;
        }
        modal.appendChild(document.importNode(sheet, true));
        if (window.BPCenter) BPCenter.bind(modal, { modal: { close: closeModal } });
      })
      .catch(function () {
        modal.innerHTML = "<p class='find-count'>센터 정보를 불러오지 못했습니다.</p>";
      });
  }

  function popupUrl(url) {
    var next = new URL(url, location.origin);
    next.searchParams.set("popup", "1");
    return next.pathname + next.search;
  }

  function openDetail(url) {
    if (isMobile()) {
      location.href = url;
      return;
    }
    var target = popupUrl(url);
    var popup = null;
    try {
      popup = window.open(target, "beautiplexCenterDetail", "width=960,height=900,scrollbars=yes,resizable=yes");
    } catch (err) {
      popup = null;
    }
    if (!popup || popup.closed) {
      openSheet(target);
      return;
    }
    try { popup.focus(); } catch (err) {}
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest("a.detail-link");
    if (!link || !link.getAttribute("href")) return;
    if (isMobile()) return;
    e.preventDefault();
    openDetail(link.href);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  var modal = document.getElementById("center-modal");
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target.id === "center-modal") closeModal();
    });
  }

  window.BPCenterDetail = { open: openDetail, close: closeModal, isMobile: isMobile };
})();
