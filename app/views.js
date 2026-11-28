// Pages and routing for China in Figures. Hash routing, no framework:
// #/ overview, #/indicators explorer, #/indicator/<id> detail, #/sources.
import { SITE, CATEGORIES, INDICATORS, indicatorById, latestOf, yearChange } from './data.js';
import { drawLineChart, drawBarChart } from './charts.js';

const page = document.getElementById('page');

// ---- formatting -----------------------------------------------------------

export function formatBig(value, unit) {
  if (unit === 'current US$') {
    if (value >= 1e12) return '$' + (value / 1e12).toFixed(2) + ' trillion';
    if (value >= 1e9) return '$' + (value / 1e9).toFixed(1) + ' billion';
    if (value >= 1e6) return '$' + (value / 1e6).toFixed(1) + ' million';
    return '$' + Math.round(value).toLocaleString('en-US');
  }
  if (unit === 'people') {
    if (value >= 1e9) return (value / 1e9).toFixed(2) + ' billion';
    return Math.round(value).toLocaleString('en-US');
  }
  if (unit === '% per year' || unit === '% of labour force' || unit === '% of GDP') {
    return value.toFixed(2).replace(/\.?0+$/, '') + '%';
  }
  if (unit === 'years') return value.toFixed(2).replace(/\.?0+$/, '') + ' years';
  if (unit === 'births per woman') return value.toFixed(2);
  return String(value);
}

function formatTick(value, unit) {
  if (unit === 'current US$') {
    if (value >= 1e12) return '$' + (value / 1e12).toFixed(0) + 'T';
    if (value >= 1e9) return '$' + (value / 1e9).toFixed(0) + 'B';
    return '$' + Math.round(value).toLocaleString('en-US');
  }
  if (unit === 'people') return (value / 1e9).toFixed(1) + 'B';
  if (unit === '% per year' || unit === '% of labour force' || unit === '% of GDP') return value.toFixed(0) + '%';
  return String(Math.round(value * 100) / 100);
}

function deltaText(indicator) {
  const change = yearChange(indicator);
  const sign = change.delta > 0 ? '+' : change.delta < 0 ? '−' : '';
  const abs = Math.abs(change.delta);
  if (indicator.unit === 'current US$') {
    const shown = abs >= 1e12 ? '$' + (abs / 1e12).toFixed(2) + 'T' : '$' + (abs / 1e9).toFixed(0) + 'B';
    return sign + shown + ' vs ' + (change.year - 1);
  }
  if (indicator.unit === 'people') return sign + (abs / 1e6).toFixed(1) + 'm vs ' + (change.year - 1);
  if (indicator.unit === 'years') return sign + abs.toFixed(2).replace(/\.?0+$/, '') + ' years vs ' + (change.year - 1);
  if (indicator.unit === 'births per woman') return sign + abs.toFixed(2) + ' vs ' + (change.year - 1);
  return sign + abs.toFixed(2).replace(/\.?0+$/, '') + ' pts vs ' + (change.year - 1);
}

function categoryName(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.name : id;
}

function sourceLine(indicator) {
  return 'Source: ' + SITE.sourceName + ' · indicator ' + indicator.wbCode + ' · retrieved ' + SITE.retrieved;
}

// ---- shared bits ----------------------------------------------------------

function kpiCard(indicator) {
  const [year, value] = latestOf(indicator);
  return (
    '<a class="kpi" href="#/indicator/' + indicator.id + '">' +
    '<span class="kpi-label">' + indicator.name + '</span>' +
    '<span class="kpi-value">' + formatBig(value, indicator.unit) + '</span>' +
    '<span class="kpi-meta">' + year + ' · ' + deltaText(indicator) + '</span>' +
    '</a>'
  );
}

function chartCard(indicator, height) {
  return (
    '<section class="chart-card">' +
    '<h3><a href="#/indicator/' + indicator.id + '">' + indicator.name + '</a></h3>' +
    '<p class="chart-sub">' + indicator.unit + ' · ' + indicator.series[0][0] + '–' + latestOf(indicator)[0] + '</p>' +
    '<canvas class="chart" data-indicator="' + indicator.id + '" style="height:' + height + 'px"></canvas>' +
    '<p class="fine">' + sourceLine(indicator) + '</p>' +
    '</section>'
  );
}

function drawChartsIn(root) {
  root.querySelectorAll('canvas.chart').forEach((canvas) => {
    const indicator = indicatorById(canvas.dataset.indicator);
    if (indicator) {
      drawLineChart(canvas, indicator.series, {
        formatTick: (v) => formatTick(v, indicator.unit),
        formatCallout: (v) => formatBig(v, indicator.unit),
      });
    }
  });
}

// ---- pages ----------------------------------------------------------------

