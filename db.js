const dns = require('dns');
const { MongoClient } = require('mongodb');

// Some networks (notably this Windows dev machine) point Node's DNS
// resolver at a local stub (127.0.0.1) that refuses SRV queries, even
// though the OS resolver and public DNS handle them fine. mongodb+srv://
// needs a working SRV lookup, so fall back to public resolvers.
dns.setServers([...dns.getServers(), '8.8.8.8', '1.1.1.1']);

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error('MONGODB_URI is not set. Add it to your .env file (see .env.example).');
}

const client = new MongoClient(uri);
let downloads = null;
let connecting = null;

async function getCollection() {
  if (downloads) return downloads;
  if (!connecting) {
    connecting = client.connect().then(async () => {
      const database = client.db('ai_notes_tracker');
      downloads = database.collection('downloads');
      await downloads.createIndex({ downloadedAt: -1 });
      return downloads;
    });
  }
  return connecting;
}

function mapDoc(doc) {
  return {
    downloaded_at: doc.downloadedAt.toISOString(),
    browser: doc.browser,
    os: doc.os,
    device_type: doc.deviceType,
    user_agent: doc.userAgent,
  };
}

async function logDownload({ browser, os, deviceType, userAgent }) {
  const col = await getCollection();
  await col.insertOne({
    downloadedAt: new Date(),
    browser: browser || 'Unknown',
    os: os || 'Unknown',
    deviceType: deviceType || 'desktop',
    userAgent: userAgent || '',
  });
}

async function getTotalCount() {
  const col = await getCollection();
  return col.countDocuments();
}

async function getTodayCount() {
  const col = await getCollection();
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  return col.countDocuments({ downloadedAt: { $gte: start } });
}

async function getRecent(limit = 100) {
  const col = await getCollection();
  const docs = await col.find().sort({ downloadedAt: -1 }).limit(limit).toArray();
  return docs.map(mapDoc);
}

async function getDailyCounts(days = 14) {
  const col = await getCollection();
  const since = new Date();
  since.setDate(since.getDate() - (days - 1));
  since.setHours(0, 0, 0, 0);

  const rows = await col
    .aggregate([
      { $match: { downloadedAt: { $gte: since } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$downloadedAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ])
    .toArray();

  return rows.map((r) => ({ day: r._id, count: r.count }));
}

module.exports = {
  logDownload,
  getTotalCount,
  getTodayCount,
  getRecent,
  getDailyCounts,
};
