require('dotenv').config();
const express = require('express');
const path = require('path');
const QRCode = require('qrcode');
const { UAParser } = require('ua-parser-js');
const db = require('./db');
const { renderLandingPage, renderAdminPage } = require('./views');

const app = express();
const PORT = process.env.PORT || 3000;

const PDF_PATH = path.join(__dirname, 'AI_Notes_TakeHome_Kanan_Students.pdf');
const PDF_DOWNLOAD_NAME = 'AI_Notes_TakeHome_Kanan_Students.pdf';

const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'changeme';

app.set('trust proxy', true);

function requireAdminAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, encoded] = header.split(' ');
  if (scheme === 'Basic' && encoded) {
    const [user, pass] = Buffer.from(encoded, 'base64').toString('utf-8').split(':');
    if (user === ADMIN_USER && pass === ADMIN_PASSWORD) {
      return next();
    }
  }
  res.set('WWW-Authenticate', 'Basic realm="Admin dashboard"');
  return res.status(401).send('Authentication required.');
}

function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.send(renderLandingPage());
});

app.get(
  '/download',
  asyncHandler(async (req, res) => {
    const uaString = req.headers['user-agent'] || '';
    const { browser, os, device } = new UAParser(uaString).getResult();

    await db.logDownload({
      browser: browser.name,
      os: os.name,
      deviceType: device.type || 'desktop',
      userAgent: uaString,
    });

    res.download(PDF_PATH, PDF_DOWNLOAD_NAME, (err) => {
      if (err && !res.headersSent) {
        res.status(500).send('Could not download the file. Please try again.');
      }
    });
  })
);

app.get('/qr.png', async (req, res) => {
  const downloadUrl = `${req.protocol}://${req.get('host')}/download`;
  try {
    const png = await QRCode.toBuffer(downloadUrl, {
      width: 440,
      margin: 2,
      color: { dark: '#0b0b0b', light: '#ffffff' },
    });
    res.set('Content-Type', 'image/png');
    res.set('Cache-Control', 'no-store');
    res.send(png);
  } catch (err) {
    res.status(500).send('Could not generate QR code.');
  }
});

app.get(
  '/admin',
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const [total, today, recent, daily] = await Promise.all([
      db.getTotalCount(),
      db.getTodayCount(),
      db.getRecent(100),
      db.getDailyCounts(14),
    ]);
    res.send(renderAdminPage({ total, today, recent, daily }));
  })
);

app.get(
  '/admin/stats.json',
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const [total, today, recent, daily] = await Promise.all([
      db.getTotalCount(),
      db.getTodayCount(),
      db.getRecent(100),
      db.getDailyCounts(14),
    ]);
    res.json({ total, today, recent, daily });
  })
);

app.use((err, req, res, next) => {
  console.error(err);
  if (!res.headersSent) {
    res.status(500).send('Something went wrong talking to the database.');
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log(`Landing page:  http://localhost:${PORT}/`);
  console.log(`Download link: http://localhost:${PORT}/download`);
  console.log(`Admin page:    http://localhost:${PORT}/admin`);
});
