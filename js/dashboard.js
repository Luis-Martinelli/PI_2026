(function () {
  "use strict";

  const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

  const datasets = {
    current: [22, 28, 35, 40, 38, 52, 48, 45, 42, 50, 44, 36],
    year: [18, 24, 30, 36, 34, 48, 44, 45, 40, 46, 40, 32],
    q4: [42, 50, 44, 36],
  };

  const labelsByPeriod = {
    current: months,
    year: months,
    q4: ["Out", "Nov", "Dez", "Jan"],
  };

  let chart;

  function buildChart(period) {
    const labels = labelsByPeriod[period] || months;
    const data = datasets[period] || datasets.current;
    const augIndex = labels.indexOf("Ago");

    const barColors = data.map((_, i) => {
      if (period === "current" && augIndex >= 0 && i === augIndex) {
        return "#4f46e5";
      }
      return "#6236ff";
    });

    const ctx = document.getElementById("consumptionChart");
    if (!ctx || typeof Chart === "undefined") return;

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: barColors,
            borderRadius: 6,
            borderSkipped: false,
            maxBarThickness: 36,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#1e3a5f",
            titleFont: { size: 12, weight: "600" },
            bodyFont: { size: 14, weight: "700" },
            padding: 10,
            displayColors: false,
            callbacks: {
              title(items) {
                return items[0]?.label || "";
              },
              label(item) {
                return String(item.parsed.y);
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: "#6b7280", font: { size: 11 } },
          },
          y: {
            min: 0,
            max: 100,
            ticks: {
              stepSize: 20,
              color: "#6b7280",
              font: { size: 11 },
            },
            grid: {
              color: "#e8eaed",
              borderDash: [4, 4],
            },
            border: { display: false },
          },
        },
      },
    });
  }

  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".nav-link--active").forEach((a) => a.classList.remove("nav-link--active"));
      link.classList.add("nav-link--active");
    });
  });

  const periodSelect = document.getElementById("chartPeriod");
  if (periodSelect) {
    periodSelect.addEventListener("change", () => {
      buildChart(periodSelect.value);
    });
  }

  let filterOn = false;
  const btnFilter = document.getElementById("btnFilter");
  const filterHint = document.getElementById("filterHint");
  const tbody = document.getElementById("stockTableBody");

  if (btnFilter && tbody && filterHint) {
    btnFilter.addEventListener("click", () => {
      filterOn = !filterOn;
      const rows = tbody.querySelectorAll("tr");
      if (filterOn) {
        rows.forEach((row) => {
          const st = row.getAttribute("data-status");
          row.classList.toggle("is-hidden", st !== "critico" && st !== "baixo");
        });
        filterHint.textContent = "Mostrando apenas itens com status Crítico ou Baixo.";
      } else {
        rows.forEach((row) => row.classList.remove("is-hidden"));
        filterHint.textContent = "";
      }
    });
  }

  buildChart("current");
})();
