// TikTok canlı yayınındaki yorum, hediye ve takip olaylarını oyuna aktaran küçük sunucu.
// Kullanım:  npm install   →   npm start   →   tarayıcıda http://localhost:3000
// İsteğe bağlı: npm start -- kullaniciadi   (açılışta o yayına otomatik bağlanır)
import http from 'node:http';
import { readFile, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { TikTokLiveConnection, WebcastEvent, ControlEvent, UserOfflineError } from 'tiktok-live-connector';

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(DIR, 'public');
const DATA = path.join(DIR, 'kayit.json'); // kalıcı sıralama, seviyeler, takım galibiyetleri
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.wav': 'audio/wav'
};

// Oyun sayfasını (public/) sunar
const server = http.createServer(async (req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400); return res.end(); }
  if (p === '/api/kayit') return kayit(req, res);
  if (p === '/') p = '/index.html';
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bulunamadı');
  }
});

// Kalıcı kayıt: oyun sayfası okur ve birkaç saniyede bir yazar
async function kayit(req, res) {
  if (req.method === 'GET') {
    let body = '{}';
    try { body = await readFile(DATA, 'utf8'); } catch { /* henüz kayıt yok */ }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(body);
  }
  if (req.method === 'POST') {
    const chunks = []; let size = 0;
    for await (const c of req) {
      size += c.length;
      if (size > 8e6) { res.writeHead(413); return res.end(); }
      chunks.push(c);
    }
    const txt = Buffer.concat(chunks).toString('utf8');
    try { const d = JSON.parse(txt); if (!d || typeof d.p !== 'object') throw 0; } catch { res.writeHead(400); return res.end(); }
    try { await writeFile(DATA + '.tmp', txt); await rename(DATA + '.tmp', DATA); }
    catch (e) { console.error('[kayıt]', e.message); res.writeHead(500); return res.end(); }
    res.writeHead(204); return res.end();
  }
  res.writeHead(405); res.end();
}

const wss = new WebSocketServer({ server });
let live = null;
let lastStatus = { type: 'status', state: 'ready', text: 'Sunucu hazır. TikTok kullanıcı adını yazıp bağlan.' };

// Yeniden bağlanma durumu: wanted dolu olduğu sürece bağlantı koparsa tekrar denenir
let wanted = null, retryTimer = null, attempt = 0;
const WAIT_LIVE_MS = 30000; // yayın açık değilken kontrol aralığı

function broadcast(msg) {
  const s = JSON.stringify(msg);
  for (const c of wss.clients) if (c.readyState === 1) c.send(s);
}
function status(state, text, retryAt = 0) {
  lastStatus = { type: 'status', state, text, ...(retryAt ? { retryAt } : {}) };
  console.log(`[durum] ${text}`);
  broadcast(lastStatus);
}
const who = (u = {}) => ({
  id: String(u.uniqueId || u.displayId || u.userId || ''),
  name: String(u.nickname || u.uniqueId || u.displayId || 'izleyici')
});
const firstLine = e => String(e?.message || e).split('\n')[0].replace(/^\[\w+\]\s*/, '');
const isOffline = e => e instanceof UserOfflineError || /offline|not (currently )?live|isn't online|live has ended/i.test(String(e?.message || e));

// Bağlantıyı kapatır; eski bağlantının olayları bundan sonra yok sayılır
function dropLive() {
  const c = live;
  live = null;
  if (c) c.disconnect().catch(() => { /* zaten kapalı */ });
}
function schedule(ms, state, text) {
  clearTimeout(retryTimer);
  status(state, text, Date.now() + ms);
  retryTimer = setTimeout(() => { if (wanted) connect(wanted, true); }, ms);
}
// Beklenmedik kopma: 2, 4, 8, 16, 32, 60 sn aralıklarla dener, vazgeçmez
function lost(text) {
  if (!wanted) return;
  dropLive();
  attempt++;
  schedule(Math.min(60000, 2000 * 2 ** Math.min(attempt - 1, 5)), 'retrying', `${text} Yeniden bağlanılacak.`);
}
// Yayın kapalı: açılana kadar düzenli aralıklarla kontrol eder
function waitLive(text) {
  if (!wanted) return;
  dropLive();
  attempt = 0;
  schedule(WAIT_LIVE_MS, 'waiting', text);
}
function stop() {
  wanted = null;
  attempt = 0;
  clearTimeout(retryTimer);
  dropLive();
  status('ready', 'Bağlantı kapatıldı.');
}

