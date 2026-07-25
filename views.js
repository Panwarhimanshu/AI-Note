const KANAN_LOGO_URL = 'https://assets.kanan.co/website_v6/images/logo/kanan-logo.svg?w=256&q=75';

const BRAND_STYLES = `
  :root {
    color-scheme: light;
    --surface-1:      #fcfcfb;
    --page-plane:     #f4f6fb;
    --text-primary:   #0b0b0b;
    --text-secondary: #52514e;
    --muted:          #898781;
    --gridline:       #e1e0d9;
    --baseline:       #c3c2b7;
    --border:         rgba(11,11,11,0.10);
    --series-1:       #2a55a3;
    --series-1-strong:#1c3f7a;
    --brand-green:    #00a859;
    --brand-gold-1:   #dc9617;
    --brand-gold-2:   #ffcf25;
    --hero-from:      #14264d;
    --hero-to:        #2a55a3;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    background: var(--page-plane);
    color: var(--text-primary);
  }
  .hero {
    background: linear-gradient(135deg, var(--hero-from), var(--hero-to));
    padding: 22px 20px;
    text-align: center;
  }
  .hero.hero-large { padding: 40px 20px 52px; }
  .hero-brand-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
  }
  .hero-title {
    color: #fff;
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 0.01em;
  }
  .hero-large .hero-brand-row { margin-bottom: 26px; }
  .hero-headline {
    color: #fff;
    font-size: 30px;
    font-weight: 700;
    margin: 0 0 12px;
    line-height: 1.25;
  }
  .hero-sub {
    color: rgba(255,255,255,0.82);
    max-width: 520px;
    margin: 0 auto;
    line-height: 1.5;
  }
  .hero-accent {
    width: 56px;
    height: 4px;
    margin: 20px auto 0;
    border-radius: 2px;
    background: linear-gradient(90deg, var(--brand-gold-1), var(--brand-gold-2));
  }
  .page {
    max-width: 880px;
    margin: 0 auto;
    padding: 32px 20px 64px;
  }
  .brand-logo-chip {
    display: inline-flex;
    align-items: center;
    background: #ffffff;
    padding: 8px 14px;
    border-radius: 8px;
  }
  .brand-logo-chip img { height: 30px; width: auto; display: block; }
  .hero-large .brand-logo-chip img { height: 46px; }
  .card {
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 28px;
    margin-bottom: 20px;
  }
  h1 { font-size: 26px; margin: 0 0 8px; }
  h2 { font-size: 17px; margin: 0 0 16px; color: var(--text-primary); }
  p { line-height: 1.5; color: var(--text-secondary); }
  .muted { color: var(--muted); font-size: 13px; }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--series-1);
    color: #fff;
    text-decoration: none;
    font-weight: 600;
    font-size: 15px;
    padding: 13px 22px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
  }
  .btn:hover { background: var(--series-1-strong); }
  .qr-wrap {
    display: flex;
    justify-content: center;
    padding: 20px;
    background: #fff;
    border-radius: 12px;
    margin: 20px 0;
    border: 1px solid var(--border);
  }
  .qr-wrap img { width: 220px; height: 220px; display: block; }
  .stats-row { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 20px; }
  .stat-tile {
    flex: 1;
    min-width: 160px;
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-top: 3px solid var(--stat-accent, var(--series-1));
    border-radius: 12px 12px 16px 16px;
    padding: 20px 22px;
  }
  .stat-tile.accent-green { --stat-accent: var(--brand-green); }
  .stat-value {
    font-size: 34px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    line-height: 1.1;
  }
  .stat-label { color: var(--text-secondary); font-size: 13px; margin-top: 6px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td {
    text-align: left;
    padding: 9px 10px;
    border-bottom: 1px solid var(--gridline);
    font-variant-numeric: tabular-nums;
  }
  th { color: var(--muted); font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; }
  td { color: var(--text-secondary); }
  .table-wrap { overflow-x: auto; }
  .chart-wrap { position: relative; overflow-x: auto; }
  .chart { width: 100%; height: auto; display: block; min-width: 480px; }
  .bar { fill: var(--series-1); }
  .bar-group:hover .bar { fill: var(--series-1-strong); }
  .bar-value { fill: var(--text-secondary); font-size: 11px; font-variant-numeric: tabular-nums; }
  .bar-day { fill: var(--muted); font-size: 10px; }
  .baseline { stroke: var(--baseline); stroke-width: 1; }
  .tooltip {
    position: fixed;
    pointer-events: none;
    background: var(--text-primary);
    color: var(--surface-1);
    font-size: 12px;
    font-weight: 600;
    padding: 5px 9px;
    border-radius: 6px;
    opacity: 0;
    transition: opacity 0.1s ease;
    z-index: 10;
    white-space: nowrap;
  }
  footer { margin-top: 32px; text-align: center; }
`;

