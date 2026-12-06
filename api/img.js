// 掲載写真をサイトと同じドメインで返す中継(シェア画像を作るときに使う)
// 許可するのは cast-gacha の photos フォルダの画像だけ
const PREFIX = 'https://firebasestorage.googleapis.com/v0/b/cast-gacha.firebasestorage.app/o/photos%2F';

module.exports = async (req, res) => {
  const u = String((req.query && req.query.u) || '');
  if (!u.startsWith(PREFIX) || /[\s<>"']/.test(u)) { res.statusCode = 400; res.end('bad request'); return; }
  try {
    const r = await fetch(u);
    if (!r.ok) { res.statusCode = r.status; res.end(); return; }
    const type = r.headers.get('content-type') || 'image/jpeg';
    if (!type.startsWith('image/')) { res.statusCode = 415; res.end(); return; }
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
    res.end(buf);
  } catch (e) {
    res.statusCode = 502; res.end();
  }
};
