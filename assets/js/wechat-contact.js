(function () {
  "use strict";

  var status = document.getElementById("wechat-copy-status");
  if (!status) return;

  var dismissTimer;

  function showStatus(message, copied) {
    clearTimeout(dismissTimer);
    status.textContent = message;
    status.classList.add("is-visible");

    if (copied) {
      dismissTimer = setTimeout(function () {
        status.classList.remove("is-visible");
        status.textContent = "";
      }, 5000);
    }
  }

  document.querySelectorAll("[data-wechat-id]").forEach(function (button) {
    button.addEventListener("click", async function () {
      var id = button.dataset.wechatId;
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
          throw new Error("Clipboard unavailable");
        }
        await navigator.clipboard.writeText(id);
        showStatus("WeChat ID copied: " + id, true);
      } catch (error) {
        showStatus("Please copy this WeChat ID manually: " + id, false);
      }
    });
  });
})();
