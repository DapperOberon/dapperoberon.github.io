// Checkpoint moved to its own site. Visitors without a saved library are sent straight there;
// anyone with a library saved in this browser gets a backup to import on the new site first,
// because browser storage can't follow the app to a new address.
(function () {
  var NEW_ORIGIN = "https://checkpoint.camerosmit.workers.dev";
  var SAMPLE_UPDATED_AT = {"entry-hades":"2026-03-25T18:00:00.000Z","entry-rebirth":"2026-03-24T20:30:00.000Z","entry-balatro":"2026-03-18T08:10:00.000Z","entry-disco":"2026-02-03T17:00:00.000Z","entry-dead-space":"2026-01-20T11:00:00.000Z","entry-cocoon":"2025-10-10T19:00:00.000Z","entry-outer-wilds-main":"2026-03-27T23:45:00.000Z","entry-balatro-replay":"2026-03-27T08:30:00.000Z","entry-hades-replay":"2026-03-26T19:10:00.000Z","entry-alan-wake-main":"2026-03-23T22:15:00.000Z","entry-dead-space-main":"2026-03-14T09:05:00.000Z","entry-cocoon-revisit":"2026-02-12T13:40:00.000Z","entry-rebirth-hard":"2026-03-09T20:45:00.000Z","entry-disco-replay":"2026-01-04T18:10:00.000Z","entry-outer-wilds-archive":"2025-08-16T17:20:00.000Z"};
  var path = location.pathname.replace(/^\/checkpoint(?=\/|$)/, "") || "/";
  var target = NEW_ORIGIN + path + location.search + location.hash;
  var raw = null;
  var count = 0;
  try {
    raw = localStorage.getItem("checkpoint-state");
    var parsed = raw ? JSON.parse(raw) : null;
    var library = parsed && Array.isArray(parsed.library) ? parsed.library : [];
    // Old versions saved the sample games as everyone's library. Untouched, they aren't worth a backup.
    var untouchedSample = library.every(function (entry) {
      return entry && SAMPLE_UPDATED_AT[entry.entryId] === entry.updatedAt;
    });
    count = untouchedSample ? 0 : library.length;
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
