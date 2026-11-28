// Canvas charts for China in Figures. No libraries: everything is drawn by
// hand so the site stays small and offline. Axes are honest — level series
// start at zero, and every axis is labelled with its unit.

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const stepRaw = span / count;
  const magnitude = Math.pow(10, Math.floor(Math.log10(stepRaw)));
  const norm = stepRaw / magnitude;
  const step = norm < 1.5 ? magnitude : norm < 3.5 ? 2 * magnitude : norm < 7.5 ? 5 * magnitude : 10 * magnitude;
  const start = Math.floor(min / step) * step;
  const ticks = [];
  for (let value = start; value <= max + step * 0.5; value += step) {
    ticks.push(value);
  }
  return { ticks, step };
}

// Draw a line chart of [year, value] pairs. opts: {formatTick, color, fill,
// zeroBased (default true), labelEvery}.
export function drawLineChart(canvas, series, opts = {}) {
  const { ctx, width, height } = setupCanvas(canvas);
  const color = opts.color || '#b3402a';
  const pad = { left: 62, right: 14, top: 14, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const values = series.map((point) => point[1]);
  const years = series.map((point) => point[0]);
  const minV = opts.zeroBased === false ? Math.min(...values) : 0;
  const maxV = Math.max(...values);
  const top = maxV + (maxV - minV) * 0.08;
  const bottom = minV - (maxV - minV) * 0.02;
  const xFor = (i) => pad.left + (i / (series.length - 1)) * plotW;
  const yFor = (v) => pad.top + (1 - (v - bottom) / (top - bottom)) * plotH;

  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textBaseline = 'middle';

  const { ticks } = niceTicks(bottom, top, 4);
  ticks.forEach((tick) => {
    const y = yFor(tick);
    ctx.strokeStyle = '#e4e0d8';
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillStyle = '#6b655c';
    ctx.textAlign = 'right';
    ctx.fillText(opts.formatTick ? opts.formatTick(tick) : String(tick), pad.left - 8, y);
  });

  // X labels: every year on wide plots, every other year when crowded.
  const step = series.length > 7 ? 2 : 1;
  ctx.fillStyle = '#6b655c';
  ctx.textAlign = 'center';
  for (let i = 0; i < series.length; i += step) {
    ctx.fillText(String(years[i]), xFor(i), height - 12);
  }

  // Area fill + line + dots.
  ctx.beginPath();
  series.forEach((point, i) => {
    const x = xFor(i);
    const y = yFor(point[1]);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.lineTo(xFor(series.length - 1), pad.top + plotH);
  ctx.lineTo(xFor(0), pad.top + plotH);
  ctx.closePath();
  ctx.fillStyle = color + '22';
  ctx.fill();

  series.forEach((point, i) => {
    ctx.beginPath();
    ctx.arc(xFor(i), yFor(point[1]), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fffdf8';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Latest value callout (precise; axis ticks may round).
  const last = series[series.length - 1];
  const callout = opts.formatCallout || opts.formatTick;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(callout ? callout(last[1]) : String(last[1]), pad.left + 4, pad.top + 10);
}

// Draw a vertical bar chart. items: [{label, value}]. opts: {formatTick, colors, zeroBased}.
export function drawBarChart(canvas, items, opts = {}) {
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { left: 52, right: 14, top: 26, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxV = Math.max(...items.map((item) => item.value)) * 1.1;
  const yFor = (v) => pad.top + (1 - v / maxV) * plotH;
  const slot = plotW / items.length;
  const barW = Math.min(64, slot * 0.55);

  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textBaseline = 'middle';

  const { ticks } = niceTicks(0, maxV, 4);
  ticks.forEach((tick) => {
    const y = yFor(tick);
    ctx.strokeStyle = '#e4e0d8';
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillStyle = '#6b655c';
    ctx.textAlign = 'right';
    ctx.fillText(opts.formatTick ? opts.formatTick(tick) : String(tick), pad.left - 8, y);
  });

  items.forEach((item, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = yFor(item.value);
    ctx.fillStyle = (opts.colors && opts.colors[i]) || '#b3402a';
    ctx.fillRect(x, y, barW, pad.top + plotH - y);
    ctx.fillStyle = '#2b2620';
    ctx.textAlign = 'center';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText(opts.formatTick ? opts.formatTick(item.value) : String(item.value), x + barW / 2, y - 12);
    ctx.fillStyle = '#6b655c';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(item.label, x + barW / 2, height - 12);
  });
}
