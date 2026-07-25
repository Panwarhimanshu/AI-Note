# AI Notes — Download Tracker

Serves `AI_Notes_TakeHome_Kanan_Students.pdf` behind a link that a QR code can
point to, and logs every download (timestamp + device/browser) to MongoDB
Atlas so you can see how many students actually downloaded it — the count
survives restarts and redeploys on any host, since it's not stored on local
disk.

## Routes

| Route | What it does |
|---|---|
| `/` | Landing page with the QR code and a manual "Download PDF" button |
| `/download` | Serves the PDF and logs one download record |
| `/qr.png` | A QR code PNG, generated on the fly, that always points at `<this domain>/download` |
| `/admin` | Password-protected dashboard: total downloads, today's count, a 14-day chart, and a recent-downloads table |
| `/admin/stats.json` | Same data as `/admin`, as JSON |
| `/health` | Health check for the hosting platform |

The QR code is generated dynamically from the request's own host, so whatever
domain you deploy to, `/qr.png` always encodes the right URL — no hardcoding.

## Run it locally

```bash
npm install
cp .env.example .env    # then set ADMIN_USER / ADMIN_PASSWORD and MONGODB_URI
npm start
```

`MONGODB_URI` must point at a real MongoDB Atlas (or any MongoDB) cluster —
the app stores downloads in the `ai_notes_tracker` database, `downloads`
collection, creating both automatically on first write.

> **Windows note:** if you get `querySrv ECONNREFUSED` on connect, it's a
> local DNS resolver issue (some networks/security software point Node's
> resolver at a stub that refuses SRV lookups even though normal DNS works
> fine). `db.js` already works around this by adding `8.8.8.8`/`1.1.1.1` as
> fallback resolvers — no action needed, but it's why that code is there.

Open `http://localhost:3000/` for the landing page, or
`http://localhost:3000/admin` for the dashboard (default login
`admin` / `changeme` unless you changed `.env`).

## Deploying so the QR code works from a phone

A QR code only works if it points at a URL reachable from a student's phone,
so this needs to run on a public host, not just your laptop. Two easy free
options:

### Option A — Render

1. Push this folder to a GitHub repo.
2. On [render.com](https://render.com), **New → Web Service**, connect the repo.
3. Build command: `npm install` — Start command: `npm start`.
4. Add environment variables `ADMIN_USER`, `ADMIN_PASSWORD`, and `MONGODB_URI`
   under the service's **Environment** tab (don't leave the admin defaults).
5. Deploy. Your site is now at `https://<your-service>.onrender.com`.
6. Visit `/qr.png` on that domain, screenshot or print it — it already points
   at the right `/download` URL.

### Option B — Railway

1. Push this folder to a GitHub repo.
2. On [railway.app](https://railway.app), **New Project → Deploy from GitHub repo**.
3. Set `ADMIN_USER`, `ADMIN_PASSWORD`, and `MONGODB_URI` as service variables.
4. Deploy. Railway gives you a public `*.up.railway.app` domain — visit
   `/qr.png` there for the working QR code.

Since download counts live in MongoDB Atlas rather than on local disk, no
persistent disk/volume is needed on either host — redeploys and restarts
don't affect the count.

**Atlas Network Access:** Atlas blocks connections from IPs not on its
allowlist. Cloud hosts like Render/Railway use dynamic outbound IPs, so in
Atlas → **Network Access**, add `0.0.0.0/0` (allow from anywhere) rather than
a specific IP — the database still requires the username/password from
`MONGODB_URI` to do anything.

## Using it for the pre-departure session

- Print or project the image at `/qr.png` (or the QR shown on `/`) — that's
  the one QR code you hand out.
- Check `/admin` any time afterward to see the running total, a per-day
  chart, and the list of individual downloads with device/browser info.
- No personal data (name, email, IP) is collected — only download time and
  parsed device/browser/OS from the browser's user-agent string.

## Change the admin password

Never deploy with the default `admin` / `changeme`. Set real values via the
`ADMIN_USER` / `ADMIN_PASSWORD` environment variables on whatever host you use.
