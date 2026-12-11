// Checkpoint moved to its own site. Visitors without a saved library are sent straight there;
// anyone with a library saved in this browser gets a backup to import on the new site first,
// because browser storage can't follow the app to a new address.
(function () {
  var NEW_ORIGIN = "https://checkpoint.camerosmit.workers.dev";
  var path = location.pathname.replace(/^\/checkpoint(?=\/|$)/, "") || "/";
  var target = NEW_ORIGIN + path + location.search + location.hash;
  var raw = null;
  var count = 0;
  try {
    raw = localStorage.getItem("checkpoint-state");
    var parsed = raw ? JSON.parse(raw) : null;
    count = parsed && Array.isArray(parsed.library) ? parsed.library.length : 0;
  } catch (error) {
    raw = null;
  }
  if (!count) {
    location.replace(target);
    return;
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("count").textContent = count + (count === 1 ? " game" : " games");
    document.querySelectorAll("[data-target]").forEach(function (link) { link.href = target; });
    document.getElementById("download").addEventListener("click", function () {
      var stamp = new Date().toISOString().slice(0, 10);
      var url = URL.createObjectURL(new Blob([raw], { type: "application/json" }));
      var a = document.createElement("a");
      a.href = url;
      a.download = "checkpoint-backup-" + stamp + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      document.getElementById("next").hidden = false;
    });
    document.getElementById("library").hidden = false;
  });
})();
