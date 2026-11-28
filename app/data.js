// China in Figures — verified dataset.
// Every figure below comes from the World Bank, World Development Indicators
// (api.worldbank.org, country CHN), fetched and checked in this session on
// 2026-11-28. Cross-checked against Destatis international statistics and
// independent World Bank mirrors: GDP 2024 $18,729,668,435,848 and population
// 2024 1,408,975,000 match exactly. Nothing here is invented or estimated by
// this site; values are shown as published, rounded only for display.

export const SITE = {
  name: 'China in Figures',
  chineseName: '中国数据',
  tagline: 'A national statistics explorer for China, 2015–2024',
  country: 'China',
  countryCode: 'CHN',
  sourceName: 'World Bank, World Development Indicators',
  sourceShort: 'World Bank WDI',
  retrieved: '2026-11-28',
  coverage: '2015–2024',
};

export const CATEGORIES = [
  { id: 'people', name: 'People', blurb: 'How many people live in China, how long they live, and how many children they have.' },
  { id: 'economy', name: 'Economy', blurb: 'The size of the economy, how fast it grows, and what it is made of.' },
  { id: 'prices', name: 'Prices & jobs', blurb: 'What prices do, and how many people are out of work.' },
  { id: 'trade', name: 'Trade', blurb: 'What China sells to the world, buys from it, and the balance left over.' },
];