async function connect(username, isRetry = false) {
  const name = String(username || '').trim().replace(/^@/, '');
  if (!name) return status('error', 'Kullanıcı adı boş.');
  // Aynı yayına zaten bağlıysa dokunma (sayfa yenilendiğinde yayın kesilmesin)
  if (!isRetry && wanted === name && live && (live.isConnected || live.isConnecting)) return broadcast(lastStatus);
  clearTimeout(retryTimer);
  if (!isRetry || wanted !== name) attempt = 0;
  wanted = name;
  dropLive();
  status('connecting', attempt ? `@${name} yayınına yeniden bağlanılıyor (${attempt + 1}. deneme)…` : `@${name} yayınına bağlanılıyor…`);

  const c = new TikTokLiveConnection(name, {
    enableExtendedGiftInfo: true,
    processInitialData: false,
    ...(process.env.EULER_API_KEY ? { apiKey: process.env.EULER_API_KEY } : {})
  });
  live = c;
  // Eski bir bağlantıdan gelen olayları yok say
  const on = (ev, fn) => c.on(ev, d => { if (live === c) fn(d); });

  on(WebcastEvent.CHAT, d => broadcast({ type: 'chat', user: who(d.user), text: String(d.content ?? d.comment ?? '') }));

  on(WebcastEvent.GIFT, d => {
    const g = d.giftDetails || {}, x = d.extendedGiftInfo || {};
    // Seri gönderilebilen hediyeler (ör. Gül) seri bitene kadar tekrar tekrar gelir: bitince bir kez say
    if ((g.type ?? g.giftType ?? x.type) === 1 && !d.repeatEnd) return;
    broadcast({
      type: 'gift',
      user: who(d.user),
      gift: {
        name: String(g.name || g.giftName || x.name || `Hediye ${d.giftId}`),
        diamonds: Number(g.diamondCount ?? x.diamond_count ?? x.diamondCount ?? 0),
        count: Number(d.repeatCount) || 1
      }
    });
  });

  on(WebcastEvent.FOLLOW, d => broadcast({ type: 'follow', user: who(d.user) }));
  on(WebcastEvent.SHARE, d => broadcast({ type: 'share', user: who(d.user) }));
  on(WebcastEvent.LIKE, d => broadcast({ type: 'like', user: who(d.user), count: Number(d.likeCount ?? d.count) || 1 }));
  on(WebcastEvent.MEMBER, d => broadcast({ type: 'member', user: who(d.user) }));
  on(WebcastEvent.STREAM_END, () => waitLive('Yayın bitti. Yeniden açıldığında otomatik bağlanılacak.'));
  on(ControlEvent.DISCONNECTED, () => lost('TikTok bağlantısı koptu.'));
  c.on(ControlEvent.ERROR, e => console.error('[hata]', e?.info || e?.message || e));

  try {
    await c.connect();
    if (live === c) { attempt = 0; status('online', `@${name} canlı yayınına bağlı.`); }
  } catch (e) {
    if (live !== c) return;
    console.error('[hata]', e?.message || e);
    if (isOffline(e)) waitLive(`@${name} şu an canlı değil. Yayın açılınca otomatik bağlanılacak.`);
    else lost(`Bağlanamadı (${firstLine(e)}).`);
  }
}

// Bekçi: bağlantı olay vermeden sessizce düşerse fark edip yeniden bağlanır
setInterval(() => {
  if (wanted && live && !live.isConnecting && !live.isConnected) lost('Bağlantı sessizce düştü.');
}, 20000);

// Oyun sayfası buradan bağlanır
wss.on('connection', ws => {
  ws.send(JSON.stringify(lastStatus));
  ws.on('message', raw => {
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    if (m.type === 'connect') connect(m.username);
    if (m.type === 'disconnect') stop();
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Oyun hazır: http://localhost:${PORT}`);
  if (process.argv[2]) connect(process.argv[2]);
});
