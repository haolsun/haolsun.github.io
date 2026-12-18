// Keep the MP4 links usable without JavaScript. Load the player only on request.
(function () {
  var dialog = document.getElementById("paper-video");
  if (!dialog || !dialog.showModal) return;

  var player = dialog.querySelector("video");
  var error = dialog.querySelector("p");
  document.querySelectorAll('a[aria-controls="paper-video"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      error.hidden = true;
      error.querySelector("a").href = link.href;
      dialog.showModal();
      player.src = link.href;
      // Browser playback policies may require another click on the native controls.
      player.play().catch(function () {});
    });
  });

  player.addEventListener("error", function () {
    if (dialog.open) error.hidden = false;
  });
  dialog.querySelector(".paper-video-close").addEventListener("click", function () {
    dialog.close();
  });
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", function () {
    player.pause();
    player.removeAttribute("src");
    player.load();
  });
})();

// Theme toggle with persistence + system preference
(function () {
  var root = document.documentElement;
  var stored = localStorage.getItem("theme");
  var prefersDark = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = stored || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", theme);

  function setIcon(btn) {
    btn.innerHTML = theme === "dark"
      ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5v3m0 14v3M2 12h3m14 0h3M4.2 4.2l2.1 2.1m11.4 11.4l2.1 2.1M19.8 4.2l-2.1 2.1M6.3 17.7l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    setIcon(btn);
    btn.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", theme);
      localStorage.setItem("theme", theme);
      setIcon(btn);
    });
  });
})();
