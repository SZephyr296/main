"use strict";

(() => {
  const currency = document.querySelector("#currency");
  const timeUnit = document.querySelector("#time-unit");
  const periodCount = document.querySelector("#period-count");
  const chart = document.querySelector("#projection-chart");

  const controls = {
    revenue: {
      number: document.querySelector("#revenue-number"),
      range: document.querySelector("#revenue-range"),
    },
    orderValue: {
      number: document.querySelector("#order-value-number"),
      range: document.querySelector("#order-value-range"),
    },
    leadRate: {
      number: document.querySelector("#lead-rate-number"),
      range: document.querySelector("#lead-rate-range"),
    },
    prospectRate: {
      number: document.querySelector("#prospect-rate-number"),
      range: document.querySelector("#prospect-rate-range"),
    },
    churnRate: {
      number: document.querySelector("#churn-rate-number"),
      range: document.querySelector("#churn-rate-range"),
      allowZero: true,
    },
    variableCost: {
      number: document.querySelector("#variable-cost-number"),
      range: document.querySelector("#variable-cost-range"),
      allowZero: true,
    },
    fixedCost: {
      number: document.querySelector("#fixed-cost-number"),
      range: document.querySelector("#fixed-cost-range"),
      allowZero: true,
    },
    startingCost: {
      number: document.querySelector("#starting-cost-number"),
      range: document.querySelector("#starting-cost-range"),
      allowZero: true,
    },
  };

  const formatCurrency = (value, fractionDigits = 2) =>
    new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currency.value,
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(value);

  const formatNumber = (value) =>
    new Intl.NumberFormat(undefined, {
      maximumFractionDigits: 2,
    }).format(value);

  function readValue(control) {
    if (control.number.value.trim() === "") return null;
    const value = Number(control.number.value);
    if (!Number.isFinite(value) || value < 0 || (value === 0 && !control.allowZero)) return null;
    return value;
  }

  function setRangeFill(range) {
    const min = Number(range.min);
    const max = Number(range.max);
    const value = Number(range.value);
    const percent = ((value - min) / (max - min)) * 100;
    range.style.setProperty("--fill", `${Math.max(0, Math.min(100, percent))}%`);
  }

  function updateSummary(values, periods) {
    const clients = values.revenue / values.orderValue;
    const leads = (clients * 100) / values.leadRate;
    const prospects = (leads * 100) / values.prospectRate;
    const expenses = clients * values.variableCost + values.fixedCost * periods + values.startingCost;
    const profit = values.revenue - expenses;
    const retention = values.churnRate === 0 ? null : 1 / values.churnRate;
    const roi = expenses === 0 ? null : (profit / expenses) * 100;

    document.querySelector("#summary-revenue").textContent = formatCurrency(values.revenue);
    document.querySelector("#summary-expenses").textContent = formatCurrency(expenses);
    document.querySelector("#clients-output").textContent = formatNumber(clients);
    document.querySelector("#leads-output").textContent = formatNumber(leads);
    document.querySelector("#prospects-output").textContent = formatNumber(prospects);
    document.querySelector("#profit-output").textContent = formatCurrency(profit);
    document.querySelector("#profit-output").classList.toggle("negative", profit < 0);
    document.querySelector("#retention-output").textContent =
      retention === null ? "No churn" : `${retention.toFixed(2)} ${timeUnit.value.toLowerCase()}${retention === 1 ? "" : "s"}`;
    document.querySelector("#roi-output").textContent = roi === null ? "—" : `${formatNumber(roi)}%`;
    document.querySelector("#roi-output").classList.toggle("negative", roi !== null && roi < 0);
    document.querySelector("#summary-period").textContent = `At ${timeUnit.value.toLowerCase()} #${periods}:`;
    document.querySelector("#summary-caption").textContent = "Campaign results at a glance";
  }

  function renderChart(revenue, clients, periods) {
    const width = 660;
    const height = 250;
    const left = 43;
    const right = 42;
    const top = 29;
    const bottom = 34;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;
    const maxValue = revenue;
    const numberFormat = new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 });
    const clientFormat = new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 });
    const x = (index) => left + (plotWidth * (index + 0.5)) / periods;
    const y = (value) => top + plotHeight - (value / maxValue) * plotHeight;
    const clientY = (value) => top + plotHeight - (value / clients) * plotHeight;
    const barWidth = Math.max(4, Math.min(24, (plotWidth / periods) * 0.78));
    const elements = [];

    for (let tick = 0; tick <= 4; tick += 1) {
      const amount = (maxValue * tick) / 4;
      const tickY = y(amount);
      elements.push(`<line class="chart-grid" x1="${left}" y1="${tickY}" x2="${width - right}" y2="${tickY}"></line>`);
      elements.push(`<text class="chart-axis" x="${left - 7}" y="${tickY + 3}" text-anchor="end">${escapeXml(formatCompactCurrency(amount))}</text>`);
      elements.push(`<text class="chart-axis" x="${width - right + 5}" y="${tickY + 3}" text-anchor="start">${escapeXml(clientFormat.format((clients * tick) / 4))}</text>`);
    }

    const points = [];
    for (let index = 0; index < periods; index += 1) {
      const barX = x(index) - barWidth / 2;
      const cumulative = (revenue * (index + 1)) / periods;
      const cumulativeClients = (clients * (index + 1)) / periods;
      const barY = clientY(cumulativeClients);
      const barHeight = top + plotHeight - barY;
      points.push(`${x(index)},${y(cumulative)}`);
      elements.push(`<rect class="chart-bar" x="${barX}" y="${barY}" width="${barWidth}" height="${barHeight}" rx="1"></rect>`);
      elements.push(`<text class="chart-axis" x="${x(index)}" y="${height - 16}" text-anchor="middle">${index + 1}</text>`);
    }

    elements.push(`<polyline class="chart-line" points="${points.join(" ")}"></polyline>`);
    for (let index = 0; index < periods; index += 1) {
      const cumulative = (revenue * (index + 1)) / periods;
      elements.push(`<circle class="chart-point" cx="${x(index)}" cy="${y(cumulative)}" r="4"></circle>`);
    }

    elements.push(`<text class="chart-axis" x="${width / 2}" y="${height - 1}" text-anchor="middle">Period (${escapeXml(timeUnit.value.toLowerCase())})</text>`);
    chart.innerHTML = elements.join("");
  }

  function formatCompactCurrency(value) {
    const compact = new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 }).format(value);
    return `${currency.value === "USD" ? "$" : currency.value === "EUR" ? "€" : currency.value === "GBP" ? "£" : currency.value === "CAD" ? "CA$" : "A$"}${compact}`;
  }

  function escapeXml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    })[character]);
  }

  function update() {
    const values = {
      revenue: readValue(controls.revenue),
      orderValue: readValue(controls.orderValue),
      leadRate: readValue(controls.leadRate),
      prospectRate: readValue(controls.prospectRate),
      churnRate: readValue(controls.churnRate),
      variableCost: readValue(controls.variableCost),
      fixedCost: readValue(controls.fixedCost),
      startingCost: readValue(controls.startingCost),
    };

    for (const [key, value] of Object.entries(values)) {
      if (value !== null) {
        controls[key].range.value = String(Math.min(value, Number(controls[key].range.max)));
        setRangeFill(controls[key].range);
      }
    }

    if (Object.values(values).some((value) => value === null)) {
      document.querySelector("#summary-revenue").textContent = "—";
      document.querySelector("#summary-expenses").textContent = "—";
      document.querySelector("#clients-output").textContent = "—";
      document.querySelector("#leads-output").textContent = "—";
      document.querySelector("#prospects-output").textContent = "—";
      document.querySelector("#profit-output").textContent = "—";
      document.querySelector("#retention-output").textContent = "—";
      document.querySelector("#roi-output").textContent = "—";
      document.querySelector("#summary-caption").textContent = "Enter valid values to calculate your campaign.";
      chart.replaceChildren();
      return;
    }

    const periods = Number(periodCount.value);
    updateSummary(values, periods);
    renderChart(values.revenue, values.revenue / values.orderValue, periods);
  }

  function setControlValue(key, value) {
    const control = controls[key];
    if (!Number.isFinite(value) || value < 0 || (value === 0 && !control.allowZero)) {
      control.number.value = "";
      update();
      return;
    }
    control.number.value = String(value);
    update();
  }

  for (const [key, control] of Object.entries(controls)) {
    control.number.addEventListener("input", update);
    control.range.addEventListener("input", () => setControlValue(key, Number(control.range.value)));
  }

  currency.addEventListener("change", update);
  timeUnit.addEventListener("change", update);
  periodCount.addEventListener("change", update);

  document.querySelector("#download-csv").addEventListener("click", () => {
    const revenue = readValue(controls.revenue);
    const orderValue = readValue(controls.orderValue);
    const leadRate = readValue(controls.leadRate);
    const prospectRate = readValue(controls.prospectRate);
    const churnRate = readValue(controls.churnRate);
    const variableCost = readValue(controls.variableCost);
    const fixedCost = readValue(controls.fixedCost);
    const startingCost = readValue(controls.startingCost);
    if ([revenue, orderValue, leadRate, prospectRate, churnRate, variableCost, fixedCost, startingCost].some((value) => value === null)) {
      document.querySelector("#export-status").textContent = "Enter valid values before exporting.";
      return;
    }

    const clients = revenue / orderValue;
    const leads = (clients * 100) / leadRate;
    const prospects = (leads * 100) / prospectRate;
    const expenses = clients * variableCost + fixedCost * Number(periodCount.value) + startingCost;
    const rows = [
      ["Metric", "Value"],
      ["Target revenue", revenue],
      ["Currency", currency.value],
      ["Average order value", orderValue],
      ["Lead response rate (%)", leadRate],
      ["Prospect response rate (%)", prospectRate],
      ["Customer churn rate", churnRate],
      ["Variable cost", variableCost],
      ["Fixed costs", fixedCost],
      ["Starting cost", startingCost],
      ["Required clients", clients],
      ["Required leads", leads],
      ["Required prospects", prospects],
      ["Total expenses", expenses],
      ["Total profit", revenue - expenses],
    ];
    const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "campaign-results.csv";
    link.click();
    URL.revokeObjectURL(url);
    document.querySelector("#export-status").textContent = "CSV downloaded.";
  });

  function csvCell(value) {
    const text = String(value);
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }

  document.querySelector("#load-csv").addEventListener("click", () => {
    document.querySelector("#csv-file").click();
  });

  document.querySelector("#csv-file").addEventListener("change", async (event) => {
    const fileInput = event.currentTarget;
    const file = fileInput.files[0];
    if (!file) return;
    try {
      const rows = parseCsv(await file.text());
      const imported = Object.fromEntries(rows.slice(1).map(([name, value]) => [name.trim().toLowerCase(), value.trim()]));
      const mappings = [
        ["Target revenue", "revenue"],
        ["Average order value", "orderValue"],
        ["Lead response rate (%)", "leadRate"],
        ["Prospect response rate (%)", "prospectRate"],
      ];
      const parsed = mappings.map(([label, key]) => {
        const value = Number(imported[label.toLowerCase()]);
        if (!Number.isFinite(value) || value <= 0) {
          throw new Error(`The CSV is missing a valid "${label}" value.`);
        }
        return [key, value];
      });
      const optionalMappings = [
        ["Customer churn rate", "churnRate"],
        ["Variable cost", "variableCost"],
        ["Fixed costs", "fixedCost"],
        ["Starting cost", "startingCost"],
      ];
      for (const [label, key] of optionalMappings) {
        if (imported[label.toLowerCase()] === undefined) continue;
        const value = Number(imported[label.toLowerCase()]);
        if (!Number.isFinite(value) || value < 0) {
          throw new Error(`The CSV contains an invalid "${label}" value.`);
        }
        parsed.push([key, value]);
      }

      for (const [key, value] of parsed) {
        setControlValue(key, value);
      }
      document.querySelector("#import-status").textContent = "Campaign values loaded.";
    } catch (error) {
      document.querySelector("#import-status").textContent = error.message;
    } finally {
      fileInput.value = "";
    }
  });

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;

    for (let index = 0; index < text.length; index += 1) {
      const character = text[index];
      if (quoted && character === '"' && text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (character === '"') {
        quoted = !quoted;
      } else if (character === "," && !quoted) {
        row.push(cell);
        cell = "";
      } else if ((character === "\n" || character === "\r") && !quoted) {
        if (character === "\r" && text[index + 1] === "\n") index += 1;
        row.push(cell);
        if (row.some((value) => value.length > 0)) rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += character;
      }
    }

    if (quoted) throw new Error("The CSV contains an unclosed quoted field.");
    row.push(cell);
    if (row.some((value) => value.length > 0)) rows.push(row);
    if (rows.length < 2) throw new Error("The CSV must include a header and at least one data row.");
    if (rows.some((item) => item.length !== rows[0].length)) throw new Error("The CSV rows must all have the same number of columns.");
    return rows;
  }

  update();
})();