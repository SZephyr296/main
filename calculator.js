"use strict";

(() => {
  const currency = document.querySelector("#currency");
  const timeUnit = document.querySelector("#time-unit");
  const periodCount = document.querySelector("#period-count");
  const languageSelect = document.querySelector("#language-select");
  const chart = document.querySelector("#projection-chart");

  const translations = {
    en: {
      locale: "en-US",
      pageTitle: "Results Predictor — Campaign Calculator",
      mainAria: "Campaign results calculator",
      sidebarAria: "Settings and information",
      settingsAria: "Display settings",
      calculatorAria: "Calculator inputs",
      summaryAria: "Campaign summary and data actions",
      languageLabel: "Language",
      timeUnitLabel: "Time Unit",
      periodCountLabel: "Number of Periods",
      currencyLabel: "Currency",
      brandCaption: "CAMPAIGN CALCULATOR",
      helpTitle: "Plan your campaign with confidence",
      helpIntro: "Set a revenue target and conversion rates to estimate the audience your campaign needs.",
      helpAdjust: "Adjust any value to see your required clients, leads, and prospects update instantly.",
      helpLink: "See how it works&nbsp; →",
      credit: "Designed for your next big result.",
      chartTitle: "Metrics Over Time",
      chartLegendAria: "Chart legend",
      chartRevenue: "Revenue",
      chartClients: "Required clients",
      chartAria: "Campaign revenue projection chart",
      chartPeriodLabel: "Period",
      revenueSection: "Revenue",
      audienceSection: "Audience Response",
      expensesSection: "Expenses",
      summaryTitle: "Campaign Summary",
      summaryCaption: "Campaign results at a glance",
      summaryRows: ["Clients", "Leads", "Prospects", "Revenue", "Expenses"],
      resultLabels: ["Total Profit", "Average Retention", "Return on Investment"],
      formulaNote: "Expenses = variable cost × clients + fixed costs × periods + starting cost. Round up to plan for whole people.",
      exportTitle: "Export Data",
      downloadCsv: "Download CSV",
      loadTitle: "Load Data",
      loadCsv: "Load CSV",
      exportInvalid: "Enter valid values before exporting.",
      csvDownloaded: "CSV downloaded.",
      csvLoaded: "Campaign values loaded.",
      csvMissing: (label) => `The CSV is missing a valid "${label}" value.`,
      csvInvalid: (label) => `The CSV contains an invalid "${label}" value.`,
      csvUnclosedQuote: "The CSV contains an unclosed quoted field.",
      csvNeedsRows: "The CSV must include a header and at least one data row.",
      csvColumnMismatch: "The CSV rows must all have the same number of columns.",
      invalidValues: "Enter valid values to calculate your campaign.",
      noChurn: "No churn",
      periodAt: (unit, count) => `At ${unit} #${count}:`,
      units: {
        week: { single: "week", plural: "weeks", period: "week", summary: "week" },
        month: { single: "month", plural: "months", period: "month", summary: "month" },
        quarter: { single: "quarter", plural: "quarters", period: "quarter", summary: "quarter" },
        year: { single: "year", plural: "years", period: "year", summary: "year" },
      },
      timeUnits: ["Week", "Month", "Quarter", "Year"],
      fieldLabels: {
        revenue: "Target Revenue",
        orderValue: "Average Order Value",
        leadRate: "Lead Response Rate",
        prospectRate: "Prospect Response Rate",
        churnRate: "Customer Churn Rate",
        variableCost: "Variable Cost",
        fixedCost: "Fixed Costs",
        startingCost: "Starting Cost",
      },
      tooltips: {
        revenue: "The total revenue you want your campaign to generate.",
        orderValue: "Average revenue earned from each client.",
        leadRate: "The percentage of leads who respond and become clients.",
        prospectRate: "The percentage of prospects who respond and become leads.",
        churnRate: "Churn per selected time period; average retention is calculated as one divided by this rate.",
        variableCost: "Variable cost per required client.",
        fixedCost: "Fixed cost for each selected time period.",
        startingCost: "One-time cost to start the campaign.",
      },
      inputAria: {
        revenue: ["Target revenue amount", "Target revenue slider"],
        orderValue: ["Average order value", "Average order value slider"],
        leadRate: ["Response rate from leads, percent", "Lead response rate slider"],
        prospectRate: ["Response rate from prospects, percent", "Prospect response rate slider"],
        churnRate: ["Customer churn rate", "Customer churn rate slider"],
        variableCost: ["Variable cost per client", "Variable cost slider"],
        fixedCost: ["Fixed cost per period", "Fixed costs slider"],
        startingCost: ["Starting cost", "Starting cost slider"],
      },
      csvHeaders: ["Metric", "Value"],
      csvLabels: {
        revenue: "Target revenue",
        currency: "Currency",
        orderValue: "Average order value",
        leadRate: "Lead response rate (%)",
        prospectRate: "Prospect response rate (%)",
        churnRate: "Customer churn rate",
        variableCost: "Variable cost",
        fixedCost: "Fixed costs",
        startingCost: "Starting cost",
        clients: "Required clients",
        leads: "Required leads",
        prospects: "Required prospects",
        expenses: "Total expenses",
        profit: "Total profit",
      },
    },
    es: {
      locale: "es-ES",
      pageTitle: "Predictor de resultados — Calculadora de campañas",
      mainAria: "Calculadora de resultados de campañas",
      sidebarAria: "Configuración e información",
      settingsAria: "Ajustes de visualización",
      calculatorAria: "Datos de la calculadora",
      summaryAria: "Resumen de la campaña y acciones de datos",
      languageLabel: "Idioma",
      timeUnitLabel: "Unidad de tiempo",
      periodCountLabel: "Número de períodos",
      currencyLabel: "Moneda",
      brandCaption: "CALCULADORA DE CAMPAÑAS",
      helpTitle: "Planifica tu campaña con confianza",
      helpIntro: "Define un objetivo de ingresos y tasas de conversión para estimar la audiencia que necesita tu campaña.",
      helpAdjust: "Ajusta cualquier valor para ver al instante los clientes, leads y prospectos necesarios.",
      helpLink: "Descubre cómo funciona&nbsp; →",
      credit: "Diseñado para tu próximo gran resultado.",
      chartTitle: "Métricas a lo largo del tiempo",
      chartLegendAria: "Leyenda del gráfico",
      chartRevenue: "Ingresos",
      chartClients: "Clientes necesarios",
      chartAria: "Proyección de ingresos de la campaña",
      chartPeriodLabel: "Período",
      revenueSection: "Ingresos",
      audienceSection: "Respuesta de la audiencia",
      expensesSection: "Gastos",
      summaryTitle: "Resumen de la campaña",
      summaryCaption: "Resultados de la campaña de un vistazo",
      summaryRows: ["Clientes", "Leads", "Prospectos", "Ingresos", "Gastos"],
      resultLabels: ["Beneficio total", "Retención media", "Retorno de la inversión"],
      formulaNote: "Gastos = costo variable × clientes + costos fijos × períodos + costo inicial. Redondea hacia arriba para planificar personas enteras.",
      exportTitle: "Exportar datos",
      downloadCsv: "Descargar CSV",
      loadTitle: "Cargar datos",
      loadCsv: "Cargar CSV",
      exportInvalid: "Introduce valores válidos antes de exportar.",
      csvDownloaded: "CSV descargado.",
      csvLoaded: "Se han cargado los valores de la campaña.",
      csvMissing: (label) => `Falta un valor válido para «${label}» en el CSV.`,
      csvInvalid: (label) => `El valor de «${label}» en el CSV no es válido.`,
      csvUnclosedQuote: "El CSV contiene un campo entre comillas sin cerrar.",
      csvNeedsRows: "El CSV debe incluir una fila de encabezados y al menos una fila de datos.",
      csvColumnMismatch: "Todas las filas del CSV deben tener el mismo número de columnas.",
      invalidValues: "Introduce valores válidos para calcular la campaña.",
      noChurn: "Sin abandono",
      periodAt: (unit, count) => `En ${unit} ${count}:`,
      units: {
        week: { single: "semana", plural: "semanas", period: "semana", summary: "la semana" },
        month: { single: "mes", plural: "meses", period: "mes", summary: "el mes" },
        quarter: { single: "trimestre", plural: "trimestres", period: "trimestre", summary: "el trimestre" },
        year: { single: "año", plural: "años", period: "año", summary: "el año" },
      },
      timeUnits: ["Semana", "Mes", "Trimestre", "Año"],
      fieldLabels: {
        revenue: "Ingresos objetivo",
        orderValue: "Valor promedio del pedido",
        leadRate: "Tasa de respuesta de leads",
        prospectRate: "Tasa de respuesta de prospectos",
        churnRate: "Tasa de abandono de clientes",
        variableCost: "Costo variable",
        fixedCost: "Costos fijos",
        startingCost: "Costo inicial",
      },
      tooltips: {
        revenue: "Ingresos totales que quieres generar con la campaña.",
        orderValue: "Ingresos promedio obtenidos por cada cliente.",
        leadRate: "Porcentaje de leads que responden y se convierten en clientes.",
        prospectRate: "Porcentaje de prospectos que responden y se convierten en leads.",
        churnRate: "Tasa de abandono por período; la retención media se calcula dividiendo uno entre esta tasa.",
        variableCost: "Costo variable por cada cliente necesario.",
        fixedCost: "Costo fijo por cada período seleccionado.",
        startingCost: "Costo único de puesta en marcha de la campaña.",
      },
      inputAria: {
        revenue: ["Importe de ingresos objetivo", "Control de ingresos objetivo"],
        orderValue: ["Valor promedio del pedido", "Control del valor promedio del pedido"],
        leadRate: ["Porcentaje de respuesta de leads", "Control de la tasa de respuesta de leads"],
        prospectRate: ["Porcentaje de respuesta de prospectos", "Control de la tasa de respuesta de prospectos"],
        churnRate: ["Tasa de abandono de clientes", "Control de la tasa de abandono de clientes"],
        variableCost: ["Costo variable por cliente", "Control del costo variable"],
        fixedCost: ["Costo fijo por período", "Control de costos fijos"],
        startingCost: ["Costo inicial", "Control del costo inicial"],
      },
      csvHeaders: ["Métrica", "Valor"],
      csvLabels: {
        revenue: "Ingresos objetivo",
        currency: "Moneda",
        orderValue: "Valor promedio del pedido",
        leadRate: "Tasa de respuesta de leads (%)",
        prospectRate: "Tasa de respuesta de prospectos (%)",
        churnRate: "Tasa de abandono de clientes",
        variableCost: "Costo variable",
        fixedCost: "Costos fijos",
        startingCost: "Costo inicial",
        clients: "Clientes necesarios",
        leads: "Leads necesarios",
        prospects: "Prospectos necesarios",
        expenses: "Gastos totales",
        profit: "Beneficio total",
      },
    },
    bg: {
      locale: "bg-BG",
      pageTitle: "Предиктор на резултатите — Калкулатор на кампании",
      mainAria: "Калкулатор за резултати от кампании",
      sidebarAria: "Настройки и информация",
      settingsAria: "Настройки на изгледа",
      calculatorAria: "Входни данни за калкулатора",
      summaryAria: "Обобщение на кампанията и действия с данни",
      languageLabel: "Език",
      timeUnitLabel: "Времева единица",
      periodCountLabel: "Брой периоди",
      currencyLabel: "Валута",
      brandCaption: "КАЛКУЛАТОР ЗА КАМПАНИИ",
      helpTitle: "Планирайте кампанията си уверено",
      helpIntro: "Задайте целеви приходи и проценти на конверсия, за да оцените аудиторията, необходима за кампанията ви.",
      helpAdjust: "Променете стойност, за да видите веднага необходимия брой клиенти, лийдове и потенциални контакти.",
      helpLink: "Вижте как работи&nbsp; →",
      credit: "Създадено за следващия ви голям успех.",
      chartTitle: "Показатели във времето",
      chartLegendAria: "Легенда на диаграмата",
      chartRevenue: "Приходи",
      chartClients: "Необходими клиенти",
      chartAria: "Прогноза за приходите от кампанията",
      chartPeriodLabel: "Период",
      revenueSection: "Приходи",
      audienceSection: "Реакция на аудиторията",
      expensesSection: "Разходи",
      summaryTitle: "Обобщение на кампанията",
      summaryCaption: "Резултати от кампанията накратко",
      summaryRows: ["Клиенти", "Лийдове", "Потенциални контакти", "Приходи", "Разходи"],
      resultLabels: ["Обща печалба", "Среден период на задържане", "Възвръщаемост на инвестицията"],
      formulaNote: "Разходи = променлив разход × клиенти + фиксирани разходи × периоди + начални разходи. Закръглете нагоре, за да планирате цели бройки хора.",
      exportTitle: "Експортиране на данни",
      downloadCsv: "Изтегляне на CSV",
      loadTitle: "Зареждане на данни",
      loadCsv: "Зареждане на CSV",
      exportInvalid: "Въведете валидни стойности, преди да експортирате.",
      csvDownloaded: "CSV файлът е изтеглен.",
      csvLoaded: "Стойностите на кампанията са заредени.",
      csvMissing: (label) => `В CSV липсва валидна стойност за „${label}“.`,
      csvInvalid: (label) => `Стойността за „${label}“ в CSV е невалидна.`,
      csvUnclosedQuote: "В CSV има незатворено поле в кавички.",
      csvNeedsRows: "CSV трябва да съдържа заглавен ред и поне един ред с данни.",
      csvColumnMismatch: "Всички редове в CSV трябва да съдържат еднакъв брой колони.",
      invalidValues: "Въведете валидни стойности, за да изчислите кампанията.",
      noChurn: "Без отлив",
      periodAt: (unit, count) => `Към ${unit} №${count}:`,
      units: {
        week: { single: "седмица", plural: "седмици", period: "седмица", summary: "седмица" },
        month: { single: "месец", plural: "месеца", period: "месец", summary: "месец" },
        quarter: { single: "тримесечие", plural: "тримесечия", period: "тримесечие", summary: "тримесечие" },
        year: { single: "година", plural: "години", period: "година", summary: "година" },
      },
      timeUnits: ["Седмица", "Месец", "Тримесечие", "Година"],
      fieldLabels: {
        revenue: "Целеви приходи",
        orderValue: "Средна стойност на поръчката",
        leadRate: "Процент на отговор от лийдове",
        prospectRate: "Процент на отговор от потенциални клиенти",
        churnRate: "Процент на отлив на клиенти",
        variableCost: "Променлив разход",
        fixedCost: "Фиксирани разходи",
        startingCost: "Начални разходи",
      },
      tooltips: {
        revenue: "Общите приходи, които искате кампанията ви да генерира.",
        orderValue: "Средните приходи, генерирани от всеки клиент.",
        leadRate: "Процентът лийдове, които отговарят и стават клиенти.",
        prospectRate: "Процентът потенциални контакти, които отговарят и стават лийдове.",
        churnRate: "Отливът за избрания период; средното задържане се изчислява като единица, разделена на този процент.",
        variableCost: "Променлив разход за всеки необходим клиент.",
        fixedCost: "Фиксиран разход за всеки избран период.",
        startingCost: "Еднократен разход за стартиране на кампанията.",
      },
      inputAria: {
        revenue: ["Целева сума на приходите", "Плъзгач за целевите приходи"],
        orderValue: ["Средна стойност на поръчката", "Плъзгач за средната стойност на поръчката"],
        leadRate: ["Процент на отговор от лийдове", "Плъзгач за процента на отговор от лийдове"],
        prospectRate: ["Процент на отговор от потенциални контакти", "Плъзгач за процента на отговор от потенциални контакти"],
        churnRate: ["Процент на отлив на клиенти", "Плъзгач за процента на отлив на клиенти"],
        variableCost: ["Променлив разход за клиент", "Плъзгач за променливия разход"],
        fixedCost: ["Фиксиран разход за период", "Плъзгач за фиксираните разходи"],
        startingCost: ["Начални разходи", "Плъзгач за началните разходи"],
      },
      csvHeaders: ["Показател", "Стойност"],
      csvLabels: {
        revenue: "Целеви приходи",
        currency: "Валута",
        orderValue: "Средна стойност на поръчката",
        leadRate: "Процент на отговор от лийдове (%)",
        prospectRate: "Процент на отговор от потенциални клиенти (%)",
        churnRate: "Процент на отлив на клиенти",
        variableCost: "Променлив разход",
        fixedCost: "Фиксирани разходи",
        startingCost: "Начални разходи",
        clients: "Необходими клиенти",
        leads: "Необходими лийдове",
        prospects: "Необходими потенциални контакти",
        expenses: "Общи разходи",
        profit: "Обща печалба",
      },
    },
  };

  const csvLabelAliases = {
    revenue: ["Target revenue", "Ingresos objetivo", "Целеви приходи"],
    currency: ["Currency", "Moneda", "Валута"],
    orderValue: ["Average order value", "Valor promedio del pedido", "Средна стойност на поръчката"],
    leadRate: ["Lead response rate (%)", "Tasa de respuesta de leads (%)", "Процент на отговор от лийдове (%)"],
    prospectRate: ["Prospect response rate (%)", "Tasa de respuesta de prospectos (%)", "Процент на отговор от потенциални клиенти (%)"],
    churnRate: ["Customer churn rate", "Tasa de abandono de clientes", "Процент на отлив на клиенти"],
    variableCost: ["Variable cost", "Costo variable", "Променлив разход"],
    fixedCost: ["Fixed costs", "Costos fijos", "Фиксирани разходи"],
    startingCost: ["Starting cost", "Costo inicial", "Начални разходи"],
  };

  function copy() {
    return translations[languageSelect.value];
  }

  function locale() {
    return copy().locale;
  }

  function translatePage() {
    const text = copy();
    document.documentElement.lang = languageSelect.value;
    document.title = text.pageTitle;
    document.querySelector("main.dashboard").setAttribute("aria-label", text.mainAria);
    document.querySelector(".sidebar").setAttribute("aria-label", text.sidebarAria);
    document.querySelector(".settings-card").setAttribute("aria-label", text.settingsAria);
    document.querySelector(".main-column").setAttribute("aria-label", text.calculatorAria);
    document.querySelector(".summary-column").setAttribute("aria-label", text.summaryAria);
    document.querySelector(".brand-caption").textContent = text.brandCaption;
    document.querySelector(".help-card h2").textContent = text.helpTitle;
    document.querySelector(".help-card p:nth-of-type(1)").textContent = text.helpIntro;
    document.querySelector(".help-card p:nth-of-type(2)").textContent = text.helpAdjust;
    document.querySelector(".help-card a").textContent = text.helpLink.replace("&nbsp;", "\u00a0");
    document.querySelector(".credit").textContent = text.credit;
    document.querySelector(".chart-card h1").textContent = text.chartTitle;
    document.querySelector(".legend").setAttribute("aria-label", text.chartLegendAria);
    const legendItems = document.querySelectorAll(".legend-item");
    legendItems[0].lastChild.nodeValue = ` ${text.chartRevenue}`;
    legendItems[1].lastChild.nodeValue = ` ${text.chartClients}`;
    chart.setAttribute("aria-label", text.chartAria);

    const sectionTitles = document.querySelectorAll(".main-column > .section-title");
    [text.revenueSection, text.audienceSection, text.expensesSection].forEach((value, index) => {
      sectionTitles[index].textContent = value;
    });

    const fieldLabels = document.querySelectorAll(".settings-card .field-label");
    [text.languageLabel, text.timeUnitLabel, text.periodCountLabel, text.currencyLabel].forEach((value, index) => {
      fieldLabels[index].textContent = value;
    });
    document.querySelector("#language-select").setAttribute("aria-label", text.languageLabel);
    document.querySelector("#time-unit").setAttribute("aria-label", text.timeUnitLabel);
    document.querySelector("#period-count").setAttribute("aria-label", text.periodCountLabel);
    document.querySelector("#currency").setAttribute("aria-label", text.currencyLabel);
    Array.from(timeUnit.options).forEach((option, index) => {
      option.textContent = text.timeUnits[index];
    });
    document.querySelectorAll(".input-card").forEach((card) => {
      card.querySelectorAll(".range-limits span").forEach((limit) => {
        const suffix = limit.textContent.trim().endsWith("%") ? "%" : "";
        const value = Number(limit.textContent.replace(/\D/g, ""));
        limit.textContent = `${formatNumber(value)}${suffix}`;
      });
    });

    for (const [key, ids] of Object.entries({
      revenue: ["revenue-number", "revenue-range"],
      orderValue: ["order-value-number", "order-value-range"],
      leadRate: ["lead-rate-number", "lead-rate-range"],
      prospectRate: ["prospect-rate-number", "prospect-rate-range"],
      churnRate: ["churn-rate-number", "churn-rate-range"],
      variableCost: ["variable-cost-number", "variable-cost-range"],
      fixedCost: ["fixed-cost-number", "fixed-cost-range"],
      startingCost: ["starting-cost-number", "starting-cost-range"],
    })) {
      const label = document.querySelector(`label[for="${ids[0]}"]`);
      label.firstChild.nodeValue = `${text.fieldLabels[key]} `;
      const tooltip = label.querySelector(".info");
      tooltip.title = text.tooltips[key];
      tooltip.setAttribute("aria-label", text.tooltips[key]);
      document.getElementById(ids[0]).setAttribute("aria-label", text.inputAria[key][0]);
      document.getElementById(ids[1]).setAttribute("aria-label", text.inputAria[key][1]);
    }

    document.querySelector(".summary-card h2").textContent = text.summaryTitle;
    const summaryRows = document.querySelectorAll(".summary-row span");
    text.summaryRows.forEach((value, index) => {
      summaryRows[index].textContent = value;
    });
    document.querySelector(".summary-card .summary-caption").textContent = text.summaryCaption;
    const resultLabels = document.querySelectorAll(".result-label");
    text.resultLabels.forEach((value, index) => {
      resultLabels[index].textContent = value;
    });
    document.querySelector(".formula-note").textContent = text.formulaNote;

    const actionTitles = document.querySelectorAll(".action-title");
    actionTitles[0].firstChild.nodeValue = `${text.exportTitle} `;
    actionTitles[1].firstChild.nodeValue = `${text.loadTitle} `;
    document.querySelector("#download-csv").lastChild.nodeValue = ` ${text.downloadCsv}`;
    document.querySelector("#load-csv").lastChild.nodeValue = ` ${text.loadCsv}`;

    update();
  }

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
    new Intl.NumberFormat(locale(), {
      style: "currency",
      currency: currency.value,
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(value);

  const formatNumber = (value) =>
    new Intl.NumberFormat(locale(), {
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
    const units = copy().units[timeUnit.value];

    document.querySelector("#summary-revenue").textContent = formatCurrency(values.revenue);
    document.querySelector("#summary-expenses").textContent = formatCurrency(expenses);
    document.querySelector("#clients-output").textContent = formatNumber(clients);
    document.querySelector("#leads-output").textContent = formatNumber(leads);
    document.querySelector("#prospects-output").textContent = formatNumber(prospects);
    document.querySelector("#profit-output").textContent = formatCurrency(profit);
    document.querySelector("#profit-output").classList.toggle("negative", profit < 0);
    document.querySelector("#retention-output").textContent =
      retention === null
        ? copy().noChurn
        : `${new Intl.NumberFormat(locale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(retention)} ${retention === 1 ? units.single : units.plural}`;
    document.querySelector("#roi-output").textContent = roi === null ? "—" : `${formatNumber(roi)}%`;
    document.querySelector("#roi-output").classList.toggle("negative", roi !== null && roi < 0);
    document.querySelector("#summary-period").textContent = copy().periodAt(units.summary, periods);
    document.querySelector("#summary-caption").textContent = copy().summaryCaption;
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
    const clientFormat = new Intl.NumberFormat(locale(), { notation: "compact", maximumFractionDigits: 1 });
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

    elements.push(`<text class="chart-axis" x="${width / 2}" y="${height - 1}" text-anchor="middle">${copy().chartPeriodLabel} (${escapeXml(copy().units[timeUnit.value].period)})</text>`);
    chart.innerHTML = elements.join("");
  }

  function formatCompactCurrency(value) {
    return new Intl.NumberFormat(locale(), {
      style: "currency",
      currency: currency.value,
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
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
      document.querySelector("#summary-caption").textContent = copy().invalidValues;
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
  languageSelect.addEventListener("change", translatePage);

  document.querySelector("#download-csv").addEventListener("click", () => {
    const text = copy();
    const revenue = readValue(controls.revenue);
    const orderValue = readValue(controls.orderValue);
    const leadRate = readValue(controls.leadRate);
    const prospectRate = readValue(controls.prospectRate);
    const churnRate = readValue(controls.churnRate);
    const variableCost = readValue(controls.variableCost);
    const fixedCost = readValue(controls.fixedCost);
    const startingCost = readValue(controls.startingCost);
    if ([revenue, orderValue, leadRate, prospectRate, churnRate, variableCost, fixedCost, startingCost].some((value) => value === null)) {
      document.querySelector("#export-status").textContent = text.exportInvalid;
      return;
    }

    const clients = revenue / orderValue;
    const leads = (clients * 100) / leadRate;
    const prospects = (leads * 100) / prospectRate;
    const expenses = clients * variableCost + fixedCost * Number(periodCount.value) + startingCost;
    const rows = [
      text.csvHeaders,
      [text.csvLabels.revenue, revenue],
      [text.csvLabels.currency, currency.value],
      [text.csvLabels.orderValue, orderValue],
      [text.csvLabels.leadRate, leadRate],
      [text.csvLabels.prospectRate, prospectRate],
      [text.csvLabels.churnRate, churnRate],
      [text.csvLabels.variableCost, variableCost],
      [text.csvLabels.fixedCost, fixedCost],
      [text.csvLabels.startingCost, startingCost],
      [text.csvLabels.clients, clients],
      [text.csvLabels.leads, leads],
      [text.csvLabels.prospects, prospects],
      [text.csvLabels.expenses, expenses],
      [text.csvLabels.profit, revenue - expenses],
    ];
    const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "campaign-results.csv";
    link.click();
    URL.revokeObjectURL(url);
    document.querySelector("#export-status").textContent = text.csvDownloaded;
  });

  function csvCell(value) {
    const text = String(value);
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }

  document.querySelector("#load-csv").addEventListener("click", () => {
    document.querySelector("#csv-file").click();
  });

  document.querySelector("#csv-file").addEventListener("change", async (event) => {
    const text = copy();
    const fileInput = event.currentTarget;
    const file = fileInput.files[0];
    if (!file) return;
    try {
      const rows = parseCsv(await file.text());
      const imported = Object.fromEntries(rows.slice(1).map(([name, value]) => [name.trim().toLowerCase(), value.trim()]));
      const mappings = [
        ["revenue", "revenue"],
        ["orderValue", "orderValue"],
        ["leadRate", "leadRate"],
        ["prospectRate", "prospectRate"],
      ];
      const parsed = mappings.map(([label, key]) => {
        const value = Number(getImportedValue(imported, label));
        if (!Number.isFinite(value) || value <= 0) {
          throw new Error(text.csvMissing(text.csvLabels[label]));
        }
        return [key, value];
      });
      const optionalMappings = [
        ["churnRate", "churnRate"],
        ["variableCost", "variableCost"],
        ["fixedCost", "fixedCost"],
        ["startingCost", "startingCost"],
      ];
      for (const [label, key] of optionalMappings) {
        const importedValue = getImportedValue(imported, label);
        if (importedValue === undefined) continue;
        const value = Number(importedValue);
        if (!Number.isFinite(value) || value < 0) {
          throw new Error(text.csvInvalid(text.csvLabels[label]));
        }
        parsed.push([key, value]);
      }
      const importedCurrency = getImportedValue(imported, "currency");
      if (importedCurrency !== undefined && !Array.from(currency.options).some((option) => option.value === importedCurrency)) {
        throw new Error(text.csvInvalid(text.csvLabels.currency));
      }

      for (const [key, value] of parsed) {
        setControlValue(key, value);
      }
      if (importedCurrency !== undefined) currency.value = importedCurrency;
      update();
      document.querySelector("#import-status").textContent = text.csvLoaded;
    } catch (error) {
      document.querySelector("#import-status").textContent = error.message;
    } finally {
      fileInput.value = "";
    }
  });

  function getImportedValue(imported, key) {
    for (const label of csvLabelAliases[key]) {
      if (imported[label.toLowerCase()] !== undefined) return imported[label.toLowerCase()];
    }
    return undefined;
  }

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

    if (quoted) throw new Error(copy().csvUnclosedQuote);
    row.push(cell);
    if (row.some((value) => value.length > 0)) rows.push(row);
    if (rows.length < 2) throw new Error(copy().csvNeedsRows);
    if (rows.some((item) => item.length !== rows[0].length)) throw new Error(copy().csvColumnMismatch);
    return rows;
  }

  translatePage();
})();