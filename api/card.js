// /card/:id … キャスト1人のカードページ(年齢確認の前に誰でも見られるので、店名は出さない)。Xなどでシェアされたときにカード情報と写真が表示されるよう、OGPタグ付きのHTMLを返す
const PROJECT = 'cast-gacha';
const RAR = { N: ['ノーマル', '#c9c4cf'], SILVER: ['シルバー', '#dfe5ee'], GOLD: ['ゴールド', '#e8c46a'], KIRA: ['キラ', '#ff9ac8'], HOLO: ['ホロ', '#7bf0d9'], PRISM: ['プリズム', '#ff7ab6'], SECRET: ['シークレット', '#ffe9a8'] };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const val = v => { if (v == null) return ''; if ('booleanValue' in v) return v.booleanValue; if ('stringValue' in v) return v.stringValue; if ('integerValue' in v) return Number(v.integerValue); if ('mapValue' in v) { const o = {}; for (const [k, x] of Object.entries(v.mapValue.fields || {})) o[k] = val(x); return o; } return ''; };
const ORD = ['N', 'SILVER', 'GOLD', 'KIRA', 'HOLO', 'PRISM', 'SECRET'];
const okPhoto = p => typeof p === 'string' && /^https:\/\/firebasestorage\.googleapis\.com\/[^\s"'<>]+$/.test(p);
const okHandle = h => typeof h === 'string' && /^[A-Za-z0-9._]{1,30}$/.test(h);

module.exports = async (req, res) => {
  const id = String((req.query && req.query.id) || '');
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'cast-gacha.vercel.app';
  const origin = 'https://' + host;
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(id)) { res.statusCode = 302; res.setHeader('Location', '/'); res.end(); return; }
  let c = null;
  try {
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/casts/${id}`);
    if (r.ok) { const j = await r.json(); c = {}; for (const [k, v] of Object.entries(j.fields || {})) c[k] = val(v); }
  } catch (e) {}
  if (!c || !c.name || c.hidden === true || (Number(c.pub) > Date.now())) { res.statusCode = 302; res.setHeader('Location', '/'); res.end(); return; }
  const q = String((req.query && req.query.r) || '');
  const own = c.photos && typeof c.photos === 'object' ? ORD.filter(k => okPhoto(c.photos[k])) : [];
  const tier = own.length ? (own.includes(q) ? q : own[0]) : (RAR[q] ? q : (RAR[c.rar] ? c.rar : 'N'));
  const [rname, rcol] = RAR[tier];
  const title = `【${rname}】${c.name}（${c.pref}${c.area}）| ヨルコレ`;
  const desc = c.msg ? `「${c.msg}」 全国のキャストから推しを引く、推し探しガチャ。` : '全国のキャストから推しを引く、推し探しガチャ。無料・登録なしで遊べます。';
  let img = '';
  const ph = c.photos && typeof c.photos === 'object' ? c.photos : {};
  for (let k = ORD.indexOf(tier); k >= 0 && !img; k--) if (okPhoto(ph[ORD[k]])) img = ph[ORD[k]];
  if (!img) for (const k of ORD) if (!img && okPhoto(ph[k])) img = ph[k];
  if (!img && okPhoto(c.photo)) img = c.photo;
  const sns = (okHandle(c.ig) ? `<a class="b" href="https://www.instagram.com/${c.ig}/" target="_blank" rel="noopener">Instagram</a>` : '') + (okHandle(c.tt) ? `<a class="b" href="https://www.tiktok.com/@${c.tt}" target="_blank" rel="noopener">TikTok</a>` : '');
  const html = `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="ヨルコレ"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(origin + '/card/' + id + '?r=' + tier)}">
${img ? `<meta property="og:image" content="${esc(img)}"><meta name="twitter:image" content="${esc(img)}">` : ''}<meta name="twitter:card" content="${img ? 'summary_large_image' : 'summary'}"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Shippori+Mincho:wght@800&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(70% 40% at 15% 0,#3b2a8a,transparent 70%),radial-gradient(60% 40% at 100% 10%,#7a2a78,transparent 65%),#0d0b1f;color:#f3f0ff;font:16px/1.6 "Zen Kaku Gothic New",sans-serif;display:grid;place-items:center;padding:28px 16px}
.w{width:min(380px,100%);text-align:center}h1{margin:0 0 18px;font:400 32px "Dela Gothic One",sans-serif;background:linear-gradient(110deg,#ff9ad5,#b69cff 30%,#8ee8ff 55%,#c8ffd4 72%,#ffd59a);-webkit-background-clip:text;background-clip:text;color:transparent}
.card{position:relative;aspect-ratio:5/7;border-radius:18px;overflow:hidden;border:4px solid ${rcol};box-shadow:0 0 40px ${rcol}66,0 14px 30px #000a;background:#17142e}
.card img{width:100%;height:100%;object-fit:cover;display:block}.ph{position:absolute;inset:0;display:grid;place-items:center;font-size:64px;color:${rcol}}
.rb{position:absolute;top:10px;left:10px;padding:3px 12px;border-radius:9px;font-weight:700;font-size:14px;background:${tier === 'SECRET' ? '#000' : rcol};color:${tier === 'SECRET' ? '#ffe9a8' : '#1a0f18'}}
.ft{position:absolute;left:0;right:0;bottom:0;padding:40px 16px 14px;text-align:left;background:linear-gradient(transparent,#000e 45%);border-top:3px solid ${rcol}}
.nm{font:800 26px "Shippori Mincho",serif;color:#fff}.st{color:#ffe7b8;font-size:14px}
.msg{margin:16px 0 0;color:#ffd1ec}.bs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px}
.b{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border-radius:12px;border:1px solid #ffffff2a;background:#ffffff10;color:inherit;text-decoration:none}
.cta{display:block;margin-top:22px;padding:16px;border-radius:22px;background:linear-gradient(180deg,#ff9ad5,#b07cff);color:#fff;font:400 20px "Dela Gothic One",sans-serif;text-decoration:none;box-shadow:inset 0 3px 0 #ffffff55,0 10px 24px #b07cff66}
.n{margin-top:18px;font-size:12px;color:#a9a2cf}
</style></head><body><main class="w">
<h1>ヨルコレ</h1>
<div class="card">${img ? `<img src="${esc(img)}" alt="${esc(c.name)}">` : '<div class="ph">✦</div>'}<span class="rb">${esc(rname)}</span><div class="ft"><div class="nm">${esc(c.name)}</div><div class="st">${esc(c.pref)}・${esc(c.area)}</div></div></div>
${c.msg ? `<p class="msg">「${esc(c.msg)}」</p>` : ''}
${sns ? `<div class="bs">${sns}</div>` : ''}
<a class="cta" href="/">ヨルコレで推しを探す</a>
<p class="n">18歳未満の方はご利用いただけません。レア度は写真の種類で決まり、人気・売上・見た目の評価ではありません。</p>
</main></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300');
  res.end(html);
};