function overviewPage() {
  const featured = ['gdp', 'population', 'gdp-growth', 'inflation', 'unemployment', 'life-expectancy']
    .map(indicatorById);
  const structure = ['agriculture-share', 'industry-share', 'services-share'].map(indicatorById);
  const structureItems = structure.map((item) => ({
    label: item.name.replace(', value added', ''),
    value: latestOf(item)[1],
  }));

  page.innerHTML =
    '<section class="hero">' +
    '<p class="eyebrow">' + SITE.country + ' · ' + SITE.coverage + ' · ' + SITE.sourceShort + '</p>' +
    '<h1>' + SITE.name + ' <span class="cn">' + SITE.chineseName + '</span></h1>' +
    '<p class="lede">' + SITE.tagline + '. Population, output, prices, jobs and trade — every figure with its source and year, nothing guessed.</p>' +
    '</section>' +
    '<section class="kpi-grid">' + featured.map(kpiCard).join('') + '</section>' +
    '<section class="chart-row">' +
    chartCard(indicatorById('gdp'), 240) +
    chartCard(indicatorById('population'), 240) +
    '</section>' +
    '<section class="chart-card">' +
    '<h3>What the economy is made of, 2024</h3>' +
    '<p class="chart-sub">Share of GDP · services now more than half</p>' +
    '<canvas id="structure-chart" style="height:220px"></canvas>' +
    '<p class="fine">Source: ' + SITE.sourceName + ' · indicators NV.AGR.TOTL.ZS, NV.IND.TOTL.ZS, NV.SRV.TOTL.ZS · retrieved ' + SITE.retrieved + '</p>' +
    '</section>' +
    '<section class="cats">' +
    CATEGORIES.map((c) =>
      '<a class="cat-card" href="#/indicators?cat=' + c.id + '">' +
      '<strong>' + c.name + '</strong><span>' + c.blurb + '</span>' +
      '</a>',
    ).join('') +
    '</section>' +
    '<p class="fine center">All figures: ' + SITE.sourceName + ', retrieved ' + SITE.retrieved + '. ' +
    '<a href="#/sources">Sources &amp; methods</a></p>';

  drawChartsIn(page);
  const structureCanvas = document.getElementById('structure-chart');
  if (structureCanvas) {
    drawBarChart(structureCanvas, structureItems, {
      formatTick: (v) => v.toFixed(0) + '%',
      colors: ['#7a9b6d', '#b3402a', '#2f5d8a'],
    });
  }
}

let explorerState = { query: '', cat: 'all' };

function explorerPage() {
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  const catParam = params.get('cat');
  if (catParam && CATEGORIES.some((c) => c.id === catParam)) explorerState.cat = catParam;

  page.innerHTML =
    '<section class="page-head">' +
    '<h1>Explore the indicators</h1>' +
    '<p class="lede">Fourteen series from the World Bank, 2015–2024. Search by name, or filter by topic. Every row opens a chart and a full table.</p>' +
    '</section>' +
    '<div class="controls">' +
    '<input id="search" type="search" placeholder="Search indicators — try “GDP” or “prices”" aria-label="Search indicators" value="">' +
    '<div class="chips" id="chips">' +
    '<button data-cat="all">All</button>' +
    CATEGORIES.map((c) => '<button data-cat="' + c.id + '">' + c.name + '</button>').join('') +
    '</div>' +
    '</div>' +
    '<p class="result-count" id="count"></p>' +
    '<div class="indicator-list" id="list"></div>' +
    '<p class="fine">All figures: ' + SITE.sourceName + ', retrieved ' + SITE.retrieved + '.</p>';

  const search = document.getElementById('search');
  const chips = document.getElementById('chips');
  search.value = explorerState.query;

  function renderList() {
    const query = explorerState.query.trim().toLowerCase();
    const rows = INDICATORS.filter((item) => {
      const inCat = explorerState.cat === 'all' || item.category === explorerState.cat;
      const inQuery = !query || item.name.toLowerCase().includes(query) || item.note.toLowerCase().includes(query);
      return inCat && inQuery;
    });
    document.getElementById('count').textContent = rows.length + ' of ' + INDICATORS.length + ' indicators';
    document.getElementById('list').innerHTML = rows.map((item) => {
      const [year, value] = latestOf(item);
      return (
        '<a class="indicator-row" href="#/indicator/' + item.id + '">' +
        '<span class="row-main"><strong>' + item.name + '</strong>' +
        '<span class="row-note">' + categoryName(item.category) + ' · ' + item.unit + '</span></span>' +
        '<span class="row-value">' + formatBig(value, item.unit) + '<span class="row-year">' + year + '</span></span>' +
        '</a>'
      );
    }).join('') || '<p class="empty">No indicator matches that search. Try a different word, or clear the filter.</p>';
    chips.querySelectorAll('button').forEach((button) => {
      button.classList.toggle('active', button.dataset.cat === explorerState.cat);
    });
  }

  search.addEventListener('input', () => {
    explorerState.query = search.value;
    renderList();
  });
  chips.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    explorerState.cat = button.dataset.cat;
    renderList();
  });
  renderList();
}

