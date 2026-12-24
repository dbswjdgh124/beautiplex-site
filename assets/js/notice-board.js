(function () {
  function bindNoticeBoard(root) {
    var scope = root && root.querySelector ? root : document;
    var board = scope.matches && scope.matches("[data-notice-board]") ? scope : scope.querySelector("[data-notice-board]");
    if (!board && scope.getElementById) board = scope.getElementById("notice-board") || scope.getElementById("region-notice");
    if (!board && document.getElementById) board = document.getElementById("notice-board") || document.getElementById("region-notice");
    if (!board) return;
    if (board.getAttribute("data-notice-bound") === "true") return;
    var body = board.querySelector("[data-notice-body]") || board.querySelector("#notice-body");
    var pager = board.querySelector("[data-notice-pager]") || board.querySelector("#notice-pager");
    var empty = board.querySelector("[data-notice-empty]") || board.querySelector("#notice-empty");
    var count = board.querySelector("[data-notice-count]") || board.querySelector("#notice-count");
    var form = board.querySelector("[data-notice-search]") || board.querySelector("#notice-search");
    var input = board.querySelector("[data-notice-q]") || board.querySelector("#notice-q");
    if (!body || !pager || !input) return;
    board.setAttribute("data-notice-bound", "true");
    var pageSize = 10;
    var page = 1;
    var query = "";

    function rows() {
      return Array.prototype.slice.call(body.querySelectorAll("[data-notice-row]"));
    }

    function panelOf(row) {
      var btn = row.querySelector(".board-toggle");
      var id = btn && btn.getAttribute("aria-controls");
      if (!id) return null;
      return board.querySelector("#" + id) || document.getElementById(id);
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
            board.scrollIntoView({ block: "start" });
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
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        query = input.value;
        page = 1;
        render();
      });
    }
    input.addEventListener("input", function () {
      query = input.value;
      page = 1;
      render();
    });
    render();
  }

  window.BPNoticeBoard = { bind: bindNoticeBoard };

  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.classList.contains("notice-page") || document.body.classList.contains("region-page")) {
      if (document.body.classList.contains("notice-page") && window.BPChrome) BPChrome.mount();
      bindNoticeBoard(document);
    }
  });
})();
