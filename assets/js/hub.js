(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (window.BPChrome) BPChrome.mount();

    document.querySelectorAll("[data-filter-group]").forEach(function (group) {
      var name = group.getAttribute("data-filter-group");
      var target = document.querySelector('[data-filter-target="' + name + '"]');
      if (!target) return;
      var cards = target.querySelectorAll("[data-cat]");
      group.querySelectorAll("button[data-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          group.querySelectorAll("button[data-filter]").forEach(function (other) {
            other.classList.remove("is-active");
          });
          btn.classList.add("is-active");
          var filter = btn.getAttribute("data-filter");
          var shown = 0;
          cards.forEach(function (card) {
            var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
            var ok = filter === "all" || cats.indexOf(filter) !== -1 || card.getAttribute("data-cat") === filter;
            card.hidden = !ok;
            if (ok) shown += 1;
          });
          var empty = target.querySelector(".filter-empty");
          if (!shown) {
            if (!empty) {
              empty = document.createElement("p");
              empty.className = "filter-empty";
              empty.textContent = "해당 조건의 안내가 없습니다.";
              target.appendChild(empty);
            }
          } else if (empty) {
            empty.remove();
          }
        });
      });
    });

    document.querySelectorAll(".faq-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-item");
        var panel = item.querySelector(".faq-panel");
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
        panel.hidden = open;
        item.classList.toggle("is-open", !open);
      });
    });

    var search = document.getElementById("faq-search");
    if (search) {
      search.addEventListener("input", function () {
        var q = search.value.trim().toLowerCase();
        document.querySelectorAll(".faq-item").forEach(function (item) {
          var text = (item.getAttribute("data-faq-text") || "").toLowerCase();
          item.hidden = q && text.indexOf(q) === -1;
        });
      });
    }
  });
})();
