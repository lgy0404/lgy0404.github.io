(function () {
  "use strict";
  const metrics = Array.from(document.querySelectorAll("[data-profile-metric]"));
  if (!metrics.length) return;
  const number = new Intl.NumberFormat("en-US");
  const url = "https://raw.githubusercontent.com/lgy0404/lgy0404.github.io/refs/heads/google-scholar-stats/gs_data.json";

  fetch(url, { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error("Statistics unavailable");
      return response.json();
    })
    .then((data) => {
      metrics.forEach((element) => {
        const value = data[element.dataset.profileMetric];
        if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
          element.textContent = number.format(value);
          element.dataset.state = "live";
        }
      });
    })
    .catch(() => {
      metrics.forEach((element) => { element.dataset.state = "fallback"; });
    });
})();