function pageShell({ title, hero, body }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <style>${BRAND_STYLES}</style>
</head>
<body>
  ${hero}
  <div class="page">
    ${body}
  </div>
</body>
</html>`;
}

function renderLandingPage() {
  const hero = `
    <div class="hero hero-large">
      <div class="hero-brand-row">
        <div class="brand-logo-chip"><img src="${KANAN_LOGO_URL}" alt="Kanan.co - Let's Grow Globally" /></div>
      </div>
      <h1 class="hero-headline">AI Tools &amp; Your Global Career</h1>
      <p class="hero-sub">Take-home notes from the Pre-Departure Session. Scan the QR code with your phone camera, or tap the button below, to get your PDF.</p>
      <div class="hero-accent"></div>
    </div>
  `;
  const body = `
    <div class="card" style="text-align:center; margin-top:-32px;">
      <div class="qr-wrap">
        <img src="/qr.png" alt="QR code to download the PDF" />
      </div>
      <a class="btn" href="/download">Download PDF</a>
    </div>
  `;
  return pageShell({ title: 'AI Tools & Your Global Career — Kanan.co', hero, body });
}

function renderDailyChart(daily) {
  if (!daily || daily.length === 0) {
    return '<p class="muted">No downloads yet — once students start scanning, daily counts will appear here.</p>';
  }
  const width = 720;
  const height = 240;
  const padding = { top: 26, right: 12, bottom: 34, left: 12 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const maxCount = Math.max(...daily.map((d) => d.count), 1);
  const n = daily.length;
  const gap = 6;
  const barWidth = (plotWidth - gap * (n - 1)) / n;

  const bars = daily
    .map((d, i) => {
      const x = padding.left + i * (barWidth + gap);
      const barHeight = (d.count / maxCount) * plotHeight;
      const y = padding.top + (plotHeight - barHeight);
      const label = new Date(`${d.day}T00:00:00`).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      return `
        <g class="bar-group" data-day="${label}" data-count="${d.count}">
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${Math.max(barHeight, 1).toFixed(1)}" rx="4" ry="4" class="bar" />
          ${d.count > 0 ? `<text x="${(x + barWidth / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" class="bar-value" text-anchor="middle">${d.count}</text>` : ''}
          <text x="${(x + barWidth / 2).toFixed(1)}" y="${height - 12}" class="bar-day" text-anchor="middle">${label}</text>
        </g>
      `;
    })
    .join('');

  return `
    <div class="chart-wrap">
      <svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Downloads per day, last ${n} days">
        <line x1="${padding.left}" y1="${padding.top + plotHeight}" x2="${width - padding.right}" y2="${padding.top + plotHeight}" class="baseline" />
        ${bars}
      </svg>
      <div class="tooltip" id="chart-tooltip"></div>
    </div>
    <script>
      (function () {
        var groups = document.querySelectorAll('.bar-group');
        var tooltip = document.getElementById('chart-tooltip');
        groups.forEach(function (g) {
          g.addEventListener('mousemove', function (e) {
            var count = g.dataset.count;
            tooltip.textContent = g.dataset.day + ': ' + count + (count === '1' ? ' download' : ' downloads');
            tooltip.style.left = (e.clientX + 12) + 'px';
            tooltip.style.top = (e.clientY - 28) + 'px';
            tooltip.style.opacity = '1';
          });
          g.addEventListener('mouseleave', function () {
            tooltip.style.opacity = '0';
          });
        });
      })();
    </script>
  `;
}

function renderRecentTable(recent) {
  if (!recent || recent.length === 0) {
    return '<p class="muted">No downloads logged yet.</p>';
  }
  const rows = recent
    .map((r) => {
      const when = new Date(r.downloaded_at).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
      return `<tr><td>${when}</td><td>${escapeHtml(r.device_type || 'desktop')}</td><td>${escapeHtml(r.os || 'Unknown')}</td><td>${escapeHtml(r.browser || 'Unknown')}</td></tr>`;
    })
    .join('');
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Time</th><th>Device</th><th>OS</th><th>Browser</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function renderAdminPage({ total, today, recent, daily }) {
  const hero = `
    <div class="hero">
      <div class="hero-brand-row">
        <div class="brand-logo-chip"><img src="${KANAN_LOGO_URL}" alt="Kanan.co - Let's Grow Globally" /></div>
        <span class="hero-title">Download dashboard</span>
      </div>
    </div>
  `;
  const body = `
    <p class="muted" style="margin-top:0;">AI Tools &amp; Your Global Career — student PDF</p>

    <div class="stats-row">
      <div class="stat-tile">
        <div class="stat-value">${total}</div>
        <div class="stat-label">Total downloads</div>
      </div>
      <div class="stat-tile accent-green">
        <div class="stat-value">${today}</div>
        <div class="stat-label">Downloads today</div>
      </div>
    </div>

    <div class="card">
      <h2>Downloads per day (last 14 days)</h2>
      ${renderDailyChart(daily)}
    </div>

    <div class="card">
      <h2>Recent downloads</h2>
      ${renderRecentTable(recent)}
    </div>

    <footer><span class="muted">kanan.co &mdash; Let's Grow Globally</span></footer>
  `;
  return pageShell({ title: 'Download dashboard — Kanan.co', hero, body });
}

module.exports = { renderLandingPage, renderAdminPage };