function detailPage(id) {
  const indicator = indicatorById(id);
  if (!indicator) {
    page.innerHTML = '<section class="page-head"><h1>Indicator not found</h1><p class="lede">That indicator does not exist. <a href="#/indicators">Browse all indicators</a>.</p></section>';
    return;
  }
  const [year, value] = latestOf(indicator);
  const change = yearChange(indicator);
  const index = INDICATORS.indexOf(indicator);
  const prev = INDICATORS[(index - 1 + INDICATORS.length) % INDICATORS.length];
  const next = INDICATORS[(index + 1) % INDICATORS.length];

  page.innerHTML =
    '<section class="page-head">' +
    '<p class="eyebrow"><a href="#/indicators">' + categoryName(indicator.category) + '</a> · ' + indicator.unit + '</p>' +
    '<h1>' + indicator.name + '</h1>' +
    '<p class="lede">' + indicator.note + '</p>' +
    '</section>' +
    '<div class="big-value"><span class="big-number">' + formatBig(value, indicator.unit) + '</span>' +
    '<span class="big-meta">' + year + ' · ' + deltaText(indicator) + ' · previous year ' + formatBig(change.prev, indicator.unit) + '</span></div>' +
    '<section class="chart-card">' +
    '<h3>' + indicator.name + ', ' + indicator.series[0][0] + '–' + year + '</h3>' +
    '<p class="chart-sub">' + indicator.unit + ' · axis starts at zero</p>' +
    '<canvas class="chart" data-indicator="' + indicator.id + '" style="height:280px"></canvas>' +
    '</section>' +
    '<section class="table-card"><h3>Year by year</h3>' +
    '<table><thead><tr><th>Year</th><th>' + indicator.name + ' (' + indicator.unit + ')</th></tr></thead><tbody>' +
    indicator.series.map(([y, v]) => '<tr><td>' + y + '</td><td>' + formatBig(v, indicator.unit) + '</td></tr>').join('') +
    '</tbody></table></section>' +
    '<p class="fine">' + sourceLine(indicator) + '. Figures as published; display rounding only.</p>' +
    '<nav class="prev-next">' +
    '<a href="#/indicator/' + prev.id + '">← ' + prev.name + '</a>' +
    '<a href="#/indicator/' + next.id + '">' + next.name + ' →</a>' +
    '</nav>';

  drawChartsIn(page);
}

function sourcesPage() {
  page.innerHTML =
    '<section class="page-head">' +
    '<h1>Sources &amp; methods</h1>' +
    '<p class="lede">Where every number comes from, and what it means. Nothing on this site is estimated by us.</p>' +
    '</section>' +
    '<section class="table-card"><h3>Every series</h3>' +
    '<table><thead><tr><th>Indicator</th><th>World Bank code</th><th>Latest</th></tr></thead><tbody>' +
    INDICATORS.map((item) => {
      const [year, value] = latestOf(item);
      return '<tr><td><a href="#/indicator/' + item.id + '">' + item.name + '</a></td><td><code>' + item.wbCode + '</code></td><td>' + year + ': ' + formatBig(value, item.unit) + '</td></tr>';
    }).join('') +
    '</tbody></table></section>' +
    '<section class="notes"><h3>How to read this site</h3>' +
    '<ul>' +
    '<li>All figures come from the ' + SITE.sourceName + ', country China (CHN), retrieved ' + SITE.retrieved + '. Cross-checked against Destatis international statistics for GDP and population, 2024.</li>' +
    '<li>Money is in current US dollars unless stated; percentages are shares or annual rates as labelled. Display values are rounded; the underlying series keep full precision.</li>' +
    '<li>Unemployment is a modelled ILO estimate, not a headcount from a survey.</li>' +
    '<li>Charts start their value axis at zero for level series, so a slope is never exaggerated by a cut-off axis.</li>' +
    '<li>Coverage is 2015–2024, the latest ten complete years in the World Bank release at the time of retrieval.</li>' +
    '</ul></section>' +
    '<section class="notes"><h3>About this site</h3>' +
    '<p>' + SITE.name + ' is an original statistics explorer built for the make.fun “best national statistics site” bounty. It runs entirely from its own files — no network requests, no tracking, no accounts.</p></section>';
}

// ---- router ----------------------------------------------------------------

function route() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path] = raw.split('?');
  document.querySelectorAll('nav a').forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active',
      href === '#' + path || (href === '#/' && path === '/') || (href === '#/indicators' && path.startsWith('/indicator')));
  });
  if (path === '/' || path === '') overviewPage();
  else if (path === '/indicators') explorerPage();
  else if (path.startsWith('/indicator/')) detailPage(path.split('/')[2]);
  else if (path === '/sources') sourcesPage();
  else overviewPage();
  window.scrollTo(0, 0);
}

export function init() {
  window.addEventListener('hashchange', route);
  route();
}
