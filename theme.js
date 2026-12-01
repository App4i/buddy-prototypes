(function () {
  var params = new URLSearchParams(location.search);
  var saved = localStorage.getItem("buddy-proto-theme");
  var theme = params.get("theme") || saved || "light";
  if (theme !== "dark" && theme !== "light") theme = "light";
  document.documentElement.setAttribute("data-theme", theme);

  window.buddyToggleTheme = function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("buddy-proto-theme", next);
    var label = document.querySelector("[data-theme-label]");
    if (label) label.textContent = next === "dark" ? "Тёмная" : "Светлая";
  };

  document.addEventListener("DOMContentLoaded", function () {
    var label = document.querySelector("[data-theme-label]");
    if (label) label.textContent = theme === "dark" ? "Тёмная" : "Светлая";
  });
})();