// Each indicator: id, name, category, unit, series [year, value], wbCode,
// and a one-line note on what the number means.
export const INDICATORS = [
  {
    id: 'population',
    name: 'Population',
    category: 'people',
    unit: 'people',
    wbCode: 'SP.POP.TOTL',
    note: 'Total population, mid-year estimate. Peaked in 2021 and has fallen every year since.',
    series: [[2015, 1379860000], [2016, 1387790000], [2017, 1396215000], [2018, 1402760000], [2019, 1407745000], [2020, 1411100000], [2021, 1412360000], [2022, 1412175000], [2023, 1410710000], [2024, 1408975000]],
  },
  {
    id: 'life-expectancy',
    name: 'Life expectancy at birth',
    category: 'people',
    unit: 'years',
    wbCode: 'SP.DYN.LE00.IN',
    note: 'How long a newborn would live on average if death rates stayed as they are.',
    series: [[2015, 76.97], [2016, 77.21], [2017, 77.23], [2018, 77.71], [2019, 77.94], [2020, 78.02], [2021, 78.12], [2022, 78.2], [2023, 77.95], [2024, 78.02]],
  },
  {
    id: 'fertility',
    name: 'Fertility rate',
    category: 'people',
    unit: 'births per woman',
    wbCode: 'SP.DYN.TFRT.IN',
    note: 'Children a woman would have on average over her life. Below 2.1 the population shrinks without immigration.',
    series: [[2015, 1.67], [2016, 1.77], [2017, 1.79], [2018, 1.54], [2019, 1.5], [2020, 1.24], [2021, 1.12], [2022, 1.03], [2023, 1.0], [2024, 1.01]],
  },
  {
    id: 'gdp',
    name: 'GDP',
    category: 'economy',
    unit: 'current US$',
    wbCode: 'NY.GDP.MKTP.CD',
    note: 'Gross domestic product in current US dollars — the value of everything produced in a year. The world’s second-largest economy.',
    series: [[2015, 11280814787469], [2016, 11456024084962], [2017, 12537559062283], [2018, 14147765772964], [2019, 14560167101283], [2020, 14996414166715], [2021, 18201698719564], [2022, 18316765021690], [2023, 18270356654533], [2024, 18729668435848]],
  },
  {
    id: 'gdp-growth',
    name: 'GDP growth',
    category: 'economy',
    unit: '% per year',
    wbCode: 'NY.GDP.MKTP.KD.ZG',
    note: 'Annual growth of GDP in constant prices. The 2020 dip is the COVID-19 year; 2021 is the rebound.',
    series: [[2015, 6.98], [2016, 6.77], [2017, 6.89], [2018, 6.76], [2019, 6.07], [2020, 2.34], [2021, 8.57], [2022, 3.13], [2023, 5.42], [2024, 4.96]],
  },
  {
    id: 'gdp-per-capita',
    name: 'GDP per capita',
    category: 'economy',
    unit: 'current US$',
    wbCode: 'NY.GDP.PCAP.CD',
    note: 'GDP divided by population — output per person, in current US dollars.',
    series: [[2015, 8175.33], [2016, 8254.87], [2017, 8979.68], [2018, 10085.66], [2019, 10342.9], [2020, 10627.46], [2021, 12887.44], [2022, 12970.61], [2023, 12951.18], [2024, 13293.12]],
  },
  {
    id: 'agriculture-share',
    name: 'Agriculture, value added',
    category: 'economy',
    unit: '% of GDP',
    wbCode: 'NV.AGR.TOTL.ZS',
    note: 'Share of GDP from agriculture, forestry and fishing.',
    series: [[2015, 8.22], [2016, 7.9], [2017, 7.33], [2018, 6.92], [2019, 7.01], [2020, 7.54], [2021, 7.09], [2022, 7.15], [2023, 6.89], [2024, 6.8]],
  },
  {
    id: 'industry-share',
    name: 'Industry, value added',
    category: 'economy',
    unit: '% of GDP',
    wbCode: 'NV.IND.TOTL.ZS',
    note: 'Share of GDP from industry, including construction and manufacturing.',
    series: [[2015, 40.05], [2016, 38.81], [2017, 39.13], [2018, 38.98], [2019, 37.76], [2020, 36.91], [2021, 38.09], [2022, 37.89], [2023, 36.77], [2024, 36.37]],
  },
  {
    id: 'services-share',
    name: 'Services, value added',
    category: 'economy',
    unit: '% of GDP',
    wbCode: 'NV.SRV.TOTL.ZS',
    note: 'Share of GDP from services — the largest part of the economy since 2013.',
    series: [[2015, 51.73], [2016, 53.29], [2017, 53.54], [2018, 54.11], [2019, 55.23], [2020, 55.55], [2021, 54.82], [2022, 54.96], [2023, 56.34], [2024, 56.83]],
  },
  {
    id: 'inflation',
    name: 'Inflation, consumer prices',
    category: 'prices',
    unit: '% per year',
    wbCode: 'FP.CPI.TOTL.ZG',
    note: 'How much consumer prices rose in a year. Near zero in 2023–2024 — prices were almost flat.',
    series: [[2015, 1.44], [2016, 2.0], [2017, 1.59], [2018, 2.07], [2019, 2.9], [2020, 2.42], [2021, 0.98], [2022, 1.97], [2023, 0.23], [2024, 0.22]],
  },
  {
    id: 'unemployment',
    name: 'Unemployment rate',
    category: 'prices',
    unit: '% of labour force',
    wbCode: 'SL.UEM.TOTL.ZS',
    note: 'Modelled ILO estimate: the share of the labour force without work but available for and seeking it.',
    series: [[2015, 4.65], [2016, 4.56], [2017, 4.47], [2018, 4.31], [2019, 4.56], [2020, 5.0], [2021, 4.55], [2022, 4.98], [2023, 4.67], [2024, 4.59]],
  },
  {
    id: 'exports',
    name: 'Exports of goods and services',
    category: 'trade',
    unit: '% of GDP',
    wbCode: 'NE.EXP.GNFS.ZS',
    note: 'What China sells to the rest of the world, as a share of GDP.',
    series: [[2015, 20.94], [2016, 19.2], [2017, 19.34], [2018, 18.77], [2019, 18.14], [2020, 18.27], [2021, 19.44], [2022, 20.23], [2023, 19.4], [2024, 20.44]],
  },
  {
    id: 'imports',
    name: 'Imports of goods and services',
    category: 'trade',
    unit: '% of GDP',
    wbCode: 'NE.IMP.GNFS.ZS',
    note: 'What China buys from the rest of the world, as a share of GDP.',
    series: [[2015, 17.76], [2016, 16.97], [2017, 17.62], [2018, 18.12], [2019, 17.31], [2020, 16.07], [2021, 17.21], [2022, 17.28], [2023, 17.34], [2024, 17.51]],
  },
  {
    id: 'current-account',
    name: 'Current account balance',
    category: 'trade',
    unit: 'current US$',
    wbCode: 'BN.CAB.XOKA.CD',
    note: 'The balance of trade in goods and services plus income flows. Positive means China earned more abroad than it spent.',
    series: [[2015, 293022317036], [2016, 191337035942], [2017, 188676126121], [2018, 24130909184], [2019, 90267369315], [2020, 223715895433], [2021, 297407494181], [2022, 404141947757], [2023, 257029393582], [2024, 462283038233]],
  },
];

export function indicatorById(id) {
  return INDICATORS.find((item) => item.id === id) || null;
}

export function latestOf(indicator) {
  return indicator.series[indicator.series.length - 1];
}

export function previousOf(indicator) {
  return indicator.series[indicator.series.length - 2];
}

// Change from the previous year, in the series' own units.
export function yearChange(indicator) {
  const [year, value] = latestOf(indicator);
  const [, prev] = previousOf(indicator);
  return { year, value, prev, delta: value - prev };
}
