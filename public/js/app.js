import CONFIG from './config.js';
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const REGIONS=[
 ['hokkaido','北海道','北海道'],
 ['tohoku','東北','青森,岩手,宮城,秋田,山形,福島'],
 ['kanto','関東','茨城,栃木,群馬,埼玉,千葉,東京,神奈川'],
 ['chubu','中部','新潟,富山,石川,福井,山梨,長野,岐阜,静岡,愛知'],
 ['kansai','関西','三重,滋賀,京都,大阪,兵庫,奈良,和歌山'],
 ['chushikoku','中国・四国','鳥取,島根,岡山,広島,山口,徳島,香川,愛媛,高知'],
 ['kyushu','九州・沖縄','福岡,佐賀,長崎,熊本,大分,宮崎,鹿児島,沖縄']
].map(([id,n,p])=>({id,n,prefs:p.split(',')}));
const PREFS=REGIONS.flatMap(r=>r.prefs);
const regionOf=p=>REGIONS.find(r=>r.prefs.includes(p));

/* サンプル(登録が0件のときだけ使う) */
const SAREA=[['北海道','すすきの'],['宮城','国分町'],['東京','歌舞伎町'],['東京','六本木'],['東京','銀座'],['神奈川','関内'],['愛知','錦'],['愛知','栄'],['石川','片町'],['大阪','北新地'],['大阪','ミナミ'],['京都','祇園'],['兵庫','三宮'],['広島','流川'],['愛媛','二番町'],['福岡','中洲'],['熊本','中央街'],['鹿児島','天文館'],['沖縄','松山']];
const NAMES='あいり,ありさ,いちか,えま,かのん,きらら,くるみ,ここな,さき,さくら,しおん,すず,せいら,つばさ,なつき,にこ,のあ,はるな,ひかり,ひより,ふうか,まお,まりあ,みう,みお,みれい,めい,もえ,ゆあ,ゆな,ゆめ,らん,りお,りこ,りな,るい,るか,れい'.split(',');
const SUR='桜井,月城,白石,星野,水瀬,紅,天音,九条,黒瀬,夏目,一ノ瀬,小春,日向,藤,姫川,如月,朝比奈,神楽'.split(',');
const STORE='Club Lumière,Lounge Étoile,Club Velvet,Club Aurora,Lounge Muse,Club Celeste,Club Opal,Lounge Lilac,Club Sirius,Club Ciel'.split(',');
const MSG='今夜もかんぱいしよ!,お酒よりおしゃべりが好き,この街の夜景が自慢です,ダーツなら負けません,カラオケのデュエット募集中,地元のおいしいお店知ってます,ゆっくり飲むのが好き,笑顔で待ってます,ネイルは毎週チェンジ派,出張で来たらぜひ寄ってね'.split(',');
const STIER=['SECRET','PRISM','PRISM','HOLO','HOLO','HOLO','KIRA','KIRA','KIRA','KIRA','GOLD','GOLD','GOLD','GOLD','GOLD','GOLD','SILVER','SILVER','SILVER','SILVER','SILVER','SILVER','SILVER','SILVER'];
/* キャストのタイプ(本人が申請時に選ぶ・最大5つ) */
const TAG_GROUPS=[['性格',['癒し系','元気系','大人っぽい','天然','しっかり者','甘えん坊']],['会話',['聞き上手','話し上手','盛り上げ上手','ゆっくり話す']]];
const TAGS=TAG_GROUPS.flatMap(g=>g[1]);const TAGMAX=2;
const STYLES=['清楚系','ギャル系','お姉さん系','妹系','綺麗系','ナチュラル系'];const DRINKS=['お酒は強め','ほどほど','お酒は控えめ'];
const okTags=v=>Array.isArray(v)?[...new Set(v.filter(t=>TAGS.includes(t)))].slice(0,TAGMAX):[];
const SAMPLE=NAMES.map((nm,n)=>{const [pref,area]=SAREA[n%SAREA.length];const r=regionOf(pref);const r0=STIER[(n*7)%NAMES.length]||'N';return{rar:r0,tiers:r0=='N'?['N','SILVER']:['N',r0],id:'s'+n,name:SUR[(n*7)%SUR.length]+' '+nm,pref,area,store:STORE[(n*3)%STORE.length],msg:MSG[(n*5)%MSG.length],r:r.id,i:n,ig:'',tt:'',photo:'',tags:[TAGS[n%8],TAGS[8+n%4],TAGS[12+(n*3)%10],TAGS[12+(n*7+1)%10]],style:STYLES[(n*5)%6],drink:DRINKS[n%3],fav:['ハイボール','シャンパン','カシスオレンジ','レモンサワー','ウーロン茶'][n%5]}});
let REAL=[],ALL=[],CASTS=[],CAST=[],byId={};
/* 1人のキャストにレア度ごとのカードがある。写真がないレア度は、ひとつ下のレア度の写真を使う */
const tierPhoto=(c,t)=>{if(c.photos&&okPhoto(c.photos[t]))return c.photos[t];return okPhoto(c.photo)?c.photo:''};
const tiersOf=c=>{if(Array.isArray(c.tiers)&&c.tiers.length)return c.tiers;const k=FORD.filter(t=>c.photos&&okPhoto(c.photos[t]));return k.length?k:[FORD.includes(c.rar)?c.rar:'N']};
const expand=list=>list.flatMap(c=>tiersOf(c).map(t=>({...c,id:c.id+':'+t,castId:c.id,rar:t,photo:tierPhoto(c,t)})));
function migrateOwn(list){let ch=false;for(const c of list){const o=S.own[c.id];if(o){const k=c.id+':'+(c.rar||'N');if(!S.own[k])S.own[k]=o;delete S.own[c.id];ch=true}}if(ch)save()}
function isLoading(){return document.body.classList.contains('loading')}
function doneLoading(){document.body.classList.remove('loading');if(typeof drawBanner=='function')try{drawBanner()}catch(e){}}
function rebuild(){if(typeof renderAppealOpts=='function')try{renderAppealOpts()}catch(e){}CASTS=REAL.length?REAL:SAMPLE;migrateOwn(CASTS);CAST=expand(CASTS);const noMap=new Map(CASTS.map((c,i)=>[c.id,i+1]));CAST.forEach(x=>x.no=noMap.get(x.castId)||0);byId=Object.fromEntries(CAST.map(c=>[c.id,c]));drawStack();total();if(typeof drawChips=='function')try{drawChips()}catch(e){}if(!$('#v-dex').hidden)renderDex();if(typeof renderSite=='function')renderSite();if(typeof drawBanner=='function')try{drawBanner()}catch(e){}}

const FIN=[['SECRET',.15,'シークレット','#ffe9a8'],['PRISM',.55,'プリズム','#ff7ab6'],['HOLO',1.8,'ホロ','#7bf0d9'],['KIRA',3.5,'キラ','#ff9ac8'],['GOLD',8,'ゴールド','#e8c46a'],['SILVER',16,'シルバー','#d4dbe6'],['N',70,'ノーマル','#7f7a85']];
const FORD=['N','SILVER','GOLD','KIRA','HOLO','PRISM','SECRET'];
const fname=f=>FIN.find(a=>a[0]==f)[2];
const KIND2={shifuku:['私服・おでかけ','SILVER'],dress:['ドレス','GOLD'],season:['季節イベント衣装','KIRA'],cos:['コスプレ・テーマ衣装','HOLO'],bday:['バースデー・周年','PRISM']};
const MINR=Number(CONFIG.minRegionCasts)||10;
/* 飽きさせない仕組み: 1日の無料回数・毎週金曜20時の新キャスト追加・誕生日カード(すべて日本時間) */
const SHARE_BONUS=3,REG_BONUS=5,DAY=864e5,JST=9*36e5,DAILY_FIRST=Number(CONFIG.dailyFirst)||30,DAILY=Number(CONFIG.daily)||10;
const jstDay=t=>new Date(t+JST).toISOString().slice(0,10);
function nextDrop(){const now=Date.now(),j=new Date(now+JST);let w=Date.UTC(j.getUTCFullYear(),j.getUTCMonth(),j.getUTCDate(),20)+((5-j.getUTCDay()+7)%7)*DAY;if(w-JST<=now)w+=7*DAY;return w-JST}
const isNew=c=>(c.pub||c.at||0)>Date.now()-7*DAY;
function isBday(c){if(!c||!c.bday)return false;const [m,d]=c.bday.split('-').map(Number);const j=new Date(Date.now()+JST),now=Date.UTC(j.getUTCFullYear(),j.getUTCMonth(),j.getUTCDate());for(const y of [j.getUTCFullYear()-1,j.getUTCFullYear(),j.getUTCFullYear()+1]){if(Math.abs(now-Date.UTC(y,m-1,d))<=3*DAY)return true}return false}
function pullsLeft(){return Infinity}
function addExtra(n){const today=jstDay(Date.now());if(!S.extra||S.extra.d!=today)S.extra={d:today,n:0};S.extra.n+=n;save();total()}
const KEY='cast-gacha-web-v1';
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.own)S={own:{},pulls:0,adult:false};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(typeof cloudSave=='function')cloudSave()};
/* 図鑑のクラウド保存: Firebaseの匿名ログインで自動保存し、Googleで引き継げるようにする。
   Firestoreのusersコレクションのルールが反映されるまでは、これまでどおりこの端末だけに保存する */
let CLOUD={state:'local',timer:0,uid:''};
function mergeInto(dst,src){if(!src||typeof src!='object')return dst;const so=src.own&&typeof src.own=='object'?src.own:{};for(const [k,v] of Object.entries(so)){if(!v||typeof v!='object')continue;const n=Math.max(0,Math.min(1e6,Number(v.n)||0)),t=Number(v.t)||Date.now();const o=dst.own[k];if(!o)dst.own[k]={n,t,seen:!!v.seen};else{o.n=Math.max(o.n||0,n);o.t=Math.min(o.t||t,t);o.seen=o.seen||!!v.seen}}dst.pulls=Math.max(dst.pulls||0,Number(src.pulls)||0);return dst}
function cloudSave(now){try{if(typeof FB=='undefined')return}catch(e){return}if(!FB||!CLOUD.uid||CLOUD.state=='local'||CLOUD.state=='off')return;clearTimeout(CLOUD.timer);CLOUD.timer=setTimeout(()=>{const {fs,F}=FB;F.setDoc(F.doc(fs,'users',CLOUD.uid),{own:S.own,pulls:S.pulls||0,at:Date.now()}).catch(e=>{console.warn('クラウド保存できませんでした',e&&e.code);if(e&&e.code=='permission-denied'){CLOUD.state='off';drawSync()}})},now?0:4000)}
addEventListener('pagehide',()=>{if(CLOUD.timer)cloudSave(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&CLOUD.timer)cloudSave(true)});
async function cloudLoad(u){if(!FB||!u)return;const {fs,F}=FB;CLOUD.uid=u.uid;try{const d=await F.getDoc(F.doc(fs,'users',u.uid));if(d.exists())mergeInto(S,d.data());try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}CLOUD.state=u.isAnonymous?'anon':'linked';if(typeof rebuild=='function'&&CASTS)rebuild();cloudSave()}catch(e){console.warn('クラウド読み込みできませんでした',e&&e.code);CLOUD.state='off'}drawSync()}
function drawSync(){const b=$('#sync');if(!b)return;const st=CLOUD.state;b.querySelector('.sy-t').textContent=st=='linked'?'Googleアカウントに保存中。機種変更しても続きから遊べます':st=='anon'?`この端末で自動保存中。Googleで登録すると、機種変更やキャッシュ削除でも消えません`:'この端末だけに保存しています(引き継ぎ機能は準備中)';const btn=$('#syncgo');btn.hidden=st=='linked'||st=='off'||st=='local';const nb=$('#syncnudge');if(nb)nb.hidden=!(st=='anon'&&Object.keys(S.own).length>=5)}
async function linkGoogle(){if(!FB)return;const {auth,F}=FB;const pv=new F.GoogleAuthProvider();const before=JSON.parse(JSON.stringify(S));
  try{if(auth.currentUser&&auth.currentUser.isAnonymous){await F.linkWithPopup(auth.currentUser,pv)}else{await F.signInWithPopup(auth,pv)}await cloudLoad(auth.currentUser);alertBox('登録できました。'+'別の端末でも「Googleで登録・引き継ぎ」を押すと、同じ図鑑で遊べます。');if(typeof drawOut=='function')drawOut()}
  catch(e){if(e&&e.code=='auth/credential-already-in-use'){try{const cr=F.GoogleAuthProvider.credentialFromError(e);await F.signInWithCredential(auth,cr);mergeInto(S,before);await cloudLoad(auth.currentUser);alertBox('保存済みの図鑑を読み込み、この端末のカードとまとめました。');return}catch(e2){console.error(e2)}}
    if(e&&(e.code=='auth/popup-closed-by-user'||e.code=='auth/cancelled-popup-request'))return;console.error(e);alertBox('引き継ぎ設定ができませんでした(エラー: '+((e&&e.code)||'unknown')+')')}}
let region='all',dregion='all';

const okPhoto=p=>typeof p=='string'&&(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p)&&p.length<1600000||/^https:\/\/firebasestorage\.googleapis\.com\/[^\s"'<>]+$/.test(p));
const okEmail=v=>typeof v=='string'&&v.length<=100&&/^[^@\s<>"']+@[^@\s<>"']+\.[^@\s<>"']+$/.test(v);
const okHandle=h=>typeof h=='string'&&/^[A-Za-z0-9._]{1,30}$/.test(h);
function hashI(s){let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)%997}
let uid=0;
function portrait(c){
  const k=++uid,h=c.i%3,col=`hsl(${(c.i*47)%360} 70% 55%)`;
  let sp='';for(let j=0;j<9;j++){const x=(c.i*37+j*53)%100,y=(c.i*29+j*71)%90+5;sp+=`<circle cx="${x}" cy="${y}" r="${(j%3)*.5+.6}" fill="#fff" opacity=".7"/>`}
  const back=[`M29 52Q26 18 50 17Q74 18 71 52L77 112Q50 120 23 112Z`,`M30 50Q27 19 50 18Q73 19 70 50L72 80Q50 86 28 80Z`,`M32 48Q31 23 50 22Q69 23 68 48Z`][h];
  const bun=h==2?`<circle cx="50" cy="17" r="10" fill="#1b0f18" stroke="${col}" stroke-opacity=".7"/>`:'';
  return `<svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}"/><stop offset="1" stop-color="#140a14"/></linearGradient><radialGradient id="l${k}" cx=".5" cy=".32" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100" height="140" fill="url(#g${k})"/><rect width="100" height="140" fill="url(#l${k})"/>${sp}${bun}<path d="${back}" fill="#1b0f18" stroke="${col}" stroke-opacity=".7"/><path d="M16 140Q18 100 50 95Q82 100 84 140Z" fill="#1b0f18" stroke="${col}" stroke-opacity=".8"/><rect x="45" y="70" width="10" height="20" fill="#1b0f18"/><ellipse cx="50" cy="52" rx="15" ry="19" fill="#1b0f18" stroke="#fff" stroke-opacity=".35"/><path d="M35 46Q38 30 50 30Q62 30 66 46Q56 38 44 40Z" fill="#1b0f18"/><path d="M36 99Q50 112 64 99" fill="none" stroke="#f6dc9c" stroke-width="1.3" stroke-dasharray="1 2.4"/></svg>`;
}
function card(c,f,o={}){
  const tag=o.btn?'button':'div';
  return `<${tag} class="card f-${f} ${o.cls||''}" data-id="${esc(c.id)}" ${o.style?`style="${o.style}"`:''} aria-label="${esc(c.name)}">
  <div class="art">${okPhoto(c.photo)?`<img alt="" loading="lazy" src="${esc(c.photo)}">`:portrait(c)}</div>
  <span class="rb">${fname(f)}</span>${isBday(c)?'<span class="xb xb-bd">BIRTHDAY</span>':isNew(c)?'<span class="xb">NEW</span>':''}<span class="gm">${FORD.map((k,i)=>`<i class="${i<=FORD.indexOf(f)?'on':''}"></i>`).join('')}</span>
  <div class="foot"><div class="nm">${esc(c.name)}</div><div class="st">${esc(c.store)} ・ ${esc(c.area)}</div>${c.no?`<span class="cno">No.${String(c.no).padStart(3,'0')}</span>`:''}</div></${tag}>`;
}
const best=id=>byId[id]&&byId[id].rar||'N';
function total(){const own=CAST.filter(c=>S.own[c.id]).length,set=(id,v)=>{const e=$(id);if(e)e.textContent=v};set('#sCast',CASTS.length+'人');set('#sDex',`${own}/${CAST.length}`);set('#sPull',S.pulls.toLocaleString()+'回');set('#sStore',new Set(CASTS.map(c=>c.store)).size+'店');set('#sArea',new Set(CASTS.map(c=>c.pref+c.area)).size+'エリア');const sm=$('#sSample');if(sm)sm.hidden=!!REAL.length;const sn=$('#sampleNote');if(sn)sn.hidden=!!REAL.length;const fl=$('#freeN');if(fl)fl.textContent='無料・登録なし・何回でも引けます';if(typeof drawDrop=='function')drawDrop()}

/* tabs */
function show(v){
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v==v));
  document.body.classList.toggle('inbattle',v=='battle'&&!!$('#bplay')&&!$('#bplay').hidden);['home','cast','shindan','gacha','dex','battle','apply','appeal','admin'].forEach(x=>{const e=$('#v-'+x);if(e)e.hidden=x!=v});const ft=$('#foot');if(ft)ft.hidden=v=='apply'||v=='appeal'||v=='admin';
  if(v=='dex')renderDex();if(v=='home'&&typeof renderHome=='function')renderHome();if(v=='cast'&&typeof renderCast=='function')renderCast();if(v=='shindan'&&typeof renderShindan=='function')renderShindan();if(v=='battle'&&typeof renderLobby=='function')renderLobby();if(v=='apply')renderPrev();if(v=='admin')renderAdmin();
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>show(b.dataset.v));

/* gacha */
const regCount=id=>CASTS.filter(c=>c.r==id).length;
const regOpen=id=>id=='all'||!REAL.length||regCount(id)>=MINR;
const chipList=sel=>[['all','全国'],...REGIONS.map(r=>[r.id,r.n])].map(([id,nm])=>regOpen(id)?`<button data-r="${id}" aria-pressed="${id==sel}">${nm}</button>`:`<button data-r="${id}" aria-pressed="false" disabled title="掲載キャストが${MINR}人そろったら引けるようになります">${nm}<small style="display:block;font-size:11px;opacity:.8">${regCount(id)?`あと${Math.max(1,MINR-regCount(id))}人で解禁`:'近日公開'}</small></button>`).join('');
function drawChips(){if(!regOpen(region))region='all';$('#regions').innerHTML=chipList(region);const rn=region=='all'?'全国':REGIONS.find(r=>r.id==region).n;const s=$('#p1s');if(s)s.textContent=`${rn}から1枚`}
$('#regions').onclick=e=>{const b=e.target.closest('[data-r]');if(b&&!b.disabled){region=b.dataset.r;drawChips()}};
function drawStack(ids){const src=ids&&ids.length?CASTS.filter(c=>ids.includes(c.id)):CASTS;const tv=c=>{const ts=tiersOf(c);return FORD.indexOf(ts[ts.length-1])};const cs=src.map((c,i)=>[c,i]).sort((a,b)=>tv(b[0])-tv(a[0])||a[1]-b[1]).map(x=>x[0]).slice(0,3);while(cs.length<3)cs.push(cs[0]||SAMPLE[0]);const p=cs.map(c=>{const ts=tiersOf(c),k=c.id+':'+ts[ts.length-1];return byId[k]||expand([c]).pop()}).reverse();const h=[[p[0],-14,-58],[p[1],10,-46],[p[2],0,-50]].map(([c,r,x])=>card(c,c.rar,{style:`transform:translate(${x}%,-50%) rotate(${r}deg)`})).join('');const st=$('#stack');if(st&&st.dataset.h!==String(h.length)+p.map(c=>c.id).join()){st.innerHTML=h;st.dataset.h=String(h.length)+p.map(c=>c.id).join()}}
const LG={N:'#c9c4cf',SILVER:'linear-gradient(180deg,#fff,#cfd7e2)',GOLD:'linear-gradient(180deg,#fff1c2,#e0b655)',KIRA:'linear-gradient(90deg,#ffb3d6,#ffe3f0)',HOLO:'linear-gradient(90deg,#9ff5e4,#b4c3ff,#ffc2dd)',PRISM:'linear-gradient(90deg,#ffa3cb,#ffe08f,#9ff5e4,#b4c3ff)',SECRET:'#000;color:#ffe9a8;outline:1px solid #ffe9a8'};
$('#rates').innerHTML=FIN.map(([f,w,j])=>`<span class="rate"><b style="background:${LG[f]}">${j}</b>${w}%</span>`).join('');
function roll(pool,min=0){
  const fs=FIN.filter(([k])=>FORD.indexOf(k)>=min&&pool.some(c=>c.rar==k));if(!fs.length)return null;
  const sum=fs.reduce((s,a)=>s+a[1],0);let x=Math.random()*sum,f=fs[fs.length-1][0];for(const [k,w] of fs){if(x<w){f=k;break}x-=w}
  const t=pool.filter(c=>c.rar==f);const ws=t.map(c=>isBday(c)?3:1),tw=ws.reduce((a,b)=>a+b,0);let y=Math.random()*tw,c=t[t.length-1];for(let i=0;i<t.length;i++){if(y<ws[i]){c=t[i];break}y-=ws[i]}return{c,f};
}

/* ---------- 開封演出: パックを開けて、1枚ずつめくる ----------
   ・パックのふちの光で、中に入っている一番いいレア度をほのめかす(銀/金/虹)
   ・ノーマル〜ゴールドはテンポよく自動でめくる。キラ以上はそのカードだけ大きくして溜めてからめくる
   ・いつでも「すべてめくる」で飛ばせる。初めてのカードにはNEW */
document.body.insertAdjacentHTML('beforeend',`<div id="pk" hidden role="dialog" aria-label="カードを開封"><canvas class="pk-cv"></canvas>
<div class="pk-top"><span class="pk-ttl"></span><button type="button" class="pk-skip">すべてめくる</button></div>
<div class="pk-stage"></div><div class="pk-focus" hidden></div><div class="pk-meteor"></div><div class="pk-ci"><div class="pk-ci-band"><b>ヨルコレ</b><span></span></div></div><div class="pk-flash"></div><div class="pk-dex">図鑑 <b>+0</b></div><div class="pk-foot"></div></div>`);
const PK=$('#pk'),PKC=PK.querySelector('canvas');let pkP=[],pkRaf=0;
const vib=p=>{try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}};
function pkLoop(){const dpr=devicePixelRatio||1,W=PKC.clientWidth,H=PKC.clientHeight;if(PKC.width!=W*dpr){PKC.width=W*dpr;PKC.height=H*dpr}
  const x=PKC.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);pkP=pkP.filter(p=>p.l>0);
  for(const p of pkP){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.98;p.l-=p.d;x.globalAlpha=Math.max(0,Math.min(1,p.l));x.fillStyle=p.c;if(p.cf){p.rot+=p.vr;p.vx+=Math.sin(p.y/30+p.s)*.05;x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.fillRect(-p.s,-p.s*.35,p.s*2,p.s*.7);x.restore();continue}x.beginPath();if(p.st){const r=p.s;x.moveTo(p.x,p.y-r*2);x.lineTo(p.x+r*.5,p.y-r*.5);x.lineTo(p.x+r*2,p.y);x.lineTo(p.x+r*.5,p.y+r*.5);x.lineTo(p.x,p.y+r*2);x.lineTo(p.x-r*.5,p.y+r*.5);x.lineTo(p.x-r*2,p.y);x.lineTo(p.x-r*.5,p.y-r*.5)}else x.arc(p.x,p.y,p.s,0,7);x.fill()}
  x.globalAlpha=1;pkRaf=pkP.length||!PK.hidden?requestAnimationFrame(pkLoop):0}
function pkBurst(el,n,cols,pow=1){const r=el.getBoundingClientRect(),b=PKC.getBoundingClientRect(),cx=r.left+r.width/2-b.left,cy=r.top+r.height/2-b.top;
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(1.5+Math.random()*6)*pow;pkP.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,g:.07,l:1,d:.012+Math.random()*.01,c:cols[i%cols.length],s:1.5+Math.random()*3,st:Math.random()<.35})}
  if(!pkRaf)pkLoop()}
function pkRain(n,cols,conf){const W=PKC.clientWidth;for(let i=0;i<n;i++)pkP.push(conf?{x:Math.random()*W,y:-20-Math.random()*300,vx:(Math.random()-.5)*1.5,vy:2+Math.random()*2.5,g:.03,l:2.2,d:.006,c:cols[i%cols.length],s:3+Math.random()*3,cf:1,rot:Math.random()*6,vr:(Math.random()-.5)*.3}:{x:Math.random()*W,y:-10-Math.random()*200,vx:(Math.random()-.5)*.6,vy:1.5+Math.random()*2,g:.01,l:1.8,d:.008,c:cols[i%cols.length],s:1+Math.random()*2.2,st:Math.random()<.6});if(!pkRaf)pkLoop()}
const rcols=f=>f=='PRISM'?['#ff7ab6','#ffd36b','#7bf0d9','#8fa8ff','#fff']:f=='SECRET'?['#ffe9a8','#fff4c8','#d6a84a','#fff']:f=='HOLO'?['#9ff5e4','#b4c3ff','#ffc2dd','#fff']:[tcol(f),'#fff'];
function reveal(got,title){return new Promise(res=>{
  /* 1.パックを裂く(スワイプかタップ) 2.流れ星の色で一番いいレア度を予告 3.裏向きのカードが配られ、裏のふちの光でレア度をほのめかす
     4.ノーマル〜ゴールドはテンポよくめくる。キラ以上は1枚ずつ中央で溜めて、タップでめくる(プリズム以上はときどき逆転)
     5.初めてのカードは星になって図鑑へ飛んでいく */
  const tops=got.map(g=>FORD.indexOf(g.f)),top=Math.max(...tops),hint=top>=4?'rainbow':top>=2?'gold':'silver',many=got.length>1;
  let skip=false,closing=false,tapWake=null;
  const tapWait=ms=>new Promise(r=>{if(skip)return r();const t=setTimeout(()=>{tapWake=null;r()},ms);tapWake=()=>{clearTimeout(t);tapWake=null;r()}});
  const wait=ms=>new Promise(r=>skip?r():setTimeout(r,ms));
  const $p=q=>PK.querySelector(q);
  const stage=$p('.pk-stage'),focus=$p('.pk-focus'),foot=$p('.pk-foot'),sk=$p('.pk-skip'),met=$p('.pk-meteor'),fl=$p('.pk-flash'),dex=$p('.pk-dex');
  const flash=(c='#fff',long)=>{fl.style.background=c;fl.className='pk-flash';void fl.offsetWidth;fl.className='pk-flash go'+(long?' long':'')};
  const ci=$p('.pk-ci');
  const quake=()=>{PK.classList.remove('shake');void PK.offsetWidth;PK.classList.add('shake')};
  const BACK='<div class="pkc-b"><span>✦</span><b class="ycb">ヨルコレ</b></div>';
  $p('.pk-ttl').textContent=title||'';PK.className='h-'+hint;focus.hidden=true;sk.hidden=false;foot.textContent='';met.innerHTML='';dex.className='pk-dex';dex.querySelector('b').textContent='+0';
  stage.className='pk-stage';stage.innerHTML=`<button type="button" class="pk-pack ${hint}" aria-label="パックを開ける" style="--lc:${hint=='gold'?'#ffd36b':hint=='rainbow'?'#ff9ad5':'#e8edf5'}"><span class="pk-shine"></span><span class="pk-cut"></span><span class="pk-logo">ヨルコレ</span><span class="pk-cnt">${got.length}枚入り</span></button><p class="pk-tip">スワイプかタップで開ける</p>`;
  PK.hidden=false;pkP=[];if(!pkRaf)pkLoop();
  const close=()=>{if(closing)return;closing=true;PK.hidden=true;PK.className='';stage.innerHTML='';focus.innerHTML='';met.innerHTML='';res()};
  sk.onclick=e=>{e.stopPropagation();skip=true;if(tapWake)tapWake()};
  PK.onclick=e=>{if(e.target.closest('.pk-skip'))return;if(tapWake)tapWake()};
  /* パックを横にスワイプしても開く */
  let sx=null;const pack0=stage.querySelector('.pk-pack');
  pack0.addEventListener('pointerdown',e=>{sx=e.clientX});
  pack0.addEventListener('pointermove',e=>{if(sx!=null&&Math.abs(e.clientX-sx)>40&&tapWake){sx=null;tapWake()}});
  (async()=>{
    chime(0);await tapWait(3000);
    /* 1. 裂く */
    const pack=stage.querySelector('.pk-pack');pack.classList.add('tear');noise(.25,.25,3000);vib(10);await wait(330);
    pack.classList.add('open');tone(520,0,.12,.07,'triangle');tone(780,.08,.18,.07,'triangle');
    pkBurst(pack,hint=='rainbow'?80:hint=='gold'?40:16,hint=='rainbow'?rcols('PRISM'):hint=='gold'?rcols('GOLD'):['#e8edf5','#fff'],1);
    await wait(380);stage.querySelector('.pk-tip')?.remove();
    /* 2. 流れ星で予告 */
    if(!skip&&!RM.matches){met.className='pk-meteor '+hint;met.style.setProperty('--mc',hint=='gold'?'#ffd36b':hint=='rainbow'?'#ff9ad5':'#e8edf5');met.innerHTML='<i></i>';
      noise(.6,.18,hint=='silver'?1200:2400);tone(hint=='rainbow'?1568:hint=='gold'?1175:880,.45,.5,.06,'sine');
      await wait(560);if(hint!='silver'){flash();vib(hint=='rainbow'?[30,30,60]:20)}if(hint=='rainbow')quake();await wait(360);met.innerHTML=''}
    /* 3. 配る */
    stage.className='pk-stage '+(many?'grid noname':'one');
    stage.innerHTML=got.map((g,i)=>`<div class="pkc r${tops[i]}${tops[i]>=5&&Math.random()<.35?' fake':''}" data-i="${i}" style="--rc:${tcol(g.f)}"><div class="pkc-in">${BACK}<div class="pkc-f">${card(g.c,g.f)}${g.isNew?'<span class="pk-new">NEW</span>':''}</div></div></div>`).join('');
    const els=[...stage.querySelectorAll('.pkc')];const sr=stage.getBoundingClientRect(),cx=sr.left+sr.width/2,cy=sr.top+sr.height/2;
    els.forEach((el,i)=>{const r=el.getBoundingClientRect();el.style.setProperty('--dx',(cx-r.left-r.width/2)+'px');el.style.setProperty('--dy',(cy-r.top-r.height/2)+'px');el.style.animationDelay=(i*.05)+'s';el.classList.add('deal');setTimeout(()=>tone(300+i*25,0,.05,.03,'triangle'),i*50)});
    await wait(many?650:420);
    /* 4. めくる */
    const bigT=many?3:2;let note=0;const scale=[523,587,659,698,784,880,988,1047,1175,1319];
    for(let i=0;i<got.length;i++){const g=got[i],t=tops[i],el=els[i];
      if(t>=bigT&&!skip){
        const fake=el.classList.contains('fake');
        if(t>=5&&!RM.matches){/* 暗転→特別カットイン */
          PK.classList.add('dark');tone(55,0,.8,.25,'sine');vib(30);await wait(650);
          for(let k=0;k<2&&!skip;k++){tone(60,0,.12,.35,'sine');tone(55,.16,.14,.3,'sine');await wait(520)}
          if(!skip){ci.querySelector('span').textContent=g.f=='SECRET'?'SECRET':'PRISM';ci.className='pk-ci go '+(g.f=='SECRET'?'secret':'prism');
            noise(.5,.4,6000);[523,659,784,1047,1319].forEach((q,k)=>tone(q,k*.06,.5,.08,'square'));flash(g.f=='SECRET'?'#ffe9a8':'#fff');quake();vib([40,30,40]);
            pkRain(70,rcols(g.f));await wait(1500)}
          ci.className='pk-ci';PK.classList.remove('dark')}
        focus.hidden=false;focus.style.setProperty('--rc',tcol(fake?'SILVER':g.f));focus.className='pk-focus r'+t;
        focus.innerHTML=`<div class="pk-rays"></div><div class="pkc big r${fake?1:t}"><div class="pkc-in">${BACK}<div class="pkc-f">${card(g.c,g.f)}${g.isNew?'<span class="pk-new">NEW</span>':''}</div></div></div><div class="pk-stamp"></div><p class="pk-say"></p><p class="pk-tap">タップでめくる</p>`;
        const big=focus.querySelector('.pkc');requestAnimationFrame(()=>focus.classList.add('lit'));
        tone(196,0,.5,.08,'sine');big.classList.add('charge');
        const spin=setInterval(()=>{if(PK.hidden)return;const r=big.getBoundingClientRect(),b=PKC.getBoundingClientRect(),ox=r.left+r.width/2-b.left,oy=r.top+r.height/2-b.top;for(let k=0;k<3;k++){const a=Math.random()*7,d=120+Math.random()*80;pkP.push({x:ox+Math.cos(a)*d,y:oy+Math.sin(a)*d,vx:-Math.cos(a)*3.2,vy:-Math.sin(a)*3.2,g:0,l:.6,d:.02,c:rcols(fake?'SILVER':g.f)[k%3]||'#fff',s:1.5+Math.random()*2})}if(!pkRaf)pkLoop()},70);
        if(t>=5)vib([20,40,20]);
        await tapWait(t>=5?2600:t>=4?2200:t>=3?1800:1400);
        if(fake&&!skip){/* 逆転: 銀に見えたカードが割れて虹に */
          focus.querySelector('.pk-tap').textContent='…!?';noise(.15,.5,5000);big.classList.add('crack');quake();await wait(300);noise(.15,.5,5000);await wait(260);
          big.classList.remove('r1','crack');big.classList.add('r'+t);focus.style.setProperty('--rc',tcol(g.f));flash();quake();tone(98,0,.9,.14,'sawtooth');vib([40,30,80]);await wait(650)}
        clearInterval(spin);big.classList.remove('charge');big.classList.add('flip');fanfare(t);
        const fc=t>=5?(g.f=='SECRET'?'#ffe9a8':'#ffffff'):tcol(g.f);
        if(t>=3){flash(fc,true);pkRain(t>=5?60:t>=4?50:36,rcols(g.f))}else flash(fc);
        if(t>=4){quake();setTimeout(()=>flash(fc),180)}
        if(t>=5){focus.classList.add('win');setTimeout(()=>{flash('#fff');quake()},380);setTimeout(()=>pkRain(130,['#ff7ab6','#ffd36b','#7bf0d9','#8fa8ff','#fff','#ffe9a8'],true),250)}
        pkBurst(big,[0,0,60,90,130,180,240][t],rcols(g.f),t>=5?1.7:1.25);vib(t>=5?[40,30,80]:t>=4?[25,25,40]:15);
        const st=focus.querySelector('.pk-stamp');st.textContent=fname(g.f);st.className='pk-stamp'+(t>=5?' holo':'');
        focus.querySelector('.pk-say').textContent=g.c.name+(g.isNew?' ・ NEW!':'');focus.querySelector('.pk-tap').textContent='タップで次へ';
        await tapWait(t>=5?3200:t>=3?2400:1800);focus.hidden=true;focus.classList.remove('lit','win');el.classList.add('flip','done');pkBurst(el,14,rcols(g.f),.5);continue}
      el.classList.add('flip','done');
      if(!skip){if(t>=2){el.classList.add('pop2');[784,988,1175].forEach((q,k)=>tone(q,k*.04,.35,.06,'sine'));pkBurst(el,40,rcols(g.f),.9);vib(15);await wait(many?420:520)}else{tone(scale[note++%scale.length],0,.08,.04,'triangle');if(t==1)pkBurst(el,6,rcols(g.f),.4);await wait(many?110:380)}}}
    focus.hidden=true;els.forEach(el=>el.classList.add('flip','done'));sk.hidden=true;skip=false;
    /* 5. 図鑑へ */
    const news=els.filter((el,i)=>got[i].isNew);
    if(news.length){dex.classList.add('on');await wait(250);const dr=dex.getBoundingClientRect(),tx=dr.left+dr.width/2,ty=dr.top+dr.height/2;let n=0;
      await Promise.all(news.map((el,k)=>new Promise(r=>{const e=el.getBoundingClientRect(),x0=e.left+e.width/2,y0=e.top+e.height/2;el.classList.add('glow');
        const s=document.createElement('i');s.className='pk-star';s.style.left=x0+'px';s.style.top=y0+'px';document.body.appendChild(s);
        const an=s.animate([{transform:'translate(0,0) scale(1.4)',opacity:1},{transform:`translate(${(tx-x0)*.5}px,${(ty-y0)*.5-60}px) scale(1)`,opacity:1,offset:.55},{transform:`translate(${tx-x0}px,${ty-y0}px) scale(.5)`,opacity:.9}],{duration:RM.matches?1:650,delay:k*90,easing:'cubic-bezier(.5,0,.6,1)',fill:'forwards'});
        an.onfinish=()=>{s.remove();n++;dex.querySelector('b').textContent='+'+n;dex.classList.remove('pop');void dex.offsetWidth;dex.classList.add('pop');tone(1047+n*60,0,.08,.05,'sine');r()}})));
    }
    foot.innerHTML=`${news.length?`<b>図鑑に${news.length}枚追加</b>・`:''}タップで閉じる`;
    await tapWait(many?60000:5000);close()
  })();
})}
/* ---------- レア演出 ---------- */
const FX=$('#fx'),FXC=FX.querySelector('canvas'),RM=matchMedia('(prefers-reduced-motion: reduce)');
new MutationObserver(()=>document.body.classList.toggle('fxon',!FX.hidden)).observe(FX,{attributes:true,attributeFilter:['hidden']});
const tcol=f=>FIN.find(a=>a[0]==f)[3];
let AC=null;
function tone(freq,t0,dur,vol=.12,type='triangle'){if(S.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=freq;const t=AC.currentTime+t0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+dur+.05)}catch(e){}}
function noise(dur,vol=.2,freq=800){if(S.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*dur,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const src=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();src.buffer=b;fl.type='lowpass';fl.frequency.value=freq;g.gain.value=vol;src.connect(fl).connect(g).connect(AC.destination);src.start()}catch(e){}}
const chime=i=>tone(440*Math.pow(2,(i*3)/12),0,.35);
function fanfare(i){const base=[523,659,784,1047];base.forEach((f,k)=>tone(f*(i>=5?1.26:1),k*.09,.6,.1));if(i>=5)[1319,1568,2093].forEach((f,k)=>tone(f,.4+k*.08,.8,.07,'sine'))}
function sndLabel(){FX.querySelector('.snd').textContent=S.mute?'音 OFF':'音 ON'}
FX.querySelector('.snd').onclick=e=>{e.stopPropagation();S.mute=!S.mute;save();sndLabel()};
let parts=[],raf=0,spark=0;
function burst(n,cols){const r=FXC.getBoundingClientRect(),cx=r.width/2,cy=r.height*.43;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=2+Math.random()*7;parts.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,l:1,c:cols[i%cols.length],s:2+Math.random()*3.5,st:Math.random()<.4})}}
function loop(){
  const dpr=devicePixelRatio||1,W=FXC.clientWidth,H=FXC.clientHeight;if(FXC.width!=W*dpr){FXC.width=W*dpr;FXC.height=H*dpr}
  const x=FXC.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
  if(spark&&Math.random()<spark)parts.push({x:Math.random()*W,y:-10,vx:(Math.random()-.5)*.6,vy:1+Math.random()*2,l:1.6,c:spark>.5?'#ffe9a8':'#fff',s:1.5+Math.random()*2.5,st:true});
  parts=parts.filter(p=>p.l>0);
  for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=(p.g??.08);p.vx*=.985;p.l-=.011;x.globalAlpha=Math.max(0,Math.min(1,p.l));x.fillStyle=p.c;
    if(p.pt){p.vx+=Math.sin(p.y/28+p.s)*.06;x.save();x.translate(p.x,p.y);x.rotate(p.y/40+p.s);x.beginPath();x.ellipse(0,0,p.s*1.6,p.s*.8,0,0,7);x.fill();x.restore();continue}
    if(p.tr){x.strokeStyle=p.c;x.lineWidth=p.s;x.lineCap='round';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*9,p.y-p.vy*9);x.stroke();continue}
    if(p.b){x.strokeStyle=p.c;x.lineWidth=1.2;x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.stroke();continue}
    if(p.st){x.beginPath();const s=p.s*1.6;x.moveTo(p.x,p.y-s);x.lineTo(p.x+s*.3,p.y-s*.3);x.lineTo(p.x+s,p.y);x.lineTo(p.x+s*.3,p.y+s*.3);x.lineTo(p.x,p.y+s);x.lineTo(p.x-s*.3,p.y+s*.3);x.lineTo(p.x-s,p.y);x.lineTo(p.x-s*.3,p.y-s*.3);x.fill()}
    else x.fillRect(p.x,p.y,p.s,p.s)}
  x.globalAlpha=1;raf=requestAnimationFrame(loop);
}
const BKH='<span class="bkq">?</span><b class="ycb">ヨルコレ</b>';
function cinematic(c,f,force){
  return new Promise(res=>{
    const idx=FORD.indexOf(f);let skip=false,done=false,wake=null;
    const wait=ms=>new Promise(r=>{if(skip)return r();const t=setTimeout(r,ms);wake=()=>{clearTimeout(t);r()}});
    const bk=FX.querySelector('.bk');
    FX.className='';FX.style.setProperty('--c',tcol(idx<2?f:'GOLD'));bk.className='bk shake';bk.innerHTML=BKH;FX.querySelector('.say').className='say';FX.querySelector('.fc').classList.remove('rise');
    FX.querySelector('.fr').innerHTML=card(c,f);
    FX.querySelector('.tt b').innerHTML=[...fname(f)].map((ch,i)=>`<i style="--d:${i}">${esc(ch)}</i>`).join('');
    const big=idx>=5;FX.querySelector('.pillar').classList.remove('go');
    FX.querySelector('.tt span').textContent=`${c.name} ・ ${c.store}`;
    sndLabel();parts=[];spark=0;FX.hidden=false;cancelAnimationFrame(raf);loop();
    const finish=()=>{if(done)return;done=true;FX.hidden=true;FX.querySelector('.say').className='say';cancelAnimationFrame(raf);parts=[];res()};
    let ready=false;
    FX.onclick=()=>{if(ready)finish();else{skip=true;if(wake)wake()}};
    (async()=>{
      const SAY=FX.querySelector('.say');
      const say=(t,cls='')=>{SAY.style.transition='none';SAY.textContent=t;SAY.className='say '+cls;SAY.style.fontSize='';const mw=FX.clientWidth*.9;if(SAY.offsetWidth>mw)SAY.style.fontSize=Math.floor(parseFloat(getComputedStyle(SAY).fontSize)*mw/SAY.offsetWidth*.96)+'px';void SAY.offsetWidth;SAY.style.transition='';SAY.classList.add('on')};
      const hush=()=>{if(SAY.classList.contains('on')){SAY.classList.remove('on');SAY.classList.add('out')}};
      const setC=k=>FX.style.setProperty('--c',k.startsWith('#')?k:tcol(k));
      const pulse=()=>{bk.classList.remove('pulse');void bk.offsetWidth;bk.classList.add('pulse')};
      const quake=async ms=>{FX.classList.add('quake');await wait(ms);FX.classList.remove('quake')};
      const bolt=()=>{const b=FX.querySelector('.bolt');b.style.transform=`scaleX(${Math.random()<.5?-1:1})`;b.classList.remove('go');void b.offsetWidth;b.classList.add('go');const fl=FX.querySelector('.flash');fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');noise(.9,.35,500)};
      let cap=idx;const pick=a=>a[Math.floor(Math.random()*a.length)];
      const climb=async(from,ms)=>{for(let k=from;k<=Math.min(idx,cap);k++){if(skip)break;setC(FORD[k]);pulse();chime(k-1);if(k>=3)say(fname(FORD[k]));await wait(ms)}};
      const PRE={
        promote:async()=>{chime(0);await wait(big?900:650);await climb(3,big?560:420)},
        champagne:async()=>{const fc=FX.querySelector('.fc');fc.classList.remove('rise');void fc.offsetWidth;fc.classList.add('rise');bk.classList.remove('shake');
          say('かんぱーい!');const r=FXC.getBoundingClientRect();
          for(let i=0;i<90;i++)parts.push({x:Math.random()*r.width,y:r.height+Math.random()*120,vx:(Math.random()-.5)*.4,vy:-(1.5+Math.random()*3),g:-.01,l:1.4,c:Math.random()<.5?'#ffe9a8':'#fff',s:2+Math.random()*5,b:1});
          noise(.15,.4,2500);tone(1200,.02,.15,.08,'sine');await wait(1500);fc.classList.remove('rise');await climb(3,380)},
        roulette:async()=>{bk.classList.remove('shake');const seq=[];for(let k=0;k<14;k++)seq.push(FORD[k%7]);for(let k=0;k<=idx;k++)seq.push(FORD[k]);
          for(let i=0;i<seq.length;i++){if(skip)break;setC(seq[i]);say(fname(seq[i]));tone(1400,0,.05,.06,'square');await wait(50+Math.pow(i/seq.length,3)*420)}
          pulse();chime(idx);await wait(500)},
        thunder:async()=>{setC('#8fa8ff');say('ゴゴゴゴ…','dim');tone(55,0,1.2,.2,'sawtooth');await wait(700);bolt();await quake(350);await wait(350);setC(f);bolt();pulse();await quake(350);hush();await wait(300)},
        neon:async()=>{bk.classList.remove('shake');setC('#ff5fa2');say('✦ OPEN ✦','neon');for(let i=0;i<6;i++)tone(118,i*.18,.12,.05,'sawtooth');await wait(1500);hush();await climb(3,360)},
        petals:async()=>{say('薔薇の嵐');const r=FXC.getBoundingClientRect();for(let i=0;i<140;i++)parts.push({x:Math.random()*r.width,y:-20-Math.random()*r.height*.8,vx:(Math.random()-.5)*1.5,vy:1.5+Math.random()*2,g:.005,l:2.2,c:['#ff5fa2','#c9184a','#ff9ac8','#fff'][i%4],s:3+Math.random()*4,pt:1});
          tone(659,0,.5,.06,'sine');tone(880,.25,.6,.06,'sine');await wait(1600);hush();await climb(3,380)},
        disco:async()=>{bk.classList.remove('shake');FX.classList.add('disco');say('PARTY TIME','neon');for(let i=0;i<8;i++){tone(65,i*.25,.18,.25,'sine');if(i%2)noise(.05,.15,6000)}await wait(2000);hush();await climb(3,330)},
        countdown:async()=>{bk.classList.remove('shake');for(const n of ['3','2','1']){if(skip)break;say(n,'huge');tone(880,0,.12,.1,'square');pulse();await wait(650)}hush();tone(1760,0,.3,.1,'square');await wait(200);await climb(3,300)},
        heart:async()=>{FX.classList.add('heart');say('ドキ…ドキ…','dim');for(let i=0;i<4;i++){if(skip)break;tone(60,0,.12,.35,'sine');tone(55,.16,.14,.3,'sine');pulse();await wait(700-i*120)}FX.classList.remove('heart');hush();await climb(3,380)},
        stars:async()=>{bk.classList.remove('shake');say('流れ星に願いを…','dim');const r=FXC.getBoundingClientRect();
          for(let k=0;k<6&&!skip;k++){parts.push({x:r.width*(.3+Math.random()*.9),y:-10,vx:-(6+Math.random()*4),vy:3+Math.random()*3,g:0,l:1.2,c:k%2?'#fff':'#ffe9a8',s:2.2,tr:1});tone(1568+k*120,0,.4,.05,'sine');await wait(260)}
          await wait(500);hush();await climb(3,380)},
        typing:async()=>{bk.classList.remove('shake');const t='運命の出会いは…';for(let i=1;i<=t.length;i++){if(skip)break;say(t.slice(0,i));SAY.classList.add('on');tone(2200,0,.02,.05,'square');await wait(130)}await wait(600);hush();await climb(3,330)},
        blackout:async()=>{bk.classList.remove('shake');bk.classList.add('grey');setC('#7f7a85');say('ノーマル…','dim');await wait(1000);
          hush();tone(440,0,.5,.1,'sawtooth');tone(220,.15,.6,.1,'sawtooth');tone(110,.3,.8,.1,'sawtooth');await wait(450);FX.classList.add('bo');await wait(1300);
          say('……停電?','dim');await wait(900);tone(60,0,.12,.35,'sine');tone(55,.16,.14,.3,'sine');await wait(700);tone(60,0,.12,.35,'sine');tone(55,.16,.14,.3,'sine');await wait(600);
          hush();bk.classList.remove('grey');setC(f);noise(.2,.5,4000);FX.classList.remove('bo');const fl=FX.querySelector('.flash');fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');say('復活!!');await quake(400);await climb(1,240)},
        shatter:async()=>{bk.classList.remove('shake');bk.classList.add('grey');bk.textContent='ハズレ';setC('#7f7a85');say('残念…','dim');tone(330,0,.4,.08,'sine');tone(262,.35,.7,.08,'sine');await wait(1500);
          bk.classList.add('crack','shake');noise(.12,.5,5000);await wait(350);noise(.12,.5,5000);await wait(300);
          const r=FXC.getBoundingClientRect();for(let i=0;i<60;i++){const a=Math.random()*Math.PI*2,v=3+Math.random()*8;parts.push({x:r.width/2,y:r.height*.43,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:i%2?'#cfd7e2':'#7f7a85',s:3+Math.random()*5})}
          noise(.5,.6,7000);bk.className='bk shake';bk.innerHTML=BKH;say('…じゃなかった!!');await quake(450);await climb(2,280)},
        closing:async()=>{bk.classList.remove('shake');bk.classList.add('grey');setC('#7f7a85');say('本日の営業は終了しました','dim');FX.classList.add('closed');[392,330,262,196].forEach((q,i)=>tone(q,i*.3,.5,.08,'sine'));await wait(2000);
          tone(800,0,.06,.15,'square');await wait(220);tone(800,0,.06,.15,'square');await wait(500);say('…と思いきや!');bk.classList.remove('grey');setC(f);FX.classList.remove('closed');noise(.3,.3,3000);await wait(500);await climb(1,260)},
        rewind:async()=>{bk.classList.remove('shake');for(let k=idx;k>=0;k--){if(skip)break;setC(FORD[k]);pulse();tone(300+k*80,0,.2,.07,'sine');await wait(260)}
          bk.classList.add('grey');say('ノーマル…','dim');await wait(1000);FX.classList.add('vhs');say('◀◀ 巻き戻し','red');for(let i=0;i<12;i++)tone(1800-i*90,i*.05,.05,.05,'square');await wait(1100);
          FX.classList.remove('vhs');bk.classList.remove('grey');hush();await climb(1,220)},
        interrupt:async()=>{bk.classList.remove('shake');bk.classList.add('grey');setC('#7f7a85');say('ノーマル…','dim');await wait(1200);
          bk.classList.remove('grey');setC(f);say('ちょっと待った!!','huge');tone(196,0,.25,.2,'sawtooth');tone(147,.05,.3,.2,'square');await quake(600);await wait(400);hush();await climb(2,300)},
        glitch:async()=>{FX.classList.add('glitch');say('ERROR','red');for(let i=0;i<6;i++)setTimeout(()=>noise(.08,.4,8000),i*180);await wait(1300);
          FX.classList.remove('glitch');FX.classList.add('bo');hush();await wait(500);const t='SYSTEM REBOOT…';for(let i=1;i<=t.length;i++){if(skip)break;say(t.slice(0,i),'red');SAY.classList.add('on');tone(2400,0,.02,.04,'square');await wait(70)}
          await wait(400);FX.classList.remove('bo');hush();setC(f);await climb(1,240)},
        /* 普通の演出で一度落ち着かせてから、最後に逆転 */
        combo:async()=>{
          const stop=pick(['GOLD','KIRA','KIRA','HOLO']);cap=FORD.indexOf(stop);
          await PRE[pick(['promote','neon','petals','countdown','heart','stars','typing'])]();
          FX.classList.remove('disco','heart');bk.classList.remove('shake');setC(stop);pulse();
          say(fname(stop)+'…','dim');tone(523,0,.4,.07,'sine');tone(659,.15,.5,.07,'sine');await wait(1300);
          if(!skip)await TWIST[pick(Object.keys(TWIST))]();
          const from=cap+1;cap=idx;hush();await climb(from,260)},
        fakeout:async()=>{bk.classList.remove('shake');bk.classList.add('grey');setC('#7f7a85');say('ノーマル…','dim');tone(262,0,.5,.08,'sine');tone(220,.3,.6,.08,'sine');await wait(1300);
          bk.classList.remove('grey');bk.classList.add('crack','shake');noise(.35,.5,3000);say('…まだだ!');await quake(500);bk.classList.remove('crack');await climb(1,300)}
      };
      const TWIST={
        interrupt:async()=>{say('ちょっと待った!!','huge');tone(196,0,.25,.2,'sawtooth');tone(147,.05,.3,.2,'square');await quake(650);hush();await wait(250)},
        blackout:async()=>{hush();tone(440,0,.5,.1,'sawtooth');tone(220,.15,.6,.1,'sawtooth');tone(110,.3,.8,.1,'sawtooth');await wait(450);FX.classList.add('bo');await wait(1200);
          say('……?','dim');tone(60,0,.12,.35,'sine');tone(55,.16,.14,.3,'sine');await wait(900);hush();noise(.2,.5,4000);FX.classList.remove('bo');
          const fl=FX.querySelector('.flash');fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');say('まだ終わらない!!');await quake(450)},
        crack:async()=>{bk.classList.add('crack','shake');noise(.12,.5,5000);await wait(320);noise(.12,.5,5000);await wait(280);say('…!?');noise(.4,.5,6000);await quake(500);bk.classList.remove('crack')},
        glitch:async()=>{FX.classList.add('glitch');say('ERROR','red');for(let i=0;i<5;i++)setTimeout(()=>noise(.08,.4,8000),i*170);await wait(1200);FX.classList.remove('glitch');hush();
          FX.classList.add('bo');await wait(400);FX.classList.remove('bo');say('…!?')}
      };
      const pats=['promote','champagne','roulette','thunder','neon','petals','disco','countdown','heart','stars','typing'];
      const rev=['fakeout','blackout','shatter','closing','rewind','interrupt','glitch'];
      if(idx<2&&!force){chime(0);await wait(700)}
      else await PRE[force&&PRE[force]?force:(idx>=5?(r=>r<.6?'combo':r<.85?pick(rev):pick(['thunder','disco','champagne','roulette']))(Math.random()):pick(pats))]();FX.classList.remove('disco','heart','bo','bo2','vhs','glitch','closed');
      setC(f);hush();
      if(big&&!skip){
        FX.classList.add('closed');tone(196,0,.3,.15,'sawtooth');await wait(550);
        say('!?','huge');FX.classList.add('quake');tone(110,0,.6,.2,'sawtooth');tone(82,.05,.8,.2,'square');await wait(1000);FX.classList.remove('quake');hush();
        if(f=='SECRET'){bk.classList.remove('shake');bk.textContent='';FX.classList.add('SECRET');[0,.45].forEach(t=>tone(55,t,.35,.25,'sine'));await wait(1000)}
        const fl0=FX.querySelector('.flash');
        for(let k=0;k<3&&!skip;k++){fl0.classList.remove('go');void fl0.offsetWidth;fl0.classList.add('go');tone(880+k*220,0,.15,.08,'square');await wait(220)}
      }
      FX.className=f+' open'+(big?' big':'');bk.classList.remove('shake');
      if(big){const pl=FX.querySelector('.pillar');pl.classList.remove('go');void pl.offsetWidth;pl.classList.add('go')}
      const fl=FX.querySelector('.flash');fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');
      if(idx<2){tone(idx?784:659,0,.35,.08,'sine');tone(idx?1047:880,.12,.45,.07,'sine')}else fanfare(idx);
      const cols=f=='PRISM'?['#ff7ab6','#ffd36b','#7bf0d9','#8fa8ff','#fff']:f=='SECRET'?['#ffe9a8','#fff4c8','#b88a2a','#fff']:[tcol(f),'#fff'];
      burst([12,25,40,70,100,150,220][idx],cols);spark=f=='SECRET'?.9:f=='PRISM'?.35:idx>=3?.12:0;
      if(big){const r=FXC.getBoundingClientRect();for(let k=0;k<6;k++)setTimeout(()=>{if(done)return;const bx=r.width*(.15+Math.random()*.7),by=r.height*(.12+Math.random()*.45);for(let i=0;i<70;i++){const a=Math.random()*Math.PI*2,v=1.5+Math.random()*5;parts.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:cols[(i+k)%cols.length],s:2+Math.random()*2.5,st:i%3==0})}tone(300+Math.random()*500,0,.25,.05,'sine')},600+k*380)}
      await new Promise(r=>setTimeout(r,big?1400:500));ready=true;
    })();
  });
}
async function pull(cnt,opt={}){if(isLoading())return;
  if(opt.fortune){if(S.fortune==jstDay(Date.now()))return;}
  if(!regOpen(region))region='all';
  const pool=opt.pool||(region=='all'?CAST:CAST.filter(c=>c.r==region));
  const rn=opt.title||(region=='all'?'全国':REGIONS.find(r=>r.id==region).n);
  if(!pool.length){$('#res').hidden=false;$('#restitle').textContent=`${rn}にはまだ掲載キャストがいません`;$('#gres').innerHTML='';return}
  const got=Array.from({length:cnt},()=>roll(pool));if(cnt==10&&!got.some(g=>FORD.indexOf(g.f)>=2)){const g=roll(pool,2);if(g)got[9]=g}
  if(opt.fortune){if(!got.some(g=>FORD.indexOf(g.f)>=3)){const g=roll(pool,3);if(g)got[9]=g}S.fortune=jstDay(Date.now());drawFortune()}
  got.forEach(g=>{const o=S.own[g.c.id];g.isNew=!o;if(!o)S.own[g.c.id]={n:1,t:Date.now(),seen:false};else o.n++});
  S.pulls+=cnt;save();total();
  const topI=Math.max(...got.map(g=>FORD.indexOf(g.f)));
  if(!RM.matches){const bs=['#p1','#p10','#r1','#r10','#pf','#bn1','#bn10'].map(x=>$(x)).filter(Boolean);bs.forEach(b=>b.disabled=true);await reveal(got,opt.fortune?'今日の運勢10連':rn);bs.forEach(b=>b.disabled=false);drawFortune()}
  const tp=FORD[Math.max(...got.map(g=>FORD.indexOf(g.f)))];
  $('#restitle').textContent=`${opt.fortune?'今日の運勢10連':rn+'から'+cnt+'枚'} ・ 最高 ${fname(tp)}`;
  $('#gres').classList.toggle('noname',got.length>1);$('#gres').innerHTML=got.map(({c,f,isNew},i)=>`<div class="gcell">${card(c,f,{btn:1,cls:'pop',style:`animation-delay:${i*.05}s`})}${isNew?'<span class="pk-new sm">NEW</span>':''}</div>`).join('');
  const top=got.slice().sort((a,b)=>FORD.indexOf(b.f)-FORD.indexOf(a.f))[0];
  prepShare(top.c,top.f);
  drawSync();
  if(FORD.indexOf(top.f)>=2&&CLOUD.state=='anon'&&!S.regBonus&&!S.regAsked){S.regAsked=true;save();const n=$('#syncnudge');if(n)n.hidden=false}
  $('#res').hidden=false;
  $('#res').scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'start'});
}
function drawFortune(){const b=$('#pf');if(!b)return;const done=S.fortune==jstDay(Date.now());b.disabled=done;b.querySelector('small').textContent=done?'今日の分は引きました・0時にまた引けます':'1日1回・キラ以上1枚確定'}
{const b=$('#pf');if(b)b.onclick=()=>pull(10,{fortune:true});drawFortune()}
$('#p1').onclick=()=>pull(1);$('#p10').onclick=()=>pull(10);$('#r1').onclick=()=>pull(1);$('#r10').onclick=()=>pull(10);
$('#gres').onclick=e=>{const c=e.target.closest('.card');if(c)openCard(c.dataset.id)};


/* ---------- 今週のガチャ(毎週金曜20時に切り替わる期間限定ガチャ) ---------- */
const BN_MIN=4,BN_EPOCH=Date.UTC(2026,0,2,11);/* 2026-01-02(金)20時JST */
/* コードで決めておく今週のガチャ(管理画面のガチャが読めないときも出る。管理画面で組んだものが同じ期間にあればそちらが優先) */
const FIXED_BANNERS=[{id:'m_fx_newyear2027',title:'お正月ガチャ',sub:'新年最初のガチャ。錦のキャストが出ます',ids:["3aPsiT684TTjAo3FfDgQ", "822qQqQF6NILZNVGENM5", "EHbAkV61FRcySrbYdhJF", "KDWGCe2I5o4PwxcJgkRw", "RCJ6eoF2vW6w6ecuSgoU", "duZPBisxO50f49ugztUz", "gjladYoarXoc5Lw03nuI", "jmId39gZXR9wavtTij0O", "k55LK2Lz9KJKlk8SF5dL", "p9MqxxQdsHP5oXYmZpAn", "sc1ytMh33eWUtUPrT8Ub", "yAtDTUBQ7LSXRbyYLLcr"],kind:'',start:Date.UTC(2027,0,1,11),end:Date.UTC(2027,0,8,11),fixed:1}];
let BANNERS=[],BN=null;const BR={run:false,stop:false};
const weekStart=()=>nextDrop()-7*DAY;
function bnCands(){const c=[],seen=new Set(),ref=weekStart();/* 週の途中でテーマが変わらないよう、新人・誕生月は週の始まりの時点で判定 */
  const add=(id,title,sub,f,kind='')=>{if(seen.has(id))return;const cs=CASTS.filter(f);if(cs.length>=BN_MIN){seen.add(id);c.push({id,title,sub,ids:cs.map(x=>x.id),kind,auto:1})}};
  add('new','新人ガチャ','掲載から30日以内のキャストだけが出ます',x=>x.at&&ref-x.at<30*DAY&&ref>=x.at);
  const m=new Date(ref+JST).getUTCMonth()+1;add('bm'+m,`${m}月生まれガチャ`,`${m}月が誕生日のキャストだけが出ます`,x=>x.bday&&+x.bday.slice(0,2)==m);
  for(const [k,[nm,t]] of Object.entries(KIND2))add('k'+t,`${nm}ガチャ`,`${nm}の写真があるキャストだけが出ます`,x=>tiersOf(x).includes(t),t);
  const ar={};CASTS.forEach(x=>{const k=x.pref+'|'+x.area;ar[k]=(ar[k]||0)+1});
  Object.keys(ar).forEach(k=>{const [pf,an]=k.split('|');add('a'+k,`${an}ガチャ`,`${pf}・${an}のキャストだけが出ます`,x=>x.pref==pf&&x.area==an)});
  TAGS.forEach(t=>add('t'+t,`${t}ガチャ`,`「${t}」のキャストだけが出ます`,x=>(x.tags||[]).includes(t)));
  return c.sort((x,y)=>hashI(x.id)-hashI(y.id)||(x.id<y.id?-1:1))}
function curBanner(){const now=Date.now();
  const m=BANNERS.filter(b=>b.start<=now&&now<b.end).sort((x,y)=>y.start-x.start)[0]||FIXED_BANNERS.filter(b=>b.start<=now&&now<b.end)[0];
  if(m){const ids=m.ids.map(i=>'g_'+i).filter(i=>CASTS.some(c=>c.id==i));if(ids.length)return{...m,ids,auto:0}}
  const cs=bnCands();const ws=weekStart();
  if(!cs.length)return{id:'all',title:'全員集合ガチャ',sub:'掲載中のキャスト全員が出ます',ids:CASTS.map(x=>x.id),kind:'',start:ws,end:ws+7*DAY,auto:1};
  const w=Math.floor((ws-BN_EPOCH)/(7*DAY));return{...cs[((w%cs.length)+cs.length)%cs.length],start:ws,end:ws+7*DAY}}
const bnPool=b=>CAST.filter(x=>b.ids.includes(x.castId)&&(!b.kind||x.rar=='N'||x.rar==b.kind));
const bnTop=pool=>pool.reduce((a,x)=>FORD.indexOf(x.rar)>FORD.indexOf(a)?x.rar:a,'N');
function bnProb(pool,t){const have=new Set(pool.map(x=>x.rar));const fs=FIN.filter(([k])=>have.has(k));const sum=fs.reduce((a,b)=>a+b[1],0);const f=fs.find(a=>a[0]==t);return f&&sum?f[1]/sum:0}
const bnKey=b=>b.id+'@'+b.start;
function parseBanner(id,x,rest){const v=k=>{const f=x[k];if(!rest)return f;if(!f)return undefined;if('stringValue' in f)return f.stringValue;if('integerValue' in f)return Number(f.integerValue);if('doubleValue' in f)return f.doubleValue;if('arrayValue' in f)return (f.arrayValue.values||[]).map(e=>e.stringValue).filter(Boolean);return undefined};
  const title=str(v('title'),24),ids=Array.isArray(v('ids'))?v('ids').filter(i=>typeof i=='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(i)).slice(0,300):[],start=Number(v('start'))||0,end=Number(v('end'))||0,kind=FORD.includes(v('kind'))?v('kind'):'';
  if(!title||!ids.length||!(end>start))return null;return{id:'m_'+id,_id:id,title,sub:str(v('sub'),40)||'今週だけの特別なガチャ',ids,kind,start,end}}
function drawBanner(){const el=$('#bn');if(!el)return;if(isLoading()||!CASTS.length||!REAL.length){el.hidden=true;return}
  BN=curBanner();const pool=bnPool(BN);if(!pool.length){el.hidden=true;return}el.hidden=false;
  const top=bnTop(pool),p=bnProb(pool,top);
  $('#bnT').textContent=BN.title;$('#bnS').textContent=`${BN.sub}(${BN.ids.length}人)`;
  $('#bnL').textContent=`${fmtLeft(BN.end-Date.now())}で終了 ・ 次のガチャは金曜20時`;try{drawStack(BN.ids)}catch(e){}
  const faces=BN.ids.map(id=>CASTS.find(c=>c.id==id)).filter(Boolean).slice(0,8);
  $('#bnF').innerHTML=faces.map(c=>`<span class="bnf" title="${esc(c.name)}">${esc(c.name)}</span>`).join('')+(BN.ids.length>8?`<span class="bnf more">ほか${BN.ids.length-8}人</span>`:'');
}
{const g=$('#bn1');if(g){
  $('#bn1').onclick=()=>{if(BN)pull(1,{pool:bnPool(BN),title:BN.title})};$('#bn10').onclick=()=>{if(BN)pull(10,{pool:bnPool(BN),title:BN.title})};
  setInterval(()=>{try{drawBanner()}catch(e){}},60000)}}

/* ---------- 管理画面: 今週のガチャを組む ---------- */
let BN_ERR='';
const toLocalDT=t=>{const d=new Date(t+JST);return d.toISOString().slice(0,16)};
const fromLocalDT=v=>{const t=Date.parse(v+':00Z');return isNaN(t)?0:t-JST};
function bnRule(type,val){switch(type){
  case 'area':{const [pf,an]=val.split('|');return{f:x=>x.pref==pf&&x.area==an,title:`${an}ガチャ`,sub:`${pf}・${an}のキャストだけが出ます`}}
  case 'tag':return{f:x=>(x.tags||[]).includes(val),title:`${val}ガチャ`,sub:`「${val}」のキャストだけが出ます`};
  case 'kind':{const e=Object.values(KIND2).find(k=>k[1]==val);return{f:x=>tiersOf(x).includes(val),kind:val,title:`${e?e[0]:val}ガチャ`,sub:`${e?e[0]:val}の写真があるキャストだけが出ます`}}
  case 'bm':return{f:x=>x.bday&&+x.bday.slice(0,2)==+val,title:`${val}月生まれガチャ`,sub:`${val}月が誕生日のキャストだけが出ます`};
  case 'new':return{f:x=>x.at&&Date.now()-x.at<30*DAY,title:'新人ガチャ',sub:'掲載から30日以内のキャストだけが出ます'};
  default:return{f:x=>val.split(',').includes(x.id),title:'今週の特別ガチャ',sub:'運営が選んだキャストだけが出ます'}}}
function renderBnAdmin(){const el=$('#bnAdmin');if(!el)return;const now=Date.now(),cur=curBanner();
  const ws=weekStart(),cs=bnCands(),w0=Math.floor((ws-BN_EPOCH)/(7*DAY));
  const plan=[0,1,2,3].map(k=>{const st=ws+k*7*DAY;const m=BANNERS.find(b=>b.start<=st+1&&st+1<b.end);const a=cs.length?cs[(((w0+k)%cs.length)+cs.length)%cs.length]:null;return{st,b:m||a,man:!!m}});
  const areas=[...new Set(REAL.map(x=>x.pref+'|'+x.area))];
  const opts={area:areas.map(k=>[k,k.replace('|','・')]),tag:TAGS.map(t=>[t,t]),kind:Object.values(KIND2).map(([n,t])=>[t,n]),bm:[...Array(12)].map((_,i)=>[String(i+1),`${i+1}月`]),new:[['30','掲載30日以内']]};
  el.innerHTML=`<p style="margin:0 0 6px">いま出ているガチャ: <b>${esc(cur.title)}</b>(${cur.ids.length}人・${cur.auto?'自動':'手動'})</p>
  <p class="note" style="margin:0 0 10px">何も組まなければ、毎週金曜20時にエリア・タイプ・写真の種類・誕生月・新人の中から${BN_MIN}人以上そろうテーマへ自動で切り替わります。手動で組んだガチャはその期間だけ優先されます。</p>
  <div class="note" style="margin:0 0 12px">${plan.map(p=>`<div>${new Date(p.st+JST).toISOString().slice(5,10).replace('-','/')}(金)〜 ${p.b?esc(p.b.title)+(p.man?'(手動)':'(自動)'):'—'}</div>`).join('')}</div>
  ${BANNERS.length?`<div class="rows">${BANNERS.slice().sort((a,b)=>a.start-b.start).map(b=>`<div class="row" style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap"><span><b>${esc(b.title)}</b> ${b.ids.length}人 ・ ${toLocalDT(b.start).replace('T',' ')} 〜 ${toLocalDT(b.end).replace('T',' ')}${b.end<now?' (終了)':''}</span><button type="button" data-bndel="${esc(b._id)}">削除</button></div>`).join('')}</div>`:''}
  <details style="margin-top:12px"><summary><b>ガチャを組む</b></summary>
  <div class="two" style="margin-top:10px"><label>対象の決め方<select id="bnType"><option value="area">エリア</option><option value="tag">タイプ</option><option value="kind">写真の種類</option><option value="bm">誕生月</option><option value="new">新人</option><option value="pick">キャストを選ぶ</option></select></label><label>中身<select id="bnVal"></select></label></div>
  <div id="bnPick" hidden style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">${REAL.map(c=>`<label style="display:flex;gap:4px;align-items:center;font-size:13px"><input type="checkbox" value="${esc(c.id)}">${esc(c.name)}</label>`).join('')}</div>
  <div class="two"><label>タイトル(24文字まで)<input id="bnTitle" maxlength="24"></label><label>ひと言(40文字まで)<input id="bnSub" maxlength="40"></label></div>
  <div class="two"><label>開始<input type="datetime-local" id="bnStart" value="${toLocalDT(nextDrop())}"></label><label>終了<input type="datetime-local" id="bnEnd" value="${toLocalDT(nextDrop()+7*DAY)}"></label></div>
  <p class="note" id="bnCount"></p>
  <div class="btns"><button class="main" type="button" id="bnSave">このガチャを保存</button></div><p class="note" id="bnMsg">${BN_ERR=='permission-denied'?'保存するには、Firebaseのルールに「banners」の設定を追加して公開してください。':''}</p></details>`;
  const fill=()=>{const t=$('#bnType').value;$('#bnPick').hidden=t!='pick';$('#bnVal').parentElement.hidden=t=='pick'||t=='new';$('#bnVal').innerHTML=(opts[t]||[]).map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join('');upd(true)};
  const ids=()=>{const t=$('#bnType').value,v=t=='pick'?[...el.querySelectorAll('#bnPick input:checked')].map(i=>i.value).join(','):$('#bnVal').value;const r=bnRule(t,v);return{r,list:REAL.filter(r.f)}};
  const upd=reset=>{const {r,list}=ids();if(reset){$('#bnTitle').value=r.title;$('#bnSub').value=r.sub}$('#bnCount').textContent=`対象 ${list.length}人${list.length<BN_MIN?`(${BN_MIN}人以上がおすすめです)`:''}`};
  $('#bnType').onchange=fill;$('#bnVal').onchange=()=>upd(true);$('#bnPick').onchange=()=>upd(false);fill();
  $('#bnSave').onclick=async()=>{const {r,list}=ids();const st=fromLocalDT($('#bnStart').value),en=fromLocalDT($('#bnEnd').value),title=$('#bnTitle').value.trim(),sub=$('#bnSub').value.trim(),m=$('#bnMsg');
    if(!title)return m.textContent='タイトルを入れてください';if(!list.length)return m.textContent='対象のキャストがいません';if(!(en>st))return m.textContent='終了は開始より後にしてください';
    try{const {fs,F}=FB;await F.addDoc(F.collection(fs,'banners'),{title,sub,ids:list.map(c=>c._id),kind:r.kind||'',start:st,end:en,at:Date.now()});m.textContent='保存しました'}catch(e){console.error(e);m.textContent=e&&e.code=='permission-denied'?'保存できませんでした。Firebaseのルールに「banners」の設定を追加して公開してください。':'保存できませんでした('+((e&&e.code)||'error')+')'}};
  el.querySelectorAll('[data-bndel]').forEach(b=>b.onclick=async()=>{if(!confirm('このガチャを削除しますか?'))return;try{const {fs,F}=FB;await F.deleteDoc(F.doc(fs,'banners',b.dataset.bndel))}catch(e){alertBox('削除できませんでした('+((e&&e.code)||'error')+')')}});
}
/* dex */
let dsort=(S.dex&&S.dex.sort)||'rar',downed=(S.dex&&S.dex.owned)||'all',drar=(S.dex&&S.dex.rar)||'all',dview=(S.dex&&S.dex.view)||'cast',DF={style:'',hairc:'',hairl:'',height:'',tag:''};
const saveDex=()=>{S.dex={sort:dsort,owned:downed,rar:drar,view:dview};save()};
const rIdx=c=>REGIONS.findIndex(r=>r.id==c.r);
const SORTS={
  rar:(a,b)=>FORD.indexOf(b.rar)-FORD.indexOf(a.rar)||a.name.localeCompare(b.name,'ja'),
  new:(a,b)=>((S.own[b.id]&&S.own[b.id].t)||0)-((S.own[a.id]&&S.own[a.id].t)||0)||SORTS.rar(a,b),
  cnt:(a,b)=>((S.own[b.id]&&S.own[b.id].n)||0)-((S.own[a.id]&&S.own[a.id].n)||0)||SORTS.rar(a,b),
  name:(a,b)=>a.name.localeCompare(b.name,'ja'),
  area:(a,b)=>rIdx(a)-rIdx(b)||PREFS.indexOf(a.pref)-PREFS.indexOf(b.pref)||SORTS.rar(a,b)
};
/* 一覧を少しずつ描画する: 最初に36枚、スクロールで続きを追加 */
function chunked(el,list,fn,step=36){if(el._io)el._io.disconnect();el.innerHTML='';let i=0;const sent=document.createElement('div');sent.className='sentinel';
  const more=()=>{const end=Math.min(list.length,i+step);sent.remove();el.insertAdjacentHTML('beforeend',list.slice(i,end).map(fn).join(''));i=end;if(i<list.length)el.appendChild(sent)};
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))more()},{rootMargin:'800px'});io.observe(sent);el._io=io;more()}
const debounce=(f,ms=180)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>f(...a),ms)}};
/* 図鑑: 名前の横にSNSへのリンク */
const IC_IG='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.3" fill="currentColor"/></svg>';
const IC_TT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.2a3.3 3.3 0 1 1-3.3-3.3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
function snsIcons(c){const a=[];if(okHandle(c.ig))a.push(`<a class="sn ig" href="https://www.instagram.com/${encodeURIComponent(c.ig)}/" target="_blank" rel="noopener" aria-label="${esc(c.name)}のInstagram">${IC_IG}</a>`);
  if(okHandle(c.tt))a.push(`<a class="sn tt" href="https://www.tiktok.com/@${encodeURIComponent(c.tt)}" target="_blank" rel="noopener" aria-label="${esc(c.name)}のTikTok">${IC_TT}</a>`);
  return a.length?`<div class="dsns">${a.join('')}</div>`:''}
/* 図鑑 = 全キャストから好みのタイプを探す場所。出会っていない子も名前と雰囲気は見える */
const dfMatch=c=>(!DF.style||c.style==DF.style)&&(!DF.hairc||c.hairc==DF.hairc)&&(!DF.hairl||c.hairl==DF.hairl)&&(!DF.height||c.height==DF.height)&&(!DF.tag||(c.tags||[]).includes(DF.tag));
const dqMatch=(c,q)=>!q||(c.name+c.store+c.pref+c.area+(c.style||'')+(c.tags||[]).join('')).toLowerCase().includes(q);
const castOwned=c=>CAST.filter(x=>x.castId==c.id&&S.own[x.id]);
function dexChips(id,key,arr){const e=$(id);if(e)e.innerHTML=[['','すべて'],...arr.map(t=>[t,t])].map(([k,n])=>`<button type="button" data-dk="${key}" data-dv2="${esc(k)}" aria-pressed="${(DF[key]||'')==k}">${esc(n)}</button>`).join('')}
function renderDex(){
  const q=$('#q').value.trim().toLowerCase();
  const own=CAST.filter(c=>S.own[c.id]).length,pct=CAST.length?Math.floor(own/CAST.length*100):0;
  $('#dexn').textContent=`${own} / ${CAST.length}`;$('#ringp').textContent=pct+'%';
  $('#ringv').setAttribute('stroke-dasharray',`${pct} 100`);
  $('#rarbar').innerHTML=FORD.slice().reverse().map(k=>{const all=CAST.filter(c=>c.rar==k);if(!all.length)return '';const g=all.filter(c=>S.own[c.id]).length;
    return `<div class="rcell${g==all.length?' done':''}"><span class="rate"><b style="background:${LG[k]}">${fname(k)}</b></span><span>${g}<small>/${all.length}</small></span></div>`}).join('');
  $('#prog').innerHTML=REGIONS.map(r=>{const all=CAST.filter(c=>c.r==r.id),g=all.filter(c=>S.own[c.id]).length;return `<div>${r.n} <span class="note">${g}/${all.length}</span><b><i style="width:${all.length?g/all.length*100:0}%"></i></b></div>`}).join('');
  $('#dregions').innerHTML=chipList(dregion);
  dexChips('#dstyle','style',STYLES);dexChips('#dtag','tag',TAGS);
  $('#drar').innerHTML=[['all','全レア'],...FORD.slice().reverse().filter(k=>CAST.some(c=>c.rar==k)).map(k=>[k,fname(k)])].map(([k,n])=>`<button data-k="${k}" aria-pressed="${k==drar}">${n}</button>`).join('');
  document.querySelectorAll('#downed button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o==downed));
  document.querySelectorAll('#dview button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dv==dview));
  $('#dsort').value=dsort;
  const fs=[downed=='have'?'持っている':downed=='not'?'まだ':'',drar!='all'?fname(drar):'',dregion!='all'?REGIONS.find(r=>r.id==dregion).n:'',DF.style,DF.tag].filter(Boolean);
  $('#fsum').textContent=fs.length?fs.join('・'):'すべて表示';$('#fsum').classList.toggle('on',fs.length>0);
  if(dview=='cast'){
    let list=CASTS.filter(c=>(dregion=='all'||c.r==dregion)&&dfMatch(c)&&dqMatch(c,q)&&(drar=='all'||tiersOf(c).includes(drar)));
    if(downed=='have')list=list.filter(c=>castOwned(c).length);else if(downed=='not')list=list.filter(c=>!castOwned(c).length);
    const met=list.filter(c=>castOwned(c).length).length;
    $('#dcount').textContent=list.length?`${fs.length||q?'この条件で ':''}${list.length}人中 ${met}人と出会った`:'';
    const so={name:(a,b)=>a.name.localeCompare(b.name,'ja'),new:(a,b)=>(b.at||0)-(a.at||0),area:(a,b)=>rIdx(a)-rIdx(b)||PREFS.indexOf(a.pref)-PREFS.indexOf(b.pref)};
    list.sort((a,b)=>(castOwned(b).length?1:0)-(castOwned(a).length?1:0)||(so[dsort]||so.new)(a,b));
    if(!list.length){$('#dex').innerHTML=`<div class="empty">条件に合うキャストはいません</div>`;return}
    chunked($('#dex'),list,c=>{const ow=castOwned(c),all=tiersOf(c).length,ph=tierPhoto(c,'N');
      return `<div class="dcell dcast ${ow.length?'met':'unmet'}"><button type="button" class="dct" data-cast="${esc(c.id)}"><span class="dct-ph">${okPhoto(ph)?`<img alt="" loading="lazy" src="${esc(ph)}">`:portrait(c)}</span>${ow.length?'':'<span class="dct-lock">まだ出会っていない</span>'}<span class="dct-b"><b>${esc(c.name)}</b><small>${esc(c.area)}${c.style?' ・ '+esc(c.style):''}</small><em>${ow.length}/${all}枚</em></span></button></div>`});
    return}
  let list=CAST.filter(c=>(dregion=='all'||c.r==dregion)&&(drar=='all'||c.rar==drar)&&dfMatch(c)&&dqMatch(c,q));
  if(downed=='have')list=list.filter(c=>S.own[c.id]);else if(downed=='not')list=list.filter(c=>!S.own[c.id]);
  const got=list.filter(c=>S.own[c.id]).length;$('#dcount').textContent=list.length?`${fs.length||q?'この条件で ':''}${got} / ${list.length}枚`:'';
  list.sort(SORTS[dsort]||SORTS.rar);
  if(!list.length){$('#dex').innerHTML=`<div class="empty">${downed=='have'?'まだカードがありません':'条件に合うカードはありません'}</div>`;return}
  chunked($('#dex'),list,c=>{const o=S.own[c.id];
    if(!o){const ph=tierPhoto(c,'N');return `<div class="dcell"><button type="button" class="card back unk peek" data-cast="${esc(c.castId)}" style="--uc:${tcol(c.rar)}">${okPhoto(ph)?`<img class="pk-ph" alt="" loading="lazy" src="${esc(ph)}">`:''}<span class="ul">${fname(c.rar)}</span><span class="un">${esc(c.name)}</span><span class="ua">${esc(c.area)}</span></button></div>`}
    const sn=snsIcons(c);return `<div class="dcell ${sn?'has-sns':''}">${card(c,c.rar,{btn:1})}${sn}${o.n>1?`<span class="dn">×${o.n}</span>`:''}${o.seen?'':'<span class="dnew">NEW</span>'}</div>`});
}
/* まだ出会っていない子: 名前と雰囲気、プロフィール、その子が出るガチャへ */
function openUnmet(c){const ph=tierPhoto(c,'N'),inBn=BN&&BN.ids.includes(c.id),tags=(c.tags||[]);
  $('#mbox').innerHTML=`<div class="um"><div class="um-ph">${okPhoto(ph)?`<img alt="" src="${esc(ph)}">`:portrait(c)}<span class="dct-lock">まだ出会っていない</span></div>
  <div class="um-b"><h3>${esc(c.name)}</h3><p class="note">${esc(c.store)} ・ ${esc(c.pref)}${esc(c.area)}</p>
  ${[c.style].filter(Boolean).length||tags.length?`<div class="nt-like">${[c.style,...tags].filter(Boolean).map(t=>`<i>${esc(t)}</i>`).join('')}</div>`:''}
  ${c.msg?`<p>「${esc(c.msg)}」</p>`:''}${snsIcons(c).replace('class="dsns"','class="msns"')}
  <p class="note">ガチャで引くと、カードとして図鑑に入ります(全${tiersOf(c).length}枚)</p>
  <div class="btns"><button type="button" class="main" id="umgo">${inBn?`今週の「${esc(BN.title)}」で引く`:'この子が出るガチャを引く'}</button><button type="button" id="mx">閉じる</button></div></div></div>`;
  $('#modal').hidden=false;$('#mx').onclick=()=>$('#modal').hidden=true;
  $('#umgo').onclick=()=>{$('#modal').hidden=true;show('gacha');
    if(inBn){$('#bn').scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'start'});return}
    region=regOpen(c.r)?c.r:'all';drawChips();document.querySelector('.stage').scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'start'})}}
function goDex(o={}){DF={style:'',hairc:'',hairl:'',height:'',tag:o.tag||''};dregion=o.reg||'all';$('#q').value=o.q||'';dview='cast';show('dex');scrollTo(0,0)}
$('#q').oninput=debounce(renderDex);
$('#dsort').onchange=e=>{dsort=e.target.value;saveDex();renderDex()};
$('#downed').onclick=e=>{const b=e.target.closest('[data-o]');if(b){downed=b.dataset.o;saveDex();renderDex()}};
$('#freset').onclick=()=>{downed='all';drar='all';dregion='all';DF={style:'',hairc:'',hairl:'',height:'',tag:''};saveDex();renderDex()};
$('#dview').onclick=e=>{const b=e.target.closest('[data-dv]');if(b){dview=b.dataset.dv;saveDex();renderDex()}};
['#dstyle','#dhairc','#dhairl','#dheight','#dtag'].forEach(id=>{const el=$(id);if(el)el.onclick=e=>{const b=e.target.closest('[data-dk]');if(b){DF[b.dataset.dk]=b.dataset.dv2;renderDex()}}});
$('#drar').onclick=e=>{const b=e.target.closest('[data-k]');if(b){drar=b.dataset.k;saveDex();renderDex()}};
$('#dregions').onclick=e=>{const b=e.target.closest('[data-r]');if(b){dregion=b.dataset.r;renderDex()}};
$('#dex').onclick=e=>{const u=e.target.closest('[data-cast]');if(u){e.stopPropagation();const c=CASTS.find(x=>x.id==u.dataset.cast);if(!c)return;const ow=castOwned(c);if(ow.length){const b=ow.sort((x,y)=>FORD.indexOf(y.rar)-FORD.indexOf(x.rar))[0];openCard(b.id)}else openUnmet(c);return}const c=e.target.closest('.card[data-id]');if(c)openCard(c.dataset.id)};

/* detail */
function openCard(id){
  const c=byId[id],o=S.own[id];if(!c||!o)return;if(!o.seen){o.seen=true;save();if(!$('#v-dex').hidden)setTimeout(renderDex,0)}
  const sns='';
  $('#mbox').innerHTML=`${card(c,best(id))}<div><div class="mh"><h3>${esc(c.name)}</h3>${snsIcons(c).replace('class="dsns"','class="msns"')}</div><div class="cp">「${esc(c.msg||'よろしくお願いします')}」</div>
  <dl><dt>お店</dt><dd>${esc(c.store)}</dd><dt>エリア</dt><dd>${esc(c.pref)}・${esc(c.area)}</dd><dt>引いた回数</dt><dd>${o.n}回</dd><dt>レア度</dt><dd>${fname(best(id))}</dd></dl>
  <div class="vhd">このキャストのカード <b>${tiersOf(c).filter(t=>S.own[c.castId+':'+t]).length}/${tiersOf(c).length}</b></div>
  <div class="vrow">${tiersOf(c).map(t=>{const k=c.castId+':'+t,h=!!S.own[k];return `<button class="vchip${h?' on':''}${t==c.rar?' cur':''}" style="--vc:${tcol(t)}" ${h?`data-open="${esc(k)}"`:'disabled'}>${h?fname(t):'？'}</button>`}).join('')}</div>
  <div class="btns"><button class="main" data-share>シェア</button>${sns}<button id="mx">閉じる</button></div>
  ${id.startsWith('s')?'<p class="note">架空のサンプルキャストです。</p>':''}</div>`;
  $('#modal').hidden=false;$('#mx').onclick=()=>$('#modal').hidden=true;
  prepShare(c,best(id));
}
$('#modal').onclick=e=>{if(e.target.id=='modal'){$('#modal').hidden=true;return}const v=e.target.closest('[data-open]');if(v)openCard(v.dataset.open)};
document.addEventListener('keydown',e=>{if(e.key=='Escape')$('#modal').hidden=true});

/* ---------- カードを傾ける(指・マウスの位置で光と角度が変わる) ---------- */
{const SEL='.card.f-GOLD,.card.f-KIRA,.card.f-HOLO,.card.f-PRISM,.card.f-SECRET';let cur=null;
const reset=c=>{if(!c)return;c.classList.remove('tilt');c.style.removeProperty('--rx');c.style.removeProperty('--ry')};
const move=e=>{const c=e.target.closest&&e.target.closest(SEL);if(c!==cur){reset(cur);cur=null}
  if(!c||c.closest('.stack')||RM.matches)return;cur=c;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  if(x<0||x>1||y<0||y>1){reset(c);cur=null;return}
  c.classList.add('tilt');c.style.setProperty('--mx',(x*100).toFixed(1)+'%');c.style.setProperty('--my',(y*100).toFixed(1)+'%');
  c.style.setProperty('--ry',((x-.5)*16).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y)*16).toFixed(2)+'deg')};
document.addEventListener('pointermove',move,{passive:true});
document.addEventListener('pointerdown',move,{passive:true});
['pointerup','pointercancel','pointerleave'].forEach(t=>document.addEventListener(t,()=>{reset(cur);cur=null},{passive:true}));}

/* ---------- シェア画像 ---------- */
let SHARE=null;
function loadImg(src){return new Promise((ok,ng)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ng;i.src=src})}
function svgSrc(c){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(portrait(c).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="500" height="700" '))}
function photoSrc(c){if(okPhoto(c.photo))return c.photo.startsWith('data:')?c.photo:'/api/img?u='+encodeURIComponent(c.photo);return svgSrc(c)}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
async function shareImage(c,f,n){
  const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),col=tcol(f);
  let g=x.createRadialGradient(W/2,H*.42,40,W/2,H*.45,H*.85);g.addColorStop(0,'#4a1a40');g.addColorStop(1,'#0b040b');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.translate(W/2,H*.46);x.globalAlpha=.16;x.fillStyle=col;for(let i=0;i<24;i++){x.rotate(Math.PI/12);x.beginPath();x.moveTo(0,0);x.lineTo(-45,-1300);x.lineTo(45,-1300);x.fill()}x.restore();
  for(let i=0;i<80;i++){x.globalAlpha=Math.random()*.7+.2;x.fillStyle=i%3?'#fff':col;x.beginPath();x.arc(Math.random()*W,Math.random()*H,Math.random()*2.6+.8,0,7);x.fill()}x.globalAlpha=1;
  try{await document.fonts.ready}catch(e){}
  const M='"Shippori Mincho", serif',G='"Zen Kaku Gothic New", sans-serif';
  x.textAlign='center';
  const tg=x.createLinearGradient(W*.2,0,W*.8,0);tg.addColorStop(0,'#ff9ad5');tg.addColorStop(.35,'#b69cff');tg.addColorStop(.65,'#8ee8ff');tg.addColorStop(1,'#ffd59a');x.fillStyle=tg;x.font=`800 70px ${M}`;x.fillText('ヨルコレ',W/2,122);
  x.fillStyle='#d9c9cc';x.font=`700 30px ${G}`;x.fillText(`${c.pref}・${c.area}で出会った`,W/2,176);
  const cw=600,ch=840,cx=(W-cw)/2,cy=215;
  x.save();x.shadowColor=col;x.shadowBlur=70;rr(x,cx,cy,cw,ch,38);x.fillStyle='#000';x.fill();x.restore();
  const fg=x.createLinearGradient(cx,cy,cx+cw,cy+ch);
  const fc={PRISM:['#ff7ab6','#ffd36b','#7bf0d9','#8fa8ff'],HOLO:['#7bf0d9','#8fa8ff','#ff9ac8','#ffd36b'],SECRET:['#b88a2a','#fff4c8','#b88a2a','#ffe9a8'],KIRA:['#ff9ac8','#fff','#ffb3d6','#ff9ac8']}[f]||[col,'#fff',col,col];
  fc.forEach((k,i)=>fg.addColorStop(i/(fc.length-1),k));rr(x,cx,cy,cw,ch,38);x.fillStyle=fg;x.fill();
  const ix=cx+12,iy=cy+12,iw=cw-24,ih=ch-24;
  x.save();rr(x,ix,iy,iw,ih,28);x.clip();x.fillStyle='#140a14';x.fillRect(ix,iy,iw,ih);
  let img=null;try{img=await loadImg(photoSrc(c))}catch(e){try{img=await loadImg(svgSrc(c))}catch(e2){}}
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';if(img){const s=Math.max(iw/img.naturalWidth,ih/img.naturalHeight),dw=img.naturalWidth*s,dh=img.naturalHeight*s;x.drawImage(img,ix+(iw-dw)/2,iy+(ih-dh)/2,dw,dh)}
  const bg=x.createLinearGradient(0,iy+ih-330,0,iy+ih);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(.45,'rgba(0,0,0,.85)');bg.addColorStop(1,'rgba(0,0,0,.95)');x.fillStyle=bg;x.fillRect(ix,iy+ih-330,iw,330);
  x.fillStyle=col;x.fillRect(ix,iy+ih-190,iw,5);
  x.textAlign='left';x.fillStyle='#fff';x.font=`800 64px ${M}`;x.fillText(c.name,ix+34,iy+ih-100,iw-68);
  x.fillStyle='#f6dc9c';x.font=`700 30px ${G}`;x.fillText(`${c.pref} ・ ${c.area}`,ix+36,iy+ih-48,iw-72);
  x.restore();
  x.font=`800 34px ${G}`;const label=fname(f),bw=x.measureText(label).width+44;
  rr(x,cx+34,cy+34,bw,58,14);x.fillStyle=f=='SECRET'?'#000':col;x.fill();if(f=='SECRET'){x.strokeStyle='#ffe9a8';x.lineWidth=3;x.stroke()}
  x.fillStyle=f=='SECRET'?'#ffe9a8':'#1a0f18';x.textAlign='left';x.fillText(label,cx+56,cy+75);
  x.textAlign='center';x.fillStyle='#fff';x.font=`800 46px ${G}`;x.fillText(n?`「${n.title}」で【${fname(f)}】を引いた!`:`【${fname(f)}】を引いた!`,W/2,1145,W-80);
  x.fillStyle='#bba9ab';x.font=`700 30px ${G}`;x.fillText(`${location.host}　#ヨルコレ`,W/2,1290);
  return await new Promise((ok,ng)=>cv.toBlob(b=>b?ok(b):ng(new Error('blob')),'image/jpeg',.9));
}
const cardNo=c=>{const i=REAL.findIndex(x=>x.id==c.castId);return i>=0?i+1:0};
const cardUrl=c=>c._id?`${location.origin}/card/${encodeURIComponent(c._id)}?r=${c.rar}`:`${location.origin}/`;
function shareText(c,f,k){const n=cardNo(c);if(k)return `ヨルコレ「${k.title}」で【${fname(f)}】${c.name}を引いた！\n#ヨルコレ ${k.title=='推し診断'?'#推し診断':'#今週のガチャ'}`;return `ヨルコレで【${fname(f)}】${c.name}（${c.pref}${c.area}）のカードを引いた！\n${n?`No.${n} `:''}#ヨルコレ #推し探しガチャ`}
async function prepShare(c,f,k){
  if(SHARE&&SHARE.url)URL.revokeObjectURL(SHARE.url);
  const me=SHARE={c,f,k,ready:false};
  try{const b=await shareImage(c,f,k);if(SHARE!==me)return;me.file=new File([b],'yorucolle.jpg',{type:'image/jpeg'});me.url=URL.createObjectURL(b);me.ready=true}catch(e){console.error('シェア画像の作成に失敗',e);me.failed=true}
  updSheet();
}
document.body.insertAdjacentHTML('beforeend',`<div class="sheetbg" id="sheetbg" hidden><div class="sheet" role="dialog" aria-label="開封結果をシェア">
<div class="shd"><h3>開封結果をシェア</h3><button class="shx" id="shx" aria-label="閉じる">×</button></div>
<div class="shimg" id="shimg"></div>
<div class="shtxt" id="shtxt"></div>
<a class="shb x" id="shpost" target="_blank" rel="noopener">X（Twitter）にポストする ↗</a>
<button class="shb" id="shsave">カード画像を保存</button>
<button class="shb" id="shcopy">テキスト＆URLをコピー</button>
<a class="shlink" id="shpage" target="_blank" rel="noopener">このカードのページを見る</a>
</div></div>`);
function updSheet(){
  if(!SHARE||$('#sheetbg').hidden)return;
  const sv=$('#shsave');sv.disabled=!SHARE.ready;sv.textContent=SHARE.ready?'カード画像を保存':SHARE.failed?'画像を作れませんでした':'カード画像を作成中…';
  $('#shimg').innerHTML=SHARE.ready?`<img src="${SHARE.url}" alt="シェア用のカード画像">`:'<div class="shph">画像を作成中…</div>';
}
function doShare(){
  if(!SHARE)return;const {c,f,k}=SHARE,url=cardUrl(c),txt=shareText(c,f,k);
  $('#shtxt').innerHTML=`${esc(txt).replace(/\n/g,'<br>')}<span class="shu">${esc(url)}</span>`;
  $('#shpost').href='https://twitter.com/intent/tweet?text='+encodeURIComponent(txt+'\n'+url);
  const pg=$('#shpage');pg.href=url;pg.hidden=!c._id;
  $('#shcopy').textContent='テキスト＆URLをコピー';
  $('#modal').hidden=true;$('#sheetbg').hidden=false;updSheet();
}
$('#shx').onclick=()=>$('#sheetbg').hidden=true;
$('#sheetbg').onclick=e=>{if(e.target.id=='sheetbg')$('#sheetbg').hidden=true};
$('#shcopy').onclick=async()=>{const {c,f,k}=SHARE;const t=shareText(c,f,k)+'\n'+cardUrl(c);
  try{await navigator.clipboard.writeText(t);$('#shcopy').textContent='コピーしました ✓'}catch(e){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');$('#shcopy').textContent='コピーしました ✓'}catch(e2){}ta.remove()}};
$('#shsave').onclick=async()=>{
  if(!SHARE||!SHARE.ready)return;
  if(navigator.canShare&&navigator.canShare({files:[SHARE.file]})){try{await navigator.share({files:[SHARE.file]});return}catch(e){if(e&&e.name=='AbortError')return}}
  const a=document.createElement('a');a.href=SHARE.url;a.download='cast-gacha.jpg';document.body.appendChild(a);a.click();a.remove();
  $('#shsave').textContent='保存できない場合は、上の画像を長押しして保存';
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-share]');if(b){e.preventDefault();doShare()}});

/* ---------- 申請(公開ページ) ---------- */
const IS_ADMIN_PAGE=document.body.dataset.page==='admin';
$('#pref').innerHTML='<option value="">選択</option>'+PREFS.map(p=>`<option>${p}</option>`).join('');
let aphotos={},FB=null,MINE=[],PEND=[],renderAdmin=()=>{},adminAuth=()=>{},mineUnsub=null;
function formData(){const f=new FormData($('#af'));const g=k=>String(f.get(k)||'').trim();return{name:g('name'),store:g('store'),pref:g('pref'),area:g('area'),ig:g('ig').replace(/^@/,''),tt:g('tt').replace(/^@/,''),msg:g('msg'),email:g('email'),tags:okTags(f.getAll('tags')),style:STYLES.includes(g('style'))?g('style'):'',drink:DRINKS.includes(g('drink'))?g('drink'):'',fav:g('fav').slice(0,20)}}
const SLOTS=[['p1','写真1','普段の写真'],['p2','写真2','とっておきの1枚']];
let pvTier='p1';
function renderPrev(){const d=formData();$('#apv').innerHTML=card({id:'pv',i:7,name:d.name||'源氏名',store:d.store||'店名',pref:d.pref||'都道府県',area:d.area||'エリア',photo:aphotos[pvTier]||aphotos.p1||aphotos.p2||''},'N');
  $('#ptiers').innerHTML=SLOTS.map(([t,l,h])=>`<div class="pt${t==pvTier?' sel':''}" data-t="${t}" style="--vc:var(--gold2)"><div class="pth">${aphotos[t]?`<img alt="" src="${aphotos[t]}">`:'<span>＋</span>'}</div><b>${l}<i>必須</i></b><small>${h}</small>${aphotos[t]?`<button type="button" class="ptx" data-x="${t}" aria-label="${l}を外す">×</button>`:''}<input type="file" accept="image/*" data-f="${t}" aria-label="${l}"></div>`).join('')}
$('#af').oninput=e=>{if(e.target.type!='file')renderPrev()};
$('#ptiers').addEventListener('change',e=>{const t=e.target.dataset.f,f=e.target.files&&e.target.files[0];if(!t||!f)return;const img=new Image();img.onload=()=>{const W=720,H=1008,cv=document.createElement('canvas');cv.width=W;cv.height=H;const s=Math.max(W/img.width,H/img.height);{const cx=cv.getContext('2d');cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.drawImage(img,(W-img.width*s)/2,(H-img.height*s)/2,img.width*s,img.height*s)}aphotos[t]=cv.toDataURL('image/jpeg',.88);URL.revokeObjectURL(img.src);pvTier=t;renderPrev()};img.src=URL.createObjectURL(f)});
$('#ptiers').addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(x){e.preventDefault();delete aphotos[x.dataset.x];renderPrev();return}const p=e.target.closest('.pt');if(p&&!e.target.matches('input')){pvTier=p.dataset.t;renderPrev()}});
function amsg(t,bad){$('#amsg').textContent=t;$('#amsg').style.color=bad?'var(--pink)':'var(--gold2)'}
$('#af').onsubmit=async e=>{
  e.preventDefault();const d=formData(),f=new FormData($('#af'));
  const miss=[!d.name&&'源氏名',!aphotos.p1&&'写真1',!d.email&&'メールアドレス',!aphotos.p2&&'写真2',!d.store&&'店名',!d.pref&&'都道府県',!d.area&&'エリア',!f.get('c1')&&'本人の同意',!f.get('c2')&&'店舗の同意',!f.get('c3')&&'18歳以上の確認',!String(f.get('kind2')||'')&&'写真2の種類',!f.get('c4')&&'利用規約への同意'].filter(Boolean);
  if(miss.length)return amsg(`未入力: ${miss.join('、')}`,1);
  if(!okEmail(d.email))return amsg('メールアドレスの形式が正しくありません',1);
  if(d.ig&&!okHandle(d.ig))return amsg('Instagramは英数字・ピリオド・アンダーバーで入力してください',1);
  if(d.tt&&!okHandle(d.tt))return amsg('TikTokは英数字・ピリオド・アンダーバーで入力してください',1);
  if(!FB)return amsg('現在、申請を受け付けられません。時間をおいてお試しください。',1);
  $('#asub').disabled=true;amsg('送信中…');
  try{
    const {fs,st,auth,F}=FB;
    if(!auth.currentUser)await F.signInAnonymously(auth);
    const uid=auth.currentUser.uid,id=F.doc(F.collection(fs,'applications')).id;
    const photoPaths={};
    for(const [t,l] of SLOTS){if(!aphotos[t])continue;amsg(`写真を送信中…(${l})`);const blob=await (await fetch(aphotos[t])).blob();const path=`photos/${id}_${t.slice(1)}.jpg`;await F.uploadBytes(F.sref(st,path),blob,{contentType:'image/jpeg'});photoPaths[t]=path}
    const k2=String(f.get('kind2')||''),sc=String(f.get('storeContact')||'').trim().slice(0,60);
    const base={...d,photoPaths,uid,status:'pending',at:Date.now(),consent:true};if(KIND2[k2])base.kind2=k2;if(sc)base.storeContact=sc;for(const k of ['tags','style','drink','fav'])if(!base[k]||!base[k].length)delete base[k];
    // 新しい項目(kind2・storeContact)は、Firebaseのルールを新しいfirestore.rulesに更新するまで拒否されるので、そのときは外して送る
    try{await F.setDoc(F.doc(fs,'applications',id),base)}catch(err){if(err.code!='permission-denied')throw err;delete base.kind2;delete base.storeContact;try{await F.setDoc(F.doc(fs,'applications',id),base)}catch(err2){if(err2.code=='permission-denied'&&(base.tags||base.style||base.drink||base.fav)){for(const k of ['tags','style','drink','fav'])delete base[k];await F.setDoc(F.doc(fs,'applications',id),base)}else throw err2}}
    $('#af').reset();aphotos={};pvTier='p1';renderPrev();amsg('申請しました。運営が確認して承認すると掲載されます。');
    watchMine();
  }catch(err){console.error(err);amsg('申請できませんでした。時間をおいてもう一度お試しください。',1)}
  $('#asub').disabled=false;
};
/* ---------- レア度への異議申し立て ---------- */
function renderAppealOpts(){const sl=$('#apcast');if(!sl)return;const cur=sl.value;sl.innerHTML='<option value="">選択してください</option>'+REAL.map(c=>`<option value="${esc(c._id)}">${esc(c.name)}(${esc(c.store)}・${esc(c.area)})</option>`).join('');sl.value=cur}
function apmsg(t,bad){$('#apmsg').textContent=t;$('#apmsg').style.color=bad?'var(--pink)':'var(--gold2)'}
$('#apform').onsubmit=async e=>{
  e.preventDefault();const f=new FormData($('#apform')),g=k=>String(f.get(k)||'').trim();
  const castId=g('cast'),reason=g('reason').slice(0,300),want=g('want'),email=g('email');
  if(!castId)return apmsg('対象のキャストを選んでください',1);
  if(!reason)return apmsg('理由を入力してください',1);
  if(!okEmail(email))return apmsg('メールアドレスを正しく入力してください',1);
  if(!f.get('self'))return apmsg('本人または所属店舗であることにチェックしてください',1);
  if(!FB)return apmsg('現在受け付けられません。時間をおいてお試しください。',1);
  const c=REAL.find(x=>x._id==castId);
  $('#apsub').disabled=true;apmsg('送信中…');
  try{const {fs,auth,F}=FB;if(!auth.currentUser)await F.signInAnonymously(auth);
    await F.setDoc(F.doc(F.collection(fs,'appeals')),{castId,castName:c?c.name:'',reason,want:FORD.includes(want)?want:'',email,uid:auth.currentUser.uid,status:'open',at:Date.now()});
    $('#apform').reset();apmsg('受け付けました。運営が確認して、必要があればレア度を見直します。');
  }catch(err){console.error(err);apmsg('送信できませんでした。時間をおいてもう一度お試しください。',1)}
  $('#apsub').disabled=false;
};
const ST={pending:['審査中','wait'],approved:['掲載中','ok'],rejected:['見送り','ng'],stopped:['掲載停止','ng']};
function appRow(a,btns){const s=ST[a.status]||ST.pending;const c={id:'x',i:hashI(a._id||'x'),name:a.name,store:a.store,pref:a.pref,area:a.area,photo:a.photo};
  return `<div class="row">${card(c,'N')}<div><b>${esc(a.name)} <span class="tag ${s[1]}">${s[0]}</span></b><span class="note">${esc(a.store)} ・ ${esc(a.pref)}・${esc(a.area)}${a.ig?` ・ IG @${esc(a.ig)}`:''}${a.tt?` ・ TT @${esc(a.tt)}`:''}</span>${a.email?`<div class="note">✉ ${esc(a.email)}</div>`:''}${a.msg?`<div class="note">「${esc(a.msg)}」</div>`:''}</div><div class="btns">${btns}</div></div>`}
function renderMine(){$('#mine').innerHTML=MINE.length?MINE.map(a=>appRow(a,a.status=='pending'?`<button data-cancel="${esc(a._id)}">取り下げ</button>`:'')).join(''):'<p class="note">まだ申請はありません(この端末から送った申請が表示されます)</p>'}
$('#mine').onclick=async e=>{const id=e.target.dataset.cancel;if(!id||!FB)return;e.target.disabled=true;try{await FB.F.deleteDoc(FB.F.doc(FB.fs,'applications',id))}catch(err){e.target.disabled=false}};
function watchMine(){
  if(!FB||mineUnsub)return;const {auth,fs,F}=FB,u=auth.currentUser;if(!u)return;
  mineUnsub=F.onSnapshot(F.query(F.collection(fs,'applications'),F.where('uid','==',u.uid)),s=>{MINE=s.docs.map(parseApp).sort((a,b)=>b.at-a.at);renderMine()},e=>console.error(e));
}
const str=(v,n)=>typeof v=='string'?v.slice(0,n):'';
const pmap=(m,ok,keys=FORD)=>{const o={};if(m&&typeof m=='object')for(const t of keys)if(ok(m[t]))o[t]=m[t];return o};
const okP=v=>typeof v=='string'&&/^photos\/[A-Za-z0-9_.-]+$/.test(v);
function parseCast(d){
  const x=d.data();if(!x)return null;
  const pref=str(x.pref,5),r=regionOf(pref);if(!r||!str(x.name,16))return null;
  return{id:'g_'+d.id,_id:d.id,name:str(x.name,16),store:str(x.store,30),pref,area:str(x.area,20),msg:str(x.msg,30),ig:okHandle(x.ig)?x.ig:'',tt:okHandle(x.tt)?x.tt:'',photo:okPhoto(x.photo)?x.photo:'',photos:pmap(x.photos,okPhoto),photoPaths:pmap(x.photoPaths,v=>typeof v=='string'&&/^photos\/[A-Za-z0-9_.-]+$/.test(v)),photoPath:str(x.photoPath,100),appId:str(x.appId,64),tags:okTags(x.tags),style:STYLES.includes(x.style)?x.style:'',drink:DRINKS.includes(x.drink)?x.drink:'',fav:str(x.fav,20),rar:FORD.includes(x.rar)?x.rar:'N',r:r.id,i:hashI(d.id),at:Number(x.at)||0,hidden:x.hidden===true,pub:Number(x.pub)||0,bday:/^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/.test(x.bday||'')?x.bday:'',hairc:HAIRC.includes(x.hairc)?x.hairc:'',hairl:HAIRL.includes(x.hairl)?x.hairl:'',height:HEIGHTS.includes(x.height)?x.height:''};
}
function parseApp(d){const x=d.data()||{};return{_id:d.id,name:str(x.name,16),store:str(x.store,30),pref:str(x.pref,5),area:str(x.area,20),msg:str(x.msg,30),email:okEmail(x.email)?x.email:'',ig:okHandle(x.ig)?x.ig:'',tt:okHandle(x.tt)?x.tt:'',photoPaths:pmap(x.photoPaths,okP,['p1','p2',...FORD]),photoPath:str(x.photoPath,100),photo:'',status:str(x.status,12),at:Number(x.at)||0,tags:okTags(x.tags),style:STYLES.includes(x.style)?x.style:'',drink:DRINKS.includes(x.drink)?x.drink:'',fav:str(x.fav,20),kind2:KIND2[x.kind2]?x.kind2:'',storeContact:str(x.storeContact,60)}}

/* ---------- 運営ページ ---------- */
if(IS_ADMIN_PAGE){
  const PH={};let pendUnsub=null,bnUnsub=null;
  /* 申請写真(レア度ごと)の表示用URLを取りに行く。古い申請(写真1枚)はノーマル扱い */
  /* 申請の写真(写真1・写真2、古い形式も含む)を並べる */
  const appPaths=a=>{const m={},pp=a.photoPaths||{};if(pp.p1)m.p1=pp.p1;if(pp.p2)m.p2=pp.p2;let n=1;for(const t of FORD)if(pp[t]&&n<=2){if(!m['p'+n])m['p'+n]=pp[t];n++}if(a.photoPath&&!m.p1)m.p1=a.photoPath;return m};
  const needPhotos=a=>{if(!FB)return;PH[a._id]=PH[a._id]||{};for(const [t,p] of Object.entries(appPaths(a))){if(PH[a._id][t]!==undefined)continue;PH[a._id][t]='';FB.F.getDownloadURL(FB.F.sref(FB.st,p)).then(u=>{PH[a._id][t]=u;renderAdmin()}).catch(()=>{})}};
  const sel=(cur,attr)=>`<select ${attr} aria-label="レア度">${FORD.slice(1).reverse().map(k=>`<option value="${k}" ${k==cur?'selected':''}>${fname(k)}</option>`).join('')}</select>`;
  const pcell=(url,selHtml)=>`<div class="pc"><div>${okPhoto(url)?`<img alt="" loading="lazy" src="${esc(url)}">`:'<span>—</span>'}</div>${selHtml}</div>`;
  let APPEALS=[],apUnsub=null;
  renderAdmin=()=>{
    if($('#acontent').hidden)return;
    const op=APPEALS.filter(a=>a.status=='open');$('#apn').textContent=`${op.length}件`;
    $('#appeals').innerHTML=op.length?op.map(a=>{const c=ALL.find(x=>x._id==a.castId);const ts=c?tiersOf(c).filter(t=>t!='N').map(fname).join('・'):'(掲載終了)';return `<div class="aprow"><div><b>${esc(a.castName||'不明')}</b> <span class="note">いまのレア: ${esc(ts)}${a.want?` → 希望: ${esc(fname(a.want))}`:''}</span></div><p>${esc(a.reason)}</p>${a.email?`<div class="note">✉ ${esc(a.email)}</div>`:(a.contact?`<div class="note">連絡先: ${esc(a.contact)}</div>`:'')}<div class="btns"><button data-done="${esc(a._id)}">対応済みにする</button></div></div>`}).join(''):'<p class="note">異議申し立てはありません</p>';
    $('#pn').textContent=`${PEND.length}件`;
    $('#pend').innerHTML=PEND.length?PEND.map(a=>{needPhotos(a);const ph=PH[a._id]||{},k=esc(a._id),ps=Object.keys(appPaths(a));
      return `<div class="arow">${appRow({...a,photo:ph.p1||''},`<button class="main" data-ok="${k}">承認</button><button data-ng="${k}">見送り</button>`)}
      <div class="prow">${ps.map((p,i)=>pcell(ph[p],p=='p1'?'<span class="fixn">ノーマル(固定)</span>':sel(a.kind2?KIND2[a.kind2][1]:'GOLD',`data-asel="${k}" data-slot="${p}"`)+`<span class="note" style="display:block">${a.kind2?'申請者の選んだ種類: '+esc(KIND2[a.kind2][0]):'写真の種類: 未選択(写真を見て種類で決める)'}</span>`)).join('')}</div><label class="note" style="display:flex;gap:6px;align-items:center;margin:6px 0"><input type="checkbox" data-pubnext="${k}" checked style="width:18px;min-height:18px;height:18px">次の金曜20時に公開する(外すとすぐ公開)</label>${a.storeContact?`<div class="note">店舗の連絡先: ${esc(a.storeContact)}(掲載前に店舗へ同意を確認)</div>`:'<div class="note">店舗の連絡先: なし(掲載前に店舗の同意を確認)</div>'}</div>`}).join(''):'<p class="note">審査待ちはありません</p>';
    const all=REAL.flatMap(c=>tiersOf(c));
    const cnt=FORD.slice().reverse().map(k=>[k,all.filter(t=>t==k).length]).filter(x=>x[1]).map(([k,n])=>`${fname(k)} ${n}`).join(' / ');
    $('#ln').textContent=`${REAL.length}人・カード${all.length}枚${cnt?'('+cnt+')':''}`;
    const liveRow=c=>{const ts=tiersOf(c),k=esc(c._id);
      const btns=c.hidden?`<button class="main" data-resume="${k}">掲載再開</button><button data-edit="${k}">編集</button><button class="danger" data-del="${k}">削除</button>`:`<button class="main" data-edit="${k}">編集</button><button data-stop="${k}">掲載停止</button>`;
      return `<div class="arow${c.hidden?' paused':''}">${appRow({...c,photo:tierPhoto(c,ts[0]),status:c.hidden?'stopped':'approved'},btns)}
      <div class="prow">${ts.map(t=>pcell(tierPhoto(c,t),c.photos&&c.photos[t]&&t!='N'?sel(t,`data-lsel="${k}" data-tier="${t}"`):`<span class="note">${fname(t)}</span>`)).join('')}</div></div>`};
    const hid=ALL.filter(c=>c.hidden);
    $('#live').innerHTML=(REAL.length?REAL.map(liveRow).join(''):'<p class="note">まだ掲載中のキャストはいません</p>')+(hid.length?`<h3 style="margin:18px 0 0;font-size:18px">掲載停止中 <span class="note">${hid.length}人</span></h3>`+hid.map(liveRow).join(''):'');
  };
  $('#v-admin').onclick=async e=>{
    const t=e.target,ok=t.dataset.ok,ng=t.dataset.ng,stop=t.dataset.stop,done=t.dataset.done,resume=t.dataset.resume,del=t.dataset.del;
    if(del&&t.dataset.sure!='1'){t.dataset.sure='1';t.textContent='本当に削除?(写真も消えます)';setTimeout(()=>{if(t.isConnected){t.dataset.sure='';t.textContent='削除'}},4000);return}
    if(t.dataset.edit){openEdit(t.dataset.edit);return}
    if(done&&FB){t.disabled=true;FB.F.updateDoc(FB.F.doc(FB.fs,'appeals',done),{status:'done'}).catch(err=>{console.error(err);t.disabled=false});return}
    if(!(ok||ng||stop||resume||del)||!FB)return;
    const {fs,st,F}=FB;
    if(ok){const a=PEND.find(x=>x._id==ok);if(!a)return;
      const paths=appPaths(a),pick={};
      document.querySelectorAll('#pend [data-asel]').forEach(x=>{if(x.dataset.asel==ok)pick[x.dataset.slot]=x.value});
      const tiers=Object.keys(paths).map(p=>p=='p1'?'N':(pick[p]||'GOLD'));
      if(new Set(tiers).size!=tiers.length){alertBox('写真2には、ノーマル以外のレア度を選んでください。');return}
      t.disabled=true;
      try{const photos={},photoPaths={};
        for(const [p,path] of Object.entries(paths)){const tier=p=='p1'?'N':(pick[p]||'GOLD');const u=(PH[ok]&&PH[ok][p])||await F.getDownloadURL(F.sref(st,path)).catch(()=>'');if(u){photos[tier]=u;photoPaths[tier]=path}}
        const pn=document.querySelector(`#pend [data-pubnext="${CSS.escape(ok)}"]`);const pub=pn&&pn.checked?nextDrop():Date.now();
        await F.setDoc(F.doc(fs,'casts',ok),{name:a.name,store:a.store,pref:a.pref,area:a.area,ig:a.ig||'',tt:a.tt||'',msg:a.msg||'',tags:a.tags||[],style:a.style||'',drink:a.drink||'',fav:a.fav||'',photos,photoPaths,appId:ok,at:Date.now(),pub});
        await F.updateDoc(F.doc(fs,'applications',ok),{status:'approved'});
      }catch(err){console.error(err);t.disabled=false;alertBox('承認できませんでした。もう一度お試しください。')}
      return}
    t.disabled=true;
    try{
      if(ng){await F.updateDoc(F.doc(fs,'applications',ng),{status:'rejected'})}
      else if(stop){const c=ALL.find(x=>x._id==stop);await F.updateDoc(F.doc(fs,'casts',stop),{hidden:true});
        if(c&&c.appId)F.updateDoc(F.doc(fs,'applications',c.appId),{status:'stopped'}).catch(()=>{})}
      else if(resume){const c=ALL.find(x=>x._id==resume);await F.updateDoc(F.doc(fs,'casts',resume),{hidden:false});
        if(c&&c.appId)F.updateDoc(F.doc(fs,'applications',c.appId),{status:'approved'}).catch(()=>{})}
      else if(del){const c=ALL.find(x=>x._id==del);await F.deleteDoc(F.doc(fs,'casts',del));
        const ps=[...Object.values((c&&c.photoPaths)||{}),c&&c.photoPath].filter(Boolean);
        for(const p of new Set(ps))F.deleteObject(F.sref(st,p)).catch(()=>{});
        if(c&&c.appId)F.updateDoc(F.doc(fs,'applications',c.appId),{status:'stopped'}).catch(()=>{})}
    }catch(err){console.error(err);t.disabled=false;alertBox('操作できませんでした。もう一度お試しください。')}
  };
  /* ---------- 掲載中キャストの編集 ---------- */
  let ED=null;
  const curPhotos=c=>{const m={...(c.photos||{})};if(!Object.keys(m).length&&okPhoto(c.photo))m[FORD.includes(c.rar)?c.rar:'N']=c.photo;return m};
  const shrink=f=>new Promise((ok,ng)=>{const img=new Image();img.onload=()=>{const W=720,H=1008,cv=document.createElement('canvas');cv.width=W;cv.height=H;const sc=Math.max(W/img.width,H/img.height);{const cx=cv.getContext('2d');cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.drawImage(img,(W-img.width*sc)/2,(H-img.height*sc)/2,img.width*sc,img.height*sc)}URL.revokeObjectURL(img.src);ok(cv.toDataURL('image/jpeg',.88))};img.onerror=ng;img.src=URL.createObjectURL(f)});
  function edSlot(key,label,url,extra){return `<div class="eslot"><div class="eph">${okPhoto(url)?`<img alt="" src="${esc(url)}">`:'<span>写真なし</span>'}<input type="file" accept="image/*" data-ef="${key}" aria-label="${label}の写真を変更"></div><b>${label}</b>${extra||''}<small>タップで写真を変更</small></div>`}
  function drawEdit(){
    const c=ED.c,m=ED.photos,second=ED.second;
    $('#eslots').innerHTML=edSlot('N','ノーマル',ED.newN||m.N||'')+edSlot('S','2枚目',ED.newS||(second?m[second]:'')||'',`<select id="esec" aria-label="2枚目のレア度">${FORD.slice(1).reverse().map(k=>`<option value="${k}" ${k==ED.secTier?'selected':''}>${fname(k)}</option>`).join('')}</select>`);
  }
  function openEdit(id){
    const c=ALL.find(x=>x._id==id);if(!c)return;
    const photos=curPhotos(c),second=FORD.slice(1).find(t=>photos[t])||'';
    ED={c,photos,second,secTier:second||'GOLD',newN:'',newS:''};
    $('#mbox').innerHTML=`<form id="edform" class="edform" novalidate style="grid-column:1/-1">
      <h3 style="margin:0">キャストを編集</h3>
      <div class="eslots" id="eslots"></div>
      <div class="two"><label>源氏名<input name="name" maxlength="16" value="${esc(c.name)}"></label><label>店名<input name="store" maxlength="30" value="${esc(c.store)}"></label></div>
      <div class="two"><label>都道府県<select name="pref">${PREFS.map(p=>`<option ${p==c.pref?'selected':''}>${p}</option>`).join('')}</select></label><label>エリア(街)<input name="area" maxlength="20" value="${esc(c.area)}"></label></div>
      <div class="two"><label>Instagram(@なし)<input name="ig" maxlength="30" value="${esc(c.ig||'')}"></label><label>TikTok(@なし)<input name="tt" maxlength="30" value="${esc(c.tt||'')}"></label></div>
      <label>ひと言(30文字まで)<input name="msg" maxlength="30" value="${esc(c.msg||'')}"></label>
      <label>誕生日(月-日、例: 08-06。誕生日の前後3日はBIRTHDAY表示で出やすくなる)<input name="bday" maxlength="5" inputmode="numeric" placeholder="MM-DD" value="${esc(c.bday||'')}"></label>${c.pub>Date.now()?`<p class="note" style="margin:0">公開予定: ${new Date(c.pub+JST).toISOString().slice(0,16).replace('T',' ')}(日本時間)</p>`:''}
      ${profileFields(c,true)}
      <p class="note" id="edmail" style="margin:0"></p>
      <p id="edmsg" role="status" style="margin:0;min-height:1.4em"></p>
      <div class="btns"><button class="main" type="submit" id="edsave">保存する</button><button type="button" id="mx">閉じる</button></div>
    </form>`;
    drawEdit();$('#modal').hidden=false;
    if(c.appId&&FB)FB.F.getDoc(FB.F.doc(FB.fs,'applications',c.appId)).then(sn=>{const x=sn.exists()?sn.data():null;const m=$('#edmail');if(m&&x&&okEmail(x.email))m.textContent='申請時のメール: '+x.email}).catch(()=>{});
    $('#mx').onclick=()=>{$('#modal').hidden=true;ED=null};
    $('#eslots').addEventListener('change',async e=>{
      if(e.target.id=='esec'){ED.secTier=e.target.value;return}
      const k=e.target.dataset.ef,f=e.target.files&&e.target.files[0];if(!k||!f)return;
      try{const d=await shrink(f);if(k=='N')ED.newN=d;else ED.newS=d;drawEdit()}catch(err){$('#edmsg').textContent='写真を読み込めませんでした'}
    });
    $('#edform').onsubmit=saveEdit;
  }
  async function saveEdit(e){
    e.preventDefault();if(!ED||!FB)return;
    const f=new FormData($('#edform')),g=k=>String(f.get(k)||'').trim(),msg=t=>{$('#edmsg').textContent=t};
    const d={name:g('name'),store:g('store'),pref:g('pref'),area:g('area'),ig:g('ig').replace(/^@/,''),tt:g('tt').replace(/^@/,''),msg:g('msg'),tags:okTags(f.getAll('tags')),style:STYLES.includes(g('style'))?g('style'):'',drink:DRINKS.includes(g('drink'))?g('drink'):'',fav:g('fav').slice(0,20),hairc:HAIRC.includes(g('hairc'))?g('hairc'):'',hairl:HAIRL.includes(g('hairl'))?g('hairl'):'',height:HEIGHTS.includes(g('height'))?g('height'):''};
    if(f.getAll('tags').length>TAGMAX)return msg(`タイプは${TAGMAX}つまでです`);
    if(!d.name||!d.store||!d.area||!PREFS.includes(d.pref))return msg('源氏名・店名・都道府県・エリアは必須です');
    if(d.ig&&!okHandle(d.ig))return msg('Instagramは英数字・ピリオド・アンダーバーで入力してください');
    if(d.tt&&!okHandle(d.tt))return msg('TikTokは英数字・ピリオド・アンダーバーで入力してください');
    const {fs,st,F}=FB,c=ED.c,id=c._id,photos={...ED.photos},paths={...(c.photoPaths||{})},old=[];
    if(!Object.keys(c.photoPaths||{}).length&&c.photoPath&&FORD.includes(c.rar))paths[c.rar]=c.photoPath;
    const up=async(dataUrl,tag)=>{const blob=await (await fetch(dataUrl)).blob();const p=`photos/${id}_${tag}_${Date.now()}.jpg`;await F.uploadBytes(F.sref(st,p),blob,{contentType:'image/jpeg'});return{p,u:await F.getDownloadURL(F.sref(st,p))}};
    $('#edsave').disabled=true;msg('保存中…');
    try{
      if(ED.newN){const r=await up(ED.newN,'N');if(paths.N)old.push(paths.N);photos.N=r.u;paths.N=r.p}
      const from=ED.second,to=ED.secTier;
      if(ED.newS){const r=await up(ED.newS,to);if(from&&paths[from])old.push(paths[from]);if(from){delete photos[from];delete paths[from]}photos[to]=r.u;paths[to]=r.p}
      else if(from&&from!=to){photos[to]=photos[from];delete photos[from];if(paths[from]){paths[to]=paths[from];delete paths[from]}}
      const bd=g('bday');if(bd&&!/^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/.test(bd)){$('#edsave').disabled=false;return msg('誕生日は 08-06 のように「月-日」で入力してください')}
      await F.updateDoc(F.doc(fs,'casts',id),{...d,bday:bd,photos,photoPaths:paths});
      for(const p of old)F.deleteObject(F.sref(st,p)).catch(()=>{});
      $('#modal').hidden=true;ED=null;
    }catch(err){console.error(err);msg('保存できませんでした。もう一度お試しください。');$('#edsave').disabled=false}
  }
  /* 掲載中キャストの写真のレア度を変える */
  $('#live').onchange=async e=>{const id=e.target.dataset.lsel,from=e.target.dataset.tier,to=e.target.value;if(!id||!FB||!FORD.includes(to)||from==to)return;
    const c=ALL.find(x=>x._id==id);if(!c||!c.photos)return;
    if(c.photos[to]){alertBox(`このキャストにはもう${fname(to)}の写真があります。違うレア度を選んでください。`);e.target.value=from;return}
    const photos={...c.photos},photoPaths={...(c.photoPaths||{})};photos[to]=photos[from];delete photos[from];if(photoPaths[from]){photoPaths[to]=photoPaths[from];delete photoPaths[from]}
    e.target.disabled=true;try{await FB.F.updateDoc(FB.F.doc(FB.fs,'casts',id),{photos,photoPaths})}catch(err){console.error(err);alertBox('変更できませんでした');e.target.value=from}e.target.disabled=false};
  $('#tgo').onclick=()=>{const r=$('#tr').value,c=CAST.find(x=>x.rar==r)||{...(CAST[0]||expand([SAMPLE[0]])[0]),rar:r};reveal([{c,f:r,isNew:false}],'演出テスト')};
  adminAuth=async u=>{
    const login=()=>{$('#lgbox').hidden=false;$('#acontent').hidden=true;$('#glogout').hidden=!u};
    if(!u||u.isAnonymous){login();$('#lgmsg').textContent='';return}
    let ok=false,ce='';try{ok=(await FB.F.getDoc(FB.F.doc(FB.fs,'admins',u.uid))).exists()}catch(e){console.error(e);ce=(e&&e.code)||'unknown'}
    if(ce){login();$('#lgmsg').innerHTML=`ログインはできましたが、運営の確認で失敗しました(エラー: ${esc(ce)})。<br>アカウント: ${esc(u.email||'')}<br>再読み込みしてもう一度お試しください。`;return}
    if(!ok){login();$('#lgmsg').innerHTML=`このアカウント(${esc(u.email||'')})は運営として登録されていません。別のGoogleアカウントでログインしていないか確認してください。<br>Firestoreの <code>admins</code> コレクションに、ドキュメントID <code>${esc(u.uid)}</code> を追加してから再読み込みしてください。`;return}
    $('#lgbox').hidden=true;$('#acontent').hidden=false;$('#glogout').hidden=false;
    if(!apUnsub)apUnsub=FB.F.onSnapshot(FB.F.query(FB.F.collection(FB.fs,'appeals'),FB.F.where('status','==','open')),s=>{APPEALS=s.docs.map(d=>{const x=d.data()||{};return{_id:d.id,castId:str(x.castId,64),castName:str(x.castName,16),reason:str(x.reason,300),want:FORD.includes(x.want)?x.want:'',contact:str(x.contact,60),email:okEmail(x.email)?x.email:'',status:str(x.status,8),at:Number(x.at)||0}}).sort((a,b)=>b.at-a.at);renderAdmin()},e=>console.error(e));
    if(!bnUnsub)bnUnsub=FB.F.onSnapshot(FB.F.collection(FB.fs,'banners'),q=>{BANNERS=q.docs.map(d=>parseBanner(d.id,d.data()||{},false)).filter(Boolean);renderBnAdmin()},e=>{console.warn('banners',e&&e.code);BN_ERR=e&&e.code||'error';renderBnAdmin()});renderBnAdmin();
    if(!pendUnsub)pendUnsub=FB.F.onSnapshot(FB.F.query(FB.F.collection(FB.fs,'applications'),FB.F.where('status','==','pending')),s=>{PEND=s.docs.map(parseApp).sort((a,b)=>b.at-a.at);renderAdmin()},e=>console.error(e));
    renderAdmin();
  };
  const AUTHMSG={'auth/popup-blocked':'ポップアップがブロックされました。画面が切り替わってログインします…','auth/popup-closed-by-user':'ログイン画面が閉じられました。もう一度お試しください。','auth/unauthorized-domain':'このドメインがFirebaseの承認済みドメインに入っていません。','auth/network-request-failed':'通信に失敗しました。電波の良い場所でもう一度お試しください。','auth/operation-not-allowed':'FirebaseでGoogleログインが有効になっていません。'};
  $('#glogin').onclick=()=>{if(!FB){$('#lgmsg').textContent='Firebaseの設定が読み込めていません。再読み込みしてください。';return}
    $('#lgmsg').textContent='ログイン中…';const t0=setTimeout(()=>{if($('#lgmsg').textContent=='ログイン中…')$('#lgmsg').textContent='ログインが終わりません。Safariの場合は「設定→Safari→サイト越えトラッキングを防ぐ」をオフにするか、Chromeで開いてお試しください。'},20000);
    const pv=new FB.F.GoogleAuthProvider();pv.setCustomParameters({prompt:'select_account'});
    FB.F.signInWithPopup(FB.auth,pv).catch(e=>{console.error(e);const code=(e&&e.code)||'unknown';
      $('#lgmsg').textContent=(AUTHMSG[code]||'ログインできませんでした。')+'(エラー: '+code+')';
      if(code=='auth/popup-blocked'||code=='auth/cancelled-popup-request'||code=='auth/web-storage-unsupported')FB.F.signInWithRedirect(FB.auth,pv).catch(e2=>{$('#lgmsg').textContent='ログインできませんでした(エラー: '+((e2&&e2.code)||'unknown')+')'})})};
  $('#glogout').onclick=()=>FB&&FB.F.signOut(FB.auth);
}
function alertBox(t){$('#mbox').innerHTML=`<div style="grid-column:1/-1"><p>${esc(t)}</p><button id="mx">閉じる</button></div>`;$('#modal').hidden=false;$('#mx').onclick=()=>$('#modal').hidden=true}

/* ---------- Firebase ---------- */
(async()=>{
  const cfg=CONFIG&&CONFIG.firebase;
  if(!cfg||!cfg.apiKey){console.warn('Firebase未設定: js/config.js を編集してください');doneLoading();if(IS_ADMIN_PAGE)$('#lgmsg').textContent='Firebaseの設定がまだです(js/config.js)';return}
  let live=false;
  const showErr=m=>{if(REAL.length)return;const msg='キャストを読み込めませんでした('+m+')。再読み込みしてください';const lt=$('#loadtxt'),lm=$('#loadmsg');if(lt&&isLoading()){lm.classList.add('err');lt.textContent=msg;return}const t=$('#tot');if(t){t.classList.add('err');t.textContent=msg}};
  /* SDKを待たずに、公開データをREST APIで先に読み込む(SDKが動かない環境でも表示できるように) */
  (async()=>{try{/* 今週のガチャ(管理画面で組んだもの)。読めなければ自動のテーマを使う */
    const r=await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/banners?pageSize=100&key=${encodeURIComponent(cfg.apiKey)}`);if(!r.ok)return;
    const j=await r.json();BANNERS=(j.documents||[]).map(d=>parseBanner(d.name.split('/').pop(),d.fields||{},true)).filter(Boolean);if(typeof drawBanner=='function')drawBanner()}catch(e){}})();
  (async()=>{try{
    const val=v=>{if(v==null)return '';if('booleanValue' in v)return v.booleanValue;if('stringValue' in v)return v.stringValue;if('integerValue' in v)return Number(v.integerValue);if('doubleValue' in v)return v.doubleValue;if('arrayValue' in v)return (v.arrayValue.values||[]).map(val);if('mapValue' in v){const o={};for(const [k,x] of Object.entries(v.mapValue.fields||{}))o[k]=val(x);return o}return ''};
    const r=await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/casts?pageSize=300&key=${encodeURIComponent(cfg.apiKey)}`);
    if(!r.ok)throw new Error('HTTP '+r.status);
    const j=await r.json();if(live)return;
    const docs=(j.documents||[]).map(d=>{const o={};for(const [k,v] of Object.entries(d.fields||{}))o[k]=val(v);return{id:d.name.split('/').pop(),data:()=>o}});
    ALL=docs.map(parseCast).filter(Boolean).sort((a,b)=>a.at-b.at);REAL=ALL.filter(c=>!c.hidden&&!(c.pub>Date.now()));rebuild();renderAdmin();doneLoading();
  }catch(e){console.error('REST読み込み失敗',e);setTimeout(()=>{if(!live)showErr(String(e.message||e).slice(0,40))},8000)}})();
  try{
    const B='https://www.gstatic.com/firebasejs/10.12.2/';
    const [A,FSm,STm,AU]=await Promise.all(['firebase-app','firebase-firestore','firebase-storage','firebase-auth'].map(m=>import(B+m+'.js')));
    const app=A.initializeApp(cfg);
    const fs=FSm.getFirestore(app),st=STm.getStorage(app),auth=AU.getAuth(app);
    const F={...FSm,...AU,sref:STm.ref,uploadBytes:STm.uploadBytes,getDownloadURL:STm.getDownloadURL,deleteObject:STm.deleteObject};
    FB={fs,st,auth,F};
    F.onSnapshot(F.collection(fs,'casts'),s=>{live=true;ALL=s.docs.map(parseCast).filter(Boolean).sort((a,b)=>a.at-b.at);REAL=ALL.filter(c=>!c.hidden&&!(c.pub>Date.now()));rebuild();renderAdmin();doneLoading()},e=>{console.error(e);showErr(e.code||'エラー')});
    if(IS_ADMIN_PAGE)F.getRedirectResult(auth).catch(e=>{const m=$('#lgmsg');if(m)m.textContent='ログインできませんでした(エラー: '+((e&&e.code)||'unknown')+')'});
    F.onAuthStateChanged(auth,u=>{if(IS_ADMIN_PAGE){adminAuth(u);return}if(u){watchMine();if(CLOUD.uid!=u.uid)cloudLoad(u)}else F.signInAnonymously(auth).catch(e=>{console.warn('匿名ログインできませんでした',e&&e.code);CLOUD.state='off';drawSync()})});
  }catch(e){console.error('Firebaseの初期化に失敗',e);setTimeout(()=>showErr('初期化失敗'),3000)}
})();

/* ---------- 画面切り替え・年齢確認 ---------- */
{const ta=$('#toApply');if(ta)ta.onclick=()=>{show('apply');scrollTo(0,0)};const tb=$('#toApplyAdmin');if(tb)tb.onclick=()=>{show('apply');scrollTo(0,0)}}
{const tp=$('#toAppeal');if(tp)tp.onclick=()=>{show('appeal');scrollTo(0,0)}}
$('#apBack2').onclick=()=>{show('gacha');scrollTo(0,0)};
$('#apBack').onclick=()=>{show(IS_ADMIN_PAGE?'admin':'gacha');scrollTo(0,0)};
if(CONFIG&&CONFIG.contact){const c=$('#contact');if(c){c.textContent=`掲載停止・お問い合わせ: ${CONFIG.contact}`;c.hidden=false}}
if(IS_ADMIN_PAGE){document.querySelector('nav').hidden=true;show('admin')}
else{
  {const g=$('#syncgo'),g2=$('#syncgo2');if(g)g.onclick=linkGoogle;if(g2)g2.onclick=linkGoogle;drawSync()}
  if(!S.adult)$('#gate').hidden=false;
  $('#g-yes').onclick=()=>{S.adult=true;save();$('#gate').hidden=true};
  $('#g-no').onclick=()=>{$('#g-msg').textContent='申し訳ありません。18歳未満の方はご利用いただけません。'};
}
rebuild();drawChips();
/* ---------- 対戦 CAST BATTLE(試作) ---------- */
/* タイプ・必殺技・ヘルプスキルはカードIDから決まる(レア度は強さに関係しない) */
const BTYPES=[['カリスマ','#ff5fa2','シャンパンラッシュ','相手に40ダメージ'],['テクニシャン','#a05cff','顧客管理','相手の次のターンの消費EP+2'],['ヒーラー','#3fd29a','奇跡の接客','自分のHPを40回復'],['ディフェンダー','#3fa8ff','神対応','攻撃ダメージを無効化し、50%を反射'],['サポーター','#f2c14e','オーラス','相手に25ダメージ＋EP3回復'],['トリックスター','#ff8a3d','ラストオーダー','HP30以下なら55ダメージ(それ以外は20)']];
const BHELPS=[['神ヘルプ','攻撃ダメージ+10(このターンか次の攻撃)'],['チームプレー','EPを2回復'],['完璧な気配り','HPを15回復'],['鉄壁の接客','このターンの被ダメージを70%カット'],['出禁','相手は次のターン、今回と同じ行動を使えない'],['延長交渉','相手のEPを2減らす'],['同業返し','このターンの被ダメージの50%を相手にも与える'],['ヘルプカット','相手が同じターンに使ったヘルプを無効化'],['サプライズ','攻撃+10、相手の軽減・無効化を無視(このターンか次の攻撃)'],['追加注文','HP50以下なら追加で25ダメージ'],['テーブルチェンジ','自分への弱体効果を解除し、EP+2'],['場内指名','使用済みのもう一方のヘルプを再使用可能に']];
const BACTS={atk:['通常接客',1,'相手に10ダメージ'],rush:['VIP接客',4,'相手に35ダメージ'],vip:['チェイサー',2,'被ダメージ75%軽減(連続使用で効果ダウン)'],kake:['駆け引き',2,'VIP接客・必殺技を無効化/チェイサーを見破る。読み勝ちで15ダメージ'],heal:['お色直し',3,'HPを12回復(HP50以下なら20)'],h0:['ヘルプ①',1,''],h1:['ヘルプ②',1,''],sp:['必殺技',4,''],rest:['待機',0,'EPをさらに2回復']};
/* ボタン用の短い説明(1行に収まる長さ) */
const BTSHORT=['40ダメージ','相手の消費EP+2','HPを40回復','無効化＆50%反射','25ダメ＋EP+3','20(瀕死なら55)'];
const BHSHORT=['攻撃+10','EP+2','HPを15回復','被ダメ70%カット','相手の同じ技を封印','相手のEP-2','被ダメ50%反射','相手のヘルプを無効','攻撃+10・防御貫通','HP50以下で+25ダメ','弱体解除＋EP+2','使ったヘルプを再使用'];
const BASHORT={atk:'10ダメージ',rush:'35ダメージ',kake:'読み勝ちで15ダメ',heal:'HP+12(ピンチ時+20)',rest:'EPを+4回復'};
const AORD=['atk','rush','vip','kake','heal','h0','h1','sp','rest'];
const castKey=id=>String(id).split(':')[0];
/* デモ版: キャストの並び順でタイプを6種、カードの並び順でヘルプを12種、均等に割り振る */
let BTY=null,BHP=null;
function bmaps(){if(BTY&&BTY.n==CAST.length)return;BTY={n:CAST.length};BHP={};CASTS.forEach((c,i)=>BTY[c.id]=i%6);CAST.forEach((c,j)=>BHP[c.id]=(j*5)%12)}
const btype=id=>{bmaps();const k=castKey(id);return k in BTY?BTY[k]:hashI(k+'ty')%6};
const bhelp=id=>{bmaps();const k=String(id);return k in BHP?BHP[k]:hashI(k+'hp')%12};
const VIPR=[.25,.5,.75];/* チェイサー: 連続で使うと軽減が 75%→50%→25% に下がる */
const MAXT=8,TSEC=60;
const newP=()=>({ban:'',banN:'',dealt:0,hp:100,ep:3,sp:false,hu:[false,false],atkUp:0,pierce:false,cd:0,cu:0,cdN:0,cuN:0});
const bcost=(P,a)=>a=='rest'?0:Math.max(0,BACTS[a][1]+P.cu-P.cd);
const bcan=(P,a)=>!(P.ban&&P.ban==a)&&!(a=='sp'&&P.sp)&&!(a=='h0'&&P.hu[0])&&!(a=='h1'&&P.hu[1])&&P.ep>=bcost(P,a);
const actName=(deck,a)=>a=='sp'?BTYPES[btype(deck[0])][2]:a=='h0'?BHELPS[bhelp(deck[1])][0]:a=='h1'?BHELPS[bhelp(deck[2])][0]:BACTS[a][0];
/* 1ターンの処理: 仕様書の処理順(EP消費→無効化→防御→攻撃→反射→回復→勝敗→EP回復)
   行動は「メイン行動」＋「ヘルプ(任意・ターンを使わない)」。例: 'rush+h0' */
const MAINS=['atk','rush','sp','vip','kake','heal','rest'];
const parseMv=s=>{const [m,h]=String(s||'rest').split('+');return [MAINS.includes(m)?m:'rest',h=='h0'||h=='h1'?h:'']};
const okMv=s=>/^(atk|rush|sp|vip|kake|heal|rest)(\+h[01])?$/.test(String(s));
const bcanMv=(P,m,h)=>bcan(P,m)&&(!h||(bcan(P,h)&&P.ep>=bcost(P,m)+bcost(P,h)));
const mvName=(deck,mv)=>{const [m,h]=parseMv(mv);return (h?actName(deck,h)+'＋':'')+actName(deck,m)};
function bresolve(P,D,act,nm){
  const pr=[0,1].map(i=>{let [m,h]=parseMv(act[i]);if(!bcan(P[i],m))m='rest';if(h&&!bcanMv(P[i],m,h))h='';return [m,h]});
  const a=pr.map(x=>x[0]),hs=pr.map(x=>x[1]),log=[];
  const main=a.map((x,i)=>x=='sp'?'S'+btype(D[i][0]):x);
  const help=hs.map((h,i)=>h?'H'+bhelp(D[i][h=='h0'?1:2]):'');
  const hn=i=>hs[i]?actName(D[i],hs[i]):'';
  const hp0=P.map(p=>p.hp);
  // 1. EP消費・使用回数
  [0,1].forEach(i=>{const p=P[i],x=a[i],h=hs[i];p.ep-=bcost(p,x)+(h?bcost(p,h):0);p.vs=x=='vip'?(p.vs||0)+1:0;if(x=='sp')p.sp=true;if(h=='h0')p.hu[0]=true;if(h=='h1')p.hu[1]=true;p.cd=0;p.cu=0;p.ban=''});
  // 2. 妨害・無効化
  const nulM=[false,false],nulH=[false,false];
  [0,1].forEach(i=>{const o=1-i;if(help[i]=='H7'&&help[o]){nulH[o]=true;log.push(`${nm[i]}のヘルプカットで、${nm[o]}の「${hn(o)}」が無効に`)}});
  [0,1].forEach(i=>{const o=1-i;if(main[i]=='kake'&&(a[o]=='rush'||a[o]=='sp')){nulM[o]=true;log.push(`${nm[i]}が読み勝ち!${nm[o]}の「${actName(D[o],a[o])}」を無効化`)}});
  const M=main.map((x,i)=>nulM[i]?'none':x),H=help.map((x,i)=>nulH[i]?'':x);
  const cleanse=[0,1].map(i=>H[i]=='H10');
  cleanse.forEach((c,i)=>{if(c){P[i].cuN=0;P[i].banN='';P[i].ep+=2;log.push(`${nm[i]}はテーブルチェンジで弱体効果を解除し、EP+2`)}});
  // 3. 防御
  const red=M.map(x=>x=='vip'),half=H.map(x=>x=='H3'),block=[false,false],royal=M.map(x=>x=='S3'),ctr=H.map(x=>x=='H6');
  // 4. 攻撃(神ヘルプ・サプライズは同じターンの攻撃にもかかる)
  const pierce=[false,false],dmg=[0,0];
  [0,1].forEach(i=>{const p=P[i],o=1-i,x=M[i];
    if(H[i]=='H0'){p.atkUp+=10}if(H[i]=='H8'){p.pierce=true;p.atkUp+=10}
    let d=(x=='kake'&&((nulM[o]&&(a[o]=='rush'||a[o]=='sp'))||M[o]=='vip'))?15:x=='atk'?10:x=='rush'?35:x=='S0'?40:x=='S4'?25:x=='S5'?(hp0[i]<=30?55:20):0;
    if(H[i]=='H9'&&hp0[i]<=50)d+=25;
    if(x=='kake'&&M[o]=='vip'){pierce[i]=true;log.push(`${nm[i]}が見破った!${nm[o]}のチェイサーを貫通`)}
    if(d>0){if(p.atkUp){d+=p.atkUp;p.atkUp=0}if(p.pierce){pierce[i]=true;p.pierce=false}}dmg[i]=d});
  const taken=[0,0],refl=[0,0];
  [0,1].forEach(i=>{const o=1-i,d=dmg[o];if(!d)return;let t=d;
    if(!pierce[o]&&(block[i]||royal[i])){t=0;if(royal[i]){refl[o]+=Math.floor(d*.5)}}
    else if(!pierce[o]&&red[i])t=Math.floor(d*VIPR[Math.min(P[i].vs-1,2)]);
    if(!pierce[o]&&half[i])t=Math.floor(t*.3);taken[i]=t;
    log.push(`${nm[o]}の「${mvName(D[o],a[o]+(H[o]=='H0'||H[o]=='H8'||H[o]=='H9'?'+'+hs[o]:''))}」→ ${nm[i]}に${t}ダメージ${pierce[o]&&(block[i]||royal[i]||red[i])?'(防御を貫通)':t<d?`(${d}を防御)`:''}`)});
  // 5. 同業返し・反射
  [0,1].forEach(i=>{if(ctr[i]&&taken[i])refl[1-i]+=Math.floor(taken[i]*.5)});
  [0,1].forEach(i=>{if(refl[i])log.push(`反射で${nm[i]}に${refl[i]}ダメージ`)});
  // 6. 回復・その他の効果
  const heal=[0,1].map(i=>(M[i]=='heal'?(hp0[i]<=50?20:12):M[i]=='S2'?40:0)+(H[i]=='H2'?15:0));
  [0,1].forEach(i=>{P[i].dealt+=taken[1-i]+refl[1-i]});
  const epg=[2,2];
  [0,1].forEach(i=>{const p=P[i],o=1-i,x=M[i],y=H[i];
    p.hp=Math.max(0,Math.min(100,p.hp-taken[i]-refl[i]+heal[i]));if(heal[i])log.push(`${nm[i]}はHPを${heal[i]}回復`);
    if(x=='rest')epg[i]+=2;if(x=='S4')epg[i]+=3;if(y=='H1'){epg[i]+=2;log.push(`${nm[i]}はチームプレーでEP+2`)}
    if(y=='H0'&&p.atkUp)log.push(`${nm[i]}は神ヘルプで次の攻撃+10`);
    if(y=='H8'&&p.pierce)log.push(`${nm[i]}はサプライズを準備`);
    if(y=='H5'){const st=Math.min(2,P[o].ep);P[o].ep-=st;log.push(`${nm[i]}の延長交渉!${nm[o]}のEPを${st}減らした`)}
    if(y=='H4'){if(cleanse[o])log.push(`出禁はテーブルチェンジで防がれた`);else if(a[o]!='rest'){P[o].banN=a[o];log.push(`${nm[i]}の出禁!${nm[o]}は次のターン「${actName(D[o],a[o])}」を使えない`)}else log.push(`${nm[i]}の出禁は空振り(相手が待機)`)}
    if(x=='S1'){if(cleanse[o])log.push(`顧客管理はテーブルチェンジで防がれた`);else{P[o].cuN=2;log.push(`${nm[i]}の顧客管理!${nm[o]}は次のターン消費EP+2`)}}
    if(y=='H11'){const j=hs[i]=='h0'?1:0;if(p.hu[j]){p.hu[j]=false;log.push(`${nm[i]}は場内指名でヘルプを再使用可能に`)}}
    if(((x=='vip'||x=='S3')&&!dmg[o])||(y=='H3'&&!dmg[o])||(x=='kake'&&!(nulM[o])&&M[o]!='vip'))log.push(`${nm[i]}の「${actName(D[i],x=='kake'||x=='vip'||x=='S3'?a[i]:hs[i])}」は空振り`)});
  // 8. EP回復・次のターンの効果
  [0,1].forEach(i=>{const p=P[i];p.ep=Math.min(10,p.ep+epg[i]);p.cu=p.cuN;p.cuN=0;p.cd=p.cdN;p.cdN=0;p.ban=p.banN||'';p.banN=''});
  return {a,hs,log,main,help,nulM,nulH};
}
function breplay(D,moves,nm){const P=[newP(),newP()],turns=[];for(const mv of moves){if(P[0].hp<=0||P[1].hp<=0||turns.length>=MAXT)break;turns.push(bresolve(P,D,mv,nm))}
  const over=P[0].hp<=0||P[1].hp<=0||turns.length>=MAXT;const h0=Math.max(0,P[0].hp),h1=Math.max(0,P[1].hp);
  /* 同じHP(同時KO含む)なら、与えたダメージの合計が多い方の勝ち */
  const res=!over?'':h0>h1?'win':h0<h1?'lose':P[0].dealt>P[1].dealt?'win':P[0].dealt<P[1].dealt?'lose':'draw';return{P,turns,over,res}}

/* ----- CPU ----- */
function cpuPick(me,op,D){const ok=MAINS.filter(a=>bcan(me,a));const hp=me.hp,dm={atk:10,rush:35};const sp=btype(D[0]);
  const spD=sp==0?40:sp==4?25:sp==5?(hp<=30?55:20):0;let m=null;
  const kill=ok.find(a=>(a=='sp'&&spD+me.atkUp>=op.hp)||(dm[a]&&dm[a]+me.atkUp>=op.hp));if(kill&&Math.random()<.8)m=kill;
  if(!m){const w={};const add=(a,v)=>{if(ok.includes(a))w[a]=(w[a]||0)+v};
    add('atk',3);add('rush',me.ep>=6?4:2);add('sp',(sp==2&&hp<=55)||(sp==5&&hp<=30)?8:sp==2||sp==3?1:3);
    add('heal',hp<=50?4:0);add('vip',op.ep>=4?2:.5);add('kake',op.ep>=4?2.5:.3);add('rest',me.ep<=2?4:.5);
    const ks=Object.keys(w);let r=Math.random()*ks.reduce((s,x)=>s+w[x],0);m='rest';for(const x of ks){r-=w[x];if(r<=0){m=x;break}}}
  /* ヘルプはメイン行動に添える(使えるときに4割くらい) */
  const hs=['h0','h1'].filter(h=>bcanMv(me,m,h));if(hs.length&&Math.random()<.4)return m+'+'+hs[Math.floor(Math.random()*hs.length)];return m}

/* ----- デッキ ----- */
let BDECK=[],BG=null,broomUnsub=null,bslot=0,btimer=0;
const owned=()=>CAST.filter(c=>S.own[c.id]).map(c=>c.id);
const SLOTN=['本指名','ヘルプ①','ヘルプ②'];
const freeCast=(d,id)=>!d.some(x=>castKey(x)==castKey(id));
function autoDeck(){const o=owned();const d=[];const pick=f=>{const c=o.find(id=>freeCast(d,id)&&f(id));if(c)d.push(c)};
  pick(id=>[0,5].includes(btype(id)));pick(id=>[0,1,8].includes(bhelp(id)));pick(id=>[2,3,4].includes(bhelp(id)));
  for(const id of o)if(d.length<3&&freeCast(d,id))d.push(id);
  const rent=CAST.filter(c=>c.rar=='N');while(d.length<3&&rent.length){const c=rent.splice(Math.floor(Math.random()*rent.length),1)[0];if(freeCast(d,c.id))d.push(c.id)}return d}
function loadDeck(){const o=new Set(owned());let d=((S.battle&&S.battle.deck3)||[]).filter(id=>byId[id]&&(o.has(id)||byId[id].rar=='N'));d=d.filter((x,i)=>d.findIndex(y=>castKey(y)==castKey(x))==i).slice(0,3);if(d.length<3){for(const x of autoDeck())if(d.length<3&&freeCast(d,x))d.push(x)}return d}
const saveDeck=()=>{S.battle={...(S.battle||{}),deck3:BDECK};save()};
const tyTag=id=>{const t=BTYPES[btype(id)];return `<span class="btag" style="--c:${t[1]}">${t[0]}</span>`};
function mini(id,o={}){const c=byId[id];if(!c)return '<div class="bmini unk"></div>';return `<div class="bmini ${o.cls||''}" data-id="${esc(id)}">${card(c,c.rar)}${o.hide?'':tyTag(id)}</div>`}
function renderLobby(){if(!$('#v-battle'))return;if(BDECK.length!=3||BDECK.some(id=>!byId[id]))BDECK=loadDeck();const o=new Set(owned());
  $('#bslots').innerHTML=BDECK.map((id,i)=>{const t=BTYPES[btype(id)],h=BHELPS[bhelp(id)];return `<button type="button" class="bslot ${i==bslot?'sel':''}" data-s="${i}"><span class="bsl">${SLOTN[i]}</span>${mini(id)}<span class="bsk"><b>${i==0?t[2]:h[0]}</b><small>${i==0?t[3]:h[1]}</small></span>${o.has(id)?'':'<span class="brent">レンタル</span>'}</button>`}).join('');
  if(!$('#bsheet').hidden)renderPick()}
let bf='all',bsortv='rar';
const BSORT={rar:SORTS.rar,name:SORTS.name,new:SORTS.new};
function openPick(i){bslot=i;bf='all';$('#bq').value='';$('#bsheet').hidden=false;document.body.style.overflow='hidden';renderLobby();renderPick();$('#bpool').scrollTop=0}
function closePick(){$('#bsheet').hidden=true;document.body.style.overflow='';if($('#bpool')._io)$('#bpool')._io.disconnect()}
function renderPick(){const main=bslot==0;
  $('#bshT').textContent=`${SLOTN[bslot]}を選ぶ`;
  const opts=main?BTYPES.map((t,k)=>[k,t[0],t[1]]):BHELPS.map((h,k)=>[k,h[0],'#a05cff']);
  $('#bfil').innerHTML=[['all','すべて','#fff'],...opts].map(([k,n,c])=>`<button type="button" data-f="${k}" aria-pressed="${String(k)==String(bf)}" style="--c:${c}">${esc(n)}</button>`).join('');
  $('#bsort').value=bsortv;
  const q=$('#bq').value.trim().toLowerCase(),others=BDECK.filter((_,i)=>i!=bslot);
  const all=owned().map(id=>byId[id]).filter(Boolean);
  let skip=0;const list=all.filter(c=>{if(!freeCast(others,c.id)){skip++;return false}
    const sk=main?BTYPES[btype(c.id)]:BHELPS[bhelp(c.id)];
    if(bf!='all'&&(main?btype(c.id):bhelp(c.id))!=+bf)return false;
    return !q||(c.name+c.store+c.pref+c.area+sk.join('')+(main?'':BTYPES[btype(c.id)][0])).toLowerCase().includes(q)}).sort(BSORT[bsortv]||SORTS.rar);
  $('#bshn').textContent=`${list.length}枚`+(skip?`(チームにいるキャストと同じ人の${skip}枚は除外)`:'');
  if(!list.length){$('#bpool').innerHTML=`<p class="note" style="grid-column:1/-1;text-align:center;padding:24px 0">${all.length?'条件に合うカードがありません':'ガチャでカードを集めると、ここから選べます'}</p>`;return}
  chunked($('#bpool'),list,c=>{const id=c.id,sk=main?BTYPES[btype(id)].slice(2):BHELPS[bhelp(id)];return `<button type="button" class="bpc ${BDECK[bslot]==id?'cur':''}" data-id="${esc(id)}">${mini(id)}<span class="bpn"><b>${esc(c.name)}</b><em>${esc(sk[0])}</em><small>${esc(sk[1])}</small></span></button>`},30)}

function bview(v){$('#blobby').hidden=v!='lobby';$('#bwait').hidden=v!='wait';$('#bplay').hidden=v!='play';document.body.classList.toggle('inbattle',v=='play');if(v=='lobby')renderLobby()}
let QM=null;/* ランダム対戦で待っている部屋 {code,iv} */
function leaveRoom(){if(broomUnsub){broomUnsub();broomUnsub=null}clearInterval(btimer);if(QM){clearInterval(QM.iv);QM=null}}
if($('#v-battle')){
  $('#bslots').onclick=e=>{const b=e.target.closest('.bslot');if(!b)return;openPick(+b.dataset.s)};
  $('#bshX').onclick=closePick;$('#bsheet').onclick=e=>{if(e.target.id=='bsheet')closePick()};
  $('#bq').oninput=debounce(renderPick);$('#bsort').onchange=e=>{bsortv=e.target.value;renderPick()};
  $('#bfil').onclick=e=>{const b=e.target.closest('button[data-f]');if(!b)return;bf=b.dataset.f;renderPick()};
  $('#bpool').onclick=e=>{const b=e.target.closest('.bpc');if(!b)return;if(!freeCast(BDECK.filter((_,i)=>i!=bslot),b.dataset.id))return;BDECK[bslot]=b.dataset.id;saveDeck();closePick();renderLobby()};
  $('#bauto').onclick=()=>{BDECK=autoDeck();saveDeck();renderLobby()};
  $('#bcpu').onclick=()=>{const pool=CAST.map(c=>c.id).sort(()=>Math.random()-.5);const op=[];for(const id of pool)if(op.length<3&&freeCast(op,id))op.push(id);startMatch({mode:'cpu',my:BDECK.slice(),op,moves:[],opn:'CPU'})};
  const ensureFB=async()=>{if(!FB)throw new Error('オンラインに接続できません。再読み込みしてください。');const {auth,F}=FB;if(!auth.currentUser)await F.signInAnonymously(auth);return auth.currentUser.uid};
  const bmsg=t=>$('#bmsg').textContent=t;
  $('#bmake').onclick=async()=>{bmsg('部屋を作っています…');try{const me=await ensureFB();const {fs,F}=FB;let code='';
    for(let k=0;k<6;k++){const c=String(1000+Math.floor(Math.random()*9000));const ex=await F.getDoc(F.doc(fs,'rooms',c));if(!ex.exists()||ex.data().h==me){code=c;break}}
    if(!code)throw new Error('部屋が混んでいます。もう一度お試しください');
    await F.setDoc(F.doc(fs,'rooms',code),{h:me,g:'',hd:BDECK,gd:[],m:{},at:Date.now()});bmsg('');watchRoom(code,'h')}catch(e){console.error(e);bmsg('作れませんでした: '+(e.code||e.message))}};
  $('#bjoin').onclick=async()=>{const code=$('#bcode').value.trim();if(!/^\d{4}$/.test(code)){bmsg('部屋番号は4桁の数字です');return}bmsg('入室しています…');
    try{const me=await ensureFB();const {fs,F}=FB;const r=F.doc(fs,'rooms',code);const d=await F.getDoc(r);if(!d.exists())throw new Error('その部屋は見つかりません');const x=d.data();
      if(x.h==me){watchRoom(code,'h');return}if(x.g&&x.g!=me)throw new Error('その部屋はもう対戦中です');
      if(!x.g)await F.updateDoc(r,{g:me,gd:BDECK});bmsg('');watchRoom(code,'g')}catch(e){console.error(e);bmsg('入れませんでした: '+(e.code||e.message))}};
  $('#bcancel').onclick=()=>{const q=QM;leaveRoom();bview('lobby');if(q&&FB){FB.F.updateDoc(FB.F.doc(FB.fs,'rooms',q.code),{pub:false}).catch(()=>{})}};
  /* ランダム対戦: 待っている人がいれば入り、いなければ部屋を作って待つ */
  $('#bquick').onclick=async()=>{bmsg('対戦相手を探しています…');$('#bquick').disabled=true;
    try{const me=await ensureFB();const {fs,F}=FB,now=Date.now();
      let snap={docs:[]};try{snap=await F.getDocs(F.query(F.collection(fs,'rooms'),F.where('pub','==',true),F.where('g','==',''),F.limit(20)))}catch(e){console.error('search',e);if(e.code=='permission-denied')throw Object.assign(new Error('部屋の検索が許可されていません(Firestoreのルールを確認してください)'),{code:'permission-denied(検索)'})}
      const cands=snap.docs.filter(d=>{const x=d.data();return x.h!=me&&now-(x.hb||0)<25000}).sort(()=>Math.random()-.5);
      for(const d of cands){let ok=false;try{ok=await F.runTransaction(fs,async tx=>{const x=(await tx.get(d.ref)).data();if(!x||x.g||!x.pub)return false;tx.update(d.ref,{g:me,gd:BDECK,pub:false});return true})}catch(e){console.error(e)}
        if(ok){bmsg('');watchRoom(d.id,'g');return}}
      let code='';for(let k=0;k<6;k++){const c=String(1000+Math.floor(Math.random()*9000));const ex=await F.getDoc(F.doc(fs,'rooms',c));if(!ex.exists()||ex.data().h==me){code=c;break}}
      if(!code)throw new Error('混み合っています。もう一度お試しください');
      try{await F.setDoc(F.doc(fs,'rooms',code),{h:me,g:'',hd:BDECK,gd:[],m:{},at:Date.now(),pub:true,hb:Date.now()})}catch(e){throw Object.assign(e,{code:(e.code||'')+'(部屋作成)'})}bmsg('');watchRoom(code,'h',true);
      const ref=F.doc(fs,'rooms',code);QM={code,iv:setInterval(()=>{F.updateDoc(ref,{hb:Date.now()}).catch(()=>{})},10000)}}
    catch(e){console.error(e);bmsg('マッチングできませんでした: '+(e.code||e.message))}finally{$('#bquick').disabled=false}};
  $('#bshare').onclick=async()=>{const url=location.origin+'/?room='+$('#broom').textContent,t='ヨルコレで対戦しよう!部屋番号 '+$('#broom').textContent;
    try{if(navigator.share){await navigator.share({text:t,url});return}}catch(e){return}try{await navigator.clipboard.writeText(t+'\n'+url);$('#bshare').textContent='コピーしました'}catch(e){}};
  $('#bff').onclick=surrender;
  $('#binfoB').onclick=()=>openInfo();$('#binfo').onclick=e=>{if(e.target.id=='binfo'||e.target.closest('.bin-x'))$('#binfo').hidden=true};
  $('#bplay').addEventListener('click',e=>{const c=e.target.closest('[data-info]');if(c)openInfo(c.dataset.info)});
  $('#bacts').onclick=e=>{const hb=e.target.closest('button[data-h]');if(hb&&!hb.disabled&&BG){BG.selHelp=BG.selHelp==hb.dataset.h?'':hb.dataset.h;drawMatch();return}const b=e.target.closest('button[data-a]');if(b&&!b.disabled)bchoose(b.dataset.a)};
  const qr=new URLSearchParams(location.search).get('room'),bnav=document.querySelector('nav [data-v="battle"]');if(qr&&/^\d{4}$/.test(qr)&&bnav&&!bnav.hidden){$('#bcode').value=qr;setTimeout(()=>{show('battle');bmsg('「部屋に入る」を押すと対戦が始まります')},300)}
}

/* ----- オンライン: 選んだ行動は暗号化(ハッシュ)して先に送り、両者そろってから公開する ----- */
const sha=async s=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const VER={};
function roomMoves(x,side){const o=side=='h'?'g':'h',m=x.m||{},mv=[];
  for(let t=0;t<MAXT;t++){const a=m[side+t+'r'],b=m[o+t+'r'];if(!a||!b)break;const key=x._code+':'+t;
    if(!(key in VER)){VER[key]=null;Promise.all([sha(a),sha(b)]).then(([ha,hb])=>{VER[key]=ha==m[side+t+'c']&&hb==m[o+t+'c'];if(BG&&BG.room){BG.moves=roomMoves(BG.room,BG.side);onlineStep()}})}
    if(VER[key]==null)break;const pa=a.split(':')[0],pb=b.split(':')[0];
    mv.push([okMv(pa)?pa:'rest',VER[key]&&okMv(pb)?pb:'rest'])}return mv}
function watchRoom(code,side,quick){leaveRoom();$('#broom').textContent=code;$('#bshare').textContent='招待リンクを送る';$('#bwait').classList.toggle('quick',!!quick);bview('wait');const {fs,F}=FB,o=side=='h'?'g':'h';
  const ref=F.doc(fs,'rooms',code);
  const handle=x=>{if(!x)return;x._code=code;
    if(!x[o]||!(x[o+'d']||[]).length){if(!BG||BG.code!=code)bview('wait');return}
    if(!BG||BG.code!=code)startMatch({mode:'online',code,side,my:x[side+'d'],op:x[o+'d'],moves:[],opn:'相手',room:x});
    BG.room=x;BG.moves=roomMoves(x,side);onlineStep()};
  const unsub=F.onSnapshot(ref,d=>handle(d.data()),e=>{console.error(e);$('#bnote').textContent='接続が切れました: '+(e.code||'')});
  /* スマホで別アプリ(LINEなど)に切り替えると通知が止まることがあるので、3秒ごとと画面に戻った時に読み直す */
  const poll=async()=>{if(document.hidden)return;try{const d=await (F.getDocFromServer||F.getDoc)(ref);handle(d.data())}catch(e){}};
  const iv=setInterval(poll,3000),vis=()=>{if(!document.hidden)poll()};document.addEventListener('visibilitychange',vis);
  broomUnsub=()=>{unsub();clearInterval(iv);document.removeEventListener('visibilitychange',vis)}}
async function onlineStep(){if(!BG||BG.mode!='online')return;const x=BG.room,m=x.m||{},t=BG.moves.length,s=BG.side,o=s=='h'?'g':'h';
  const k='cb-'+BG.code+'-'+t;let mine=null;try{mine=JSON.parse(sessionStorage.getItem(k))}catch(e){}
  if(m[s+t+'c']&&m[o+t+'c']&&!m[s+t+'r']&&mine){const {fs,F}=FB;try{await F.updateDoc(F.doc(fs,'rooms',BG.code),{['m.'+s+t+'r']:mine.a+':'+mine.salt})}catch(e){console.error(e)}}
  BG.waiting=!!m[s+t+'c'];BG.oppReady=!!m[o+t+'c'];drawMatch()}

/* ----- 試合 ----- */
function startMatch(st){BG={...st,shown:0,turnAt:Date.now(),tturn:-1};ffArm=0;$('#bff').textContent='降参する';$('#bff').classList.remove('arm');bview('play');$('#bfme').dataset.id='';$('#bfme').className='bfig me';$('#bfop').className='bfig op';$('#bopn').textContent=st.opn;$('#bplay').scrollIntoView({block:'start'});
  clearInterval(btimer);btimer=setInterval(btick,250);drawMatch()}
function bstate(){const nm=['あなた',BG.opn];const R=breplay([BG.my,BG.op],BG.moves,nm);
  const m=(BG.room&&BG.room.m)||{},o=BG.side=='h'?'g':'h';const meF=BG.ff||(BG.mode=='online'&&m[BG.side+'ff']),opF=BG.mode=='online'&&m[o+'ff'];
  if(!R.over&&(meF||opF)){R.over=true;R.res=meF?'lose':'win';R.ff=meF?'me':'op'}return R}
/* 技の説明(対戦中にいつでも見られる) */
function openInfo(focus){if(!BG)return;const R=bstate();const oused=[0,1].map(i=>R.turns.some(t=>t.hs[1]=='h'+i));
  const row=(lab,n,d,cls='')=>`<div class="bin-r ${cls}"><i>${lab}</i><div><b>${esc(n)}</b><small>${esc(d)}</small></div></div>`;
  const team=(D,me)=>row('必',BTYPES[btype(D[0])][2],BTYPES[btype(D[0])][3]+'(1試合1回・EP4)','sp')+[0,1].map(i=>me||oused[i]?row(i?'②':'①',BHELPS[bhelp(D[i+1])][0],BHELPS[bhelp(D[i+1])][1]+'(1試合1回・EP1)'):row(i?'②':'①','？？？','まだ使われていません')).join('');
  const basic=['atk','rush','vip','kake','heal','rest'].map(a=>row(BACTS[a][1],BACTS[a][0],a=='vip'?'被ダメージ75%軽減。連続で使うと50%→25%に下がる':a=='kake'?'相手のVIP接客・必殺技を無効化し、チェイサーは見破って貫通。読み勝つと15ダメージ':BACTS[a][2],'b')).join('');
  $('#binfo .bin-b').innerHTML=`<h4 class="${focus=='me'?'hl':''}">あなたのチーム</h4>${team(BG.my,true)}<h4 class="${focus=='op'?'hl':''}">${esc(BG.opn)}のチーム</h4>${team(BG.op,false)}<h4>基本の行動(数字は消費EP)</h4>${basic}<p class="note">ヘルプは「＋」で選んでからメイン行動を選ぶと、同じターンに一緒に使えます。</p>`;
  $('#binfo').hidden=false;const h=$('#binfo .hl');if(h)h.scrollIntoView({block:'start'})}
let ffArm=0;
async function surrender(){if(!BG)return;const R=bstate();if(R.over)return;const b=$('#bff');
  if(Date.now()-ffArm>3000){ffArm=Date.now();b.textContent='もう一度押すと降参';b.classList.add('arm');setTimeout(()=>{if(b){b.textContent='降参する';b.classList.remove('arm')}},3000);return}
  ffArm=0;if(BG.mode=='cpu'){BG.ff=true;drawMatch();return}
  BG.ff=true;drawMatch();const {fs,F}=FB;try{await F.updateDoc(F.doc(fs,'rooms',BG.code),{['m.'+BG.side+'ff']:true})}catch(e){console.error(e)}}
async function bchoose(m){if(!BG||BG.waiting)return;const R=bstate();if(R.over)return;const h=BG.selHelp&&bcanMv(R.P[0],m,BG.selHelp)?BG.selHelp:'';if(!bcanMv(R.P[0],m,h))return;const a=m+(h?'+'+h:'');BG.selHelp='';
  if(BG.mode=='cpu'){const ca=cpuPick(R.P[1],R.P[0],BG.op);BG.moves.push([a,ca]);drawMatch();return}
  BG.waiting=true;drawMatch();const t=BG.moves.length,salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
  try{sessionStorage.setItem('cb-'+BG.code+'-'+t,JSON.stringify({a,salt}))}catch(e){}
  const {fs,F}=FB;try{await F.updateDoc(F.doc(fs,'rooms',BG.code),{['m.'+BG.side+t+'c']:await sha(a+':'+salt)})}catch(e){console.error(e);BG.waiting=false;$('#bnote').textContent='送信できませんでした: '+(e.code||'');drawMatch()}}
const RING=2*Math.PI*26;
/* ---------- 技ごとの演出 ---------- */
const FXD=1150;
const CUT={S0:['シャンパンラッシュ','#fff1c2','#d9ae4f','#2a1a00'],S1:['顧客管理','#c9a0ff','#5a1fa8','#fff'],S2:['奇跡の接客','#c8ffe6','#3fd29a','#062a1c'],S3:['神対応','#fffbe6','#ffd36b','#2a1a00'],S4:['オーラス','#ffd0e8','#ff5fa2','#fff'],S5:['ラストオーダー','#9fb4ff','#121a4a','#fff']};
function fxEl(L,cls,html='',css=''){const e=document.createElement('div');e.className='fx '+cls;if(css)e.style.cssText=css;e.innerHTML=html;L.appendChild(e);return e}
const rnd=(a,b)=>a+Math.random()*(b-a);
function fxParts(L,cls,n,side,mk){let h='';for(let i=0;i<n;i++)h+=mk(i);return fxEl(L,cls+' on-'+side,h)}
function bfx(side,k,nul,D,a){const st=$('.bstage');if(!st)return;let L=st.querySelector('.bfxl');if(!L){L=document.createElement('div');L.className='bfxl';st.appendChild(L)}
  const other=side=='me'?'op':'me';const gone=[];const add=e=>{gone.push(e);return e};
  const cut=(t,c1,c2,ink,small)=>add(fxEl(L,`fx-cut ${small?'sm':''} cut-${side}`,`<span>${esc(t)}</span>`,`--c1:${c1};--c2:${c2};--ink:${ink}`));
  const proj=(cls,n,mk,delay=250)=>add(fxParts(L,'fx-proj from-'+side+' '+cls,n,side,i=>`<i style="--d:${delay+i*35}ms;--y:${rnd(-30,30).toFixed(0)}px;--s:${rnd(.6,1.3).toFixed(2)}">${mk?mk(i):''}</i>`));
  const aura=(cls,on=side,html='')=>add(fxEl(L,`fx-aura ${cls} on-${on}`,html));
  const rise=(cls,n,on=side)=>add(fxParts(L,'fx-rise '+cls,n,on,i=>`<i style="--x:${rnd(-45,45).toFixed(0)}%;--d:${(i*60+rnd(0,120)).toFixed(0)}ms;--s:${rnd(.6,1.4).toFixed(2)}"></i>`));
  const flash=c=>add(fxEl(L,'fx-flash','',`--c:${c}`));
  if(k[0]=='S'){const c=CUT[k];cut(c[0],c[1],c[2],c[3])}
  else if(k[0]=='H'){cut('ヘルプ・'+BHELPS[+k.slice(1)][0],'#e7d6ff','#7a3cff','#fff',1)}
  else if(k=='none'){const n=a=='sp'?CUT['S'+btype(D[0])][0]:a=='h0'||a=='h1'?BHELPS[bhelp(D[a=='h0'?1:2])][0]:BACTS[a][0];cut(n,'#ddd','#555','#fff',1)}
  switch(k){
    case 'atk':proj('kiss',5);break;
    case 'rush':proj('vipc',3,()=>'VIP',150);aura('pop',other,'<b>VIP!</b>');flash('#ffe9a8');tone(880,.1,.15,.06,'square');break;
    case 'vip':aura('chaser',side,'<b>チェイサー</b>');break;
    case 'kake':aura('scan',other);aura('eye',side);break;
    case 'heal':rise('petal',14);break;
    case 'rest':rise('dia',8);break;
    case 'S0':proj('bub',26,null,150);aura('pop',other,'<b>POP!</b>');flash('#fff1c2');tone(880,.1,.15,.06,'square');break;
    case 'S1':aura('ledger',other,'<b>管理</b>');break;
    case 'S2':aura('pillar',side);rise('spark',16);flash('#c8ffe6');break;
    case 'S3':aura('god',side,'<b>神</b>');aura('halo',side);break;
    case 'S4':aura('spot',side);rise('note',12);proj('kiss',6,null,700);break;
    case 'S5':add(fxEl(L,'fx-night','<b></b>'+'<i></i>'.repeat(14)));aura('bell',other);proj('star',1,null,600);break;
    case 'H0':aura('halo',side);break;
    case 'H1':rise('dia',12);break;
    case 'H2':rise('petal',12);rise('spark',8);break;
    case 'H3':aura('wall',side);break;
    case 'H4':aura('ban',other,'<b>出禁</b>');break;
    case 'H5':aura('clock',side);break;
    case 'H6':aura('bolt',side);break;
    case 'H7':aura('cut',other,'<b>CUT</b>');break;
    case 'H8':add(fxParts(L,'fx-conf',22,side,i=>`<i style="--a:${rnd(0,360).toFixed(0)}deg;--r:${rnd(50,120).toFixed(0)}px;--c:${['#ff5fa2','#ffe9a8','#7bf0d9','#8fa8ff','#fff'][i%5]}"></i>`));break;
    case 'H9':aura('pop',other,'<b>追加!</b>');proj('kiss',4);break;
    case 'H10':{const f=$(side=='me'?'#bfme':'#bfop');f.classList.remove('swap');void f.offsetWidth;f.classList.add('swap');break}
    case 'H11':aura('spot',side);break;
  }
  if(nul)setTimeout(()=>add(fxEl(L,'fx-stamp on-'+side,'<b>無効</b>')),500);
  setTimeout(()=>gone.forEach(e=>e.remove()),2600)}
function btick(){if(!BG)return;const R=bstate();if(R.over)return;
  if(BG.tturn!=BG.moves.length){BG.tturn=BG.moves.length;BG.turnAt=Date.now()}
  const left=Math.max(0,TSEC-(Date.now()-BG.turnAt)/1000);const rg=$('#bring');if(rg){rg.style.strokeDashoffset=RING*(1-left/TSEC);rg.classList.toggle('hurry',left<=10)}$('#bsec').textContent=Math.ceil(left);
  if(left<=0&&!BG.waiting){BG.selHelp='';bchoose('rest')}
  if(BG.mode=='online'&&BG.waiting&&!BG.oppReady&&(Date.now()-BG.turnAt)/1000>TSEC+25&&!$('#bquit')){$('#bnote').innerHTML='相手の応答がありません。<button type="button" class="mini" id="bquit">対戦をやめる</button>';$('#bquit').onclick=()=>{leaveRoom();BG=null;bview('lobby')}}}
/* HP・EP・技の使用状況(上下のバー) */
function bhud(P,D,me,used){const hp=Math.max(0,P.hp);
  const buf=[P.atkUp?`<span class="bbf up">攻撃+${P.atkUp}</span>`:'',P.pierce?'<span class="bbf up">貫通</span>':'',P.cd?'<span class="bbf up">EP-2</span>':'',P.cu?'<span class="bbf dn">EP+2</span>':'',P.ban?`<span class="bbf dn">封:${esc(actName(D,P.ban))}</span>`:''].join('');
  const chip=(lab,name,u,hid)=>`<button type="button" class="bsc ${u?'used':''} ${hid?'hid':''}" data-info="${me?'me':'op'}"><i>${lab}</i><span>${hid?'？？？':esc(name)}</span></button>`;
  return `<div class="hrow"><b class="hname">${me?'あなた':esc(BG.opn)}</b><span class="hpbar ${hp<=30?'low':''}"><i style="width:${hp}%"></i></span><b class="hpn">${hp}</b></div>
  <div class="hrow2"><div class="bep">${Array.from({length:10},(_,i)=>`<i class="${i<P.ep?'on':''}"></i>`).join('')}<b>EP ${P.ep}</b></div>${buf}</div>
  <div class="hrow3">${chip('必',BTYPES[btype(D[0])][2],P.sp)}${chip('①',BHELPS[bhelp(D[1])][0],P.hu[0],!me&&!used[0])}${chip('②',BHELPS[bhelp(D[2])][0],P.hu[1],!me&&!used[1])}</div>`}
function bfig(id,lab){const c=byId[id];return `${c?card(c,c.rar):''}<span class="bft">${lab}</span>`}
const ACAT={atk:['攻','atk'],rush:['攻','atk'],sp:['必','sp'],vip:['守','def'],kake:['読','def'],heal:['癒','heal'],h0:['助','help'],h1:['助','help'],rest:['待','rest']};
const AVIEW=['atk','rush','sp','vip','kake','heal','h0','h1','rest'];const fullMv=(t,i)=>t.a[i]+(t.hs[i]?'+'+t.hs[i]:'');
function drawMatch(){if(!BG)return;const R=bstate(),[me,op]=R.P,n=R.turns.length;
  const oused=[0,1].map(i=>R.turns.some(t=>t.hs[1]=='h'+i));
  $('#bopp').innerHTML=bhud(op,BG.op,false,oused);$('#bme').innerHTML=bhud(me,BG.my,true,[1,1]);
  $('#bturnn').textContent=`${Math.min(n+1,MAXT)}/${MAXT}`;$('#bturnn2').textContent=`${Math.min(n+1,MAXT)}/${MAXT}`;
  if(!$('#bfme').dataset.id||$('#bfme').dataset.id!=BG.my[0]){$('#bfme').dataset.id=BG.my[0];$('#bfme').innerHTML=bfig(BG.my[0],'あなた');$('#bfop').innerHTML=bfig(BG.op[0],esc(BG.opn))}
  if(n>BG.shown){BG.shown=n;const t=R.turns[n-1],pv=breplay([BG.my,BG.op],BG.moves.slice(0,n-1),['','']).P;
    const pop=(sel,d,act)=>{const f=$(sel);f.querySelectorAll('.bpop,.bact-l').forEach(x=>x.remove());f.classList.remove('hit','heal');void f.offsetWidth;
      const dl=RM.matches?0:FXD+(t.hs[0]||t.hs[1]?550:0);f.insertAdjacentHTML('beforeend',`<span class="bact-l">${esc(act)}</span>`+(d?`<span class="bpop ${d>0?'pl':'mi'}" style="animation-delay:${dl}ms">${d>0?'+':''}${d}</span>`:''));setTimeout(()=>{if(d<0)f.classList.add('hit');if(d>0)f.classList.add('heal')},dl)};
    if(!RM.matches)[0,1].forEach(i=>{const sd=i?'op':'me',D=i?BG.op:BG.my;if(t.help[i])bfx(sd,t.help[i],t.nulH[i],D,t.hs[i]);setTimeout(()=>bfx(sd,t.main[i],t.nulM[i],D,t.a[i]),t.help[i]?550:0)});
    pop('#bfme',me.hp-pv[0].hp,mvName(BG.my,fullMv(t,0)));pop('#bfop',op.hp-pv[1].hp,mvName(BG.op,fullMv(t,1)));
    $('#breveal').innerHTML=`<div class="bvh">ターン${n}の結果</div><ul class="blog">${t.log.map(l=>`<li>${esc(l)}</li>`).join('')||'<li>お互いに様子見</li>'}</ul>`;
    if(me.hp<pv[0].hp)tone(180,0,.25,.12,'square');else tone(660,0,.2,.08)}
  else if(!n)$('#breveal').innerHTML='<div class="bvh">行動を1つ選んでください</div><ul class="blog"><li>相手の行動は、両方そろってから同時に公開されます</li></ul>';
  const P=me;if(BG.selHelp&&!bcan(P,BG.selHelp))BG.selHelp='';const sel=BG.selHelp||'';
  $('#bacts').innerHTML=R.over?'':AVIEW.map(a=>{const isH=a=='h0'||a=='h1',c=bcost(P,a),ok=(isH?bcan(P,a):bcanMv(P,a,sel))&&!BG.waiting;const nmx=actName(BG.my,a),cat=ACAT[a];
    const desc=P.ban==a?'出禁で封印中':a=='vip'?`被ダメ${Math.round((1-VIPR[Math.min(P.vs||0,2)])*100)}%カット${P.vs?'(連続)':''}`:a=='sp'?BTSHORT[btype(BG.my[0])]:a=='h0'?BHSHORT[bhelp(BG.my[1])]:a=='h1'?BHSHORT[bhelp(BG.my[2])]:BASHORT[a];
    const usedL=(a=='sp'&&P.sp)||(a=='h0'&&P.hu[0])||(a=='h1'&&P.hu[1]);
    if(isH)return `<button type="button" data-h="${a}" class="bact bhelp c-help ${sel==a?'on':''}" ${ok||sel==a?'':'disabled'} aria-pressed="${sel==a}"><span class="bic">${sel==a?'✓':'＋'}</span><span class="bcost">${usedL?'済':c}</span><b>${esc(nmx)}</b><small>${sel==a?'＋メイン行動を選ぶ':esc(desc)}</small></button>`;
    return `<button type="button" data-a="${a}" class="bact c-${cat[1]}" ${ok?'':'disabled'}><span class="bic">${cat[0]}</span><span class="bcost">${c+(sel?bcost(P,sel):0)}</span><b>${esc(nmx)}</b><small>${esc(desc)}</small></button>`}).join('');
  $('#bnote').textContent=R.over?'':(!BG.waiting&&sel)?`「${actName(BG.my,sel)}」を添えて、メイン行動を選んでください`:BG.waiting?(BG.oppReady?'公開中…':'相手が選んでいます…'):(BG.mode=='online'&&BG.oppReady?'相手は選び終わりました。あなたの番です':'');
  const e=$('#bend');e.hidden=!R.over;$('#bff').hidden=R.over;$('#bclock').classList.toggle('done',R.over);
  if(R.over&&!BG.ended){BG.ended=true;clearInterval(btimer);const w=R.res;$('#bsec').textContent=w=='win'?'WIN':w=='lose'?'LOSE':'DRAW';e.innerHTML=`<div class="bfin ${w}">${w=='win'?'あなたの勝ち!':w=='lose'?'あなたの負け…':'引き分け'}</div><p class="note">${R.ff=='me'?'あなたが降参しました':R.ff=='op'?'相手が降参しました':`残りHP ${me.hp} 対 ${op.hp}(${n}ターン)${Math.max(0,me.hp)==Math.max(0,op.hp)&&w!='draw'?` ・ 同点のため与えたダメージで判定(${me.dealt} 対 ${op.dealt})`:''}`}</p><button type="button" class="bbig on" id="bagain">デッキに戻る</button>`;
    if(w=='win'){fanfare(6);burst(120,['#ffe9a8','#ff7ab6','#fff'])}$('#bagain').onclick=()=>{leaveRoom();BG=null;bview('lobby')}}}
/* ===================== 総合サイト: タイプ・ホーム・キャスト検索・相性診断 ===================== */
/* 申請・編集で使うプロフィール入力(系統・お酒・性格・会話を1つずつ) */
function profileFields(c,full){const opt=(arr,v,ph)=>`<option value="">${ph}</option>`+arr.map(x=>`<option ${x==v?'selected':''}>${x}</option>`).join('');const tg=c.tags||[];const one=a=>tg.find(t=>a.includes(t))||'';
  return `<div class="pfx"><div class="ptl">プロフィール <span class="note">4つとも1つ選ぶだけ。性格・会話・お酒は推し診断に使われます</span></div><div class="two"><label>系統<select name="style">${opt(STYLES,c.style,'選ぶ')}</select></label><label>お酒<select name="drink">${opt(DRINKS,c.drink,'選ぶ')}</select></label></div>
  <div class="two"><label>性格<select name="tags">${opt(TAG_GROUPS[0][1],one(TAG_GROUPS[0][1]),'選ぶ')}</select></label><label>会話<select name="tags">${opt(TAG_GROUPS[1][1],one(TAG_GROUPS[1][1]),'選ぶ')}</select></label></div></div>`}
function castTile(c,extra=''){const ph=tierPhoto(c,'N');return `<button type="button" class="ctl" data-cast="${esc(c.id)}"><div class="ctl-ph">${okPhoto(ph)?`<img alt="" loading="lazy" src="${esc(ph)}">`:portrait(c)}${extra}</div><div class="ctl-b"><b>${esc(c.name)}</b><small>${esc(c.store)}・${esc(c.area)}</small>${(c.tags||[]).length?`<div class="ctl-t">${c.tags.slice(0,3).map(t=>`<i>${esc(t)}</i>`).join('')}</div>`:''}</div></button>`}
function openProfile(id){const c=CASTS.find(x=>x.id==id);if(!c)return;const ph=tierPhoto(c,'N');
  $('#mbox').innerHTML=`<div class="prof"><div class="prof-ph">${okPhoto(ph)?`<img alt="" src="${esc(ph)}">`:portrait(c)}</div><div>
  <div class="mh"><h3>${esc(c.name)}</h3>${snsIcons(c).replace('class="dsns"','class="msns"')}</div>
  <div class="cp">「${esc(c.msg||'よろしくお願いします')}」</div>
  <dl><dt>お店</dt><dd>${esc(c.store)}</dd><dt>エリア</dt><dd>${esc(c.pref)}・${esc(c.area)}</dd>${c.style?`<dt>系統</dt><dd>${esc(c.style)}</dd>`:''}${c.drink?`<dt>お酒</dt><dd>${esc(c.drink)}</dd>`:''}${c.fav?`<dt>好きなドリンク</dt><dd>${esc(c.fav)}</dd>`:''}</dl>
  ${(c.tags||[]).length?`<div class="ptags">${c.tags.map(t=>`<span class="ptag">${esc(t)}</span>`).join('')}</div>`:''}
  <div class="btns"><button class="main" type="button" id="pgacha">このエリアのガチャを引く</button><button type="button" id="mx">閉じる</button></div>
  ${REAL.length?'':'<p class="note">架空のサンプルキャストです。</p>'}</div></div>`;
  $('#modal').hidden=false;$('#mx').onclick=()=>{$('#modal').hidden=true};
  $('#pgacha').onclick=()=>{$('#modal').hidden=true;region=c.r;drawChips();show('gacha');scrollTo(0,0)};
  $('#mbox').querySelectorAll('[data-tagq]').forEach(b=>b.onclick=()=>{$('#modal').hidden=true;goDex({tag:b.dataset.tagq})})}
document.addEventListener('click',e=>{const t=e.target.closest('[data-cast]');if(t&&!t.closest('#mbox')){e.preventDefault();openProfile(t.dataset.cast)}
  const g=e.target.closest('[data-go]');if(g){show(g.dataset.go);scrollTo(0,0)}});

/* ホーム */
function fmtLeft(ms){const d=Math.floor(ms/DAY),h=Math.floor(ms%DAY/36e5),m=Math.floor(ms%36e5/6e4);return d?`${d}日${h}時間`:h?`${h}時間${m}分`:`${m}分`}
function nextReset(){const j=new Date(Date.now()+JST);return Date.UTC(j.getUTCFullYear(),j.getUTCMonth(),j.getUTCDate()+1)-JST}
function drawDrop(){const e=$('#hdrop');if(!e)return;const ms=nextDrop()-Date.now(),d=Math.floor(ms/DAY),h=Math.floor(ms%DAY/36e5),m=Math.floor(ms%36e5/6e4);const nw=CASTS.filter(c=>REAL.length&&isNew(c)),bd=CASTS.filter(c=>REAL.length&&isBday(c));
  e.innerHTML=`<div class="dropbar"><b>毎週金曜20時 新キャスト追加</b><span>次の追加まで あと${d?d+'日':''}${h}時間${d?'':m+'分'}</span></div>${bd.length?`<h3 class="hh">誕生日週のキャスト <small class="note">今週だけ出やすくなっています</small></h3><div class="hgrid">${bd.map(c=>castTile(c)).join('')}</div>`:''}${nw.length?`<h3 class="hh">今週の新キャスト</h3><div class="hgrid">${nw.slice(0,12).map(c=>castTile(c)).join('')}</div>`:''}`}
setInterval(()=>{try{drawDrop()}catch(e){}},60000);
function renderHome(){if(!$('#ghome'))return;try{drawDrop()}catch(e){}
  const list=CASTS.slice().sort((a,b)=>(b.at||0)-(a.at||0)||b.i-a.i).slice(0,10);
  $('#hnew').innerHTML=list.map(c=>castTile(c)).join('')||'<p class="note">まだ掲載キャストがいません</p>';
  const rc={};CASTS.forEach(c=>rc[c.r]=(rc[c.r]||0)+1);
  $('#hareas').innerHTML=REGIONS.filter(r=>rc[r.id]).map(r=>`<button type="button" data-hr="${r.id}">${r.n}<i>${rc[r.id]}</i></button>`).join('');
  const sc={};CASTS.forEach(c=>{const k=c.store+'\t'+c.pref+'・'+c.area;sc[k]=(sc[k]||0)+1});
  $('#hstores').innerHTML=Object.entries(sc).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([k,n])=>{const [st,ar]=k.split('\t');return `<button type="button" class="hst" data-hs="${esc(st)}"><b>${esc(st)}</b><small>${esc(ar)} ・ ${n}人</small></button>`}).join('');
  const tc={};CASTS.forEach(c=>(c.tags||[]).forEach(t=>tc[t]=(tc[t]||0)+1));
  $('#htags').innerHTML=TAGS.filter(t=>tc[t]).map(t=>`<button type="button" data-ht="${esc(t)}">${esc(t)}<i>${tc[t]}</i></button>`).join('')||'<p class="note">タイプが登録されると表示されます</p>'}
if($('#ghome')){
  $('#hareas').onclick=e=>{const b=e.target.closest('[data-hr]');if(b)goDex({reg:b.dataset.hr})};
  $('#hstores').onclick=e=>{const b=e.target.closest('[data-hs]');if(b)goDex({q:b.dataset.hs})};
  $('#htags').onclick=e=>{const b=e.target.closest('[data-ht]');if(b)goDex({tag:b.dataset.ht})};
}

/* キャストを探す */
let CF={q:'',reg:'all',tag:''};
function renderCast(){if(!$('#v-cast'))return;$('#cq').value=CF.q;
  const rc={};CASTS.forEach(c=>rc[c.r]=(rc[c.r]||0)+1);
  $('#cregions').innerHTML=[['all','すべて'],...REGIONS.filter(r=>rc[r.id]).map(r=>[r.id,r.n])].map(([id,n])=>`<button type="button" data-cr="${id}" aria-pressed="${CF.reg==id}">${n}</button>`).join('');
  $('#cstyles').innerHTML=[['','すべて'],...STYLES.map(t=>[t,t])].map(([k,n])=>`<button type="button" data-cs="${esc(k)}" aria-pressed="${(CF.style||'')==k}">${esc(n)}</button>`).join('');
  const chipRow=(id,key,arr)=>{const e=$(id);if(e)e.innerHTML=[['','すべて'],...arr.map(t=>[t,t])].map(([k,n])=>`<button type="button" data-fk="${key}" data-fv="${esc(k)}" aria-pressed="${(CF[key]||'')==k}">${esc(n)}</button>`).join('')};
  
  $('#ctags').innerHTML=[['','すべて'],...TAGS.map(t=>[t,t])].map(([k,n])=>`<button type="button" data-ct="${esc(k)}" aria-pressed="${CF.tag==k}">${esc(n)}</button>`).join('');
  const q=CF.q.trim().toLowerCase(),srt=$('#csort').value;
  const list=CASTS.filter(c=>(CF.reg=='all'||c.r==CF.reg)&&(!CF.tag||(c.tags||[]).includes(CF.tag))&&(!CF.style||c.style==CF.style)&&(!CF.hairc||c.hairc==CF.hairc)&&(!CF.hairl||c.hairl==CF.hairl)&&(!CF.height||c.height==CF.height)&&(!q||(c.name+c.store+c.pref+c.area+(c.style||'')+(c.tags||[]).join('')).toLowerCase().includes(q)))
    .sort(srt=='name'?(a,b)=>a.name.localeCompare(b.name,'ja'):(a,b)=>(b.at||0)-(a.at||0)||b.i-a.i);
  const sum=[CF.reg!='all'&&(REGIONS.find(r=>r.id==CF.reg)||{}).n,CF.style,CF.hairc,CF.hairl,CF.height&&CF.height.replace(/\(.*\)/,''),CF.tag].filter(Boolean);$('#cfsum').textContent=sum.join('・')||'すべて表示';if(sum.length)$('#cfilt').open=true;
  $('#ccount').textContent=`${list.length}人`+(REAL.length?'':'(架空のサンプル)');
  if(!list.length){$('#clist').innerHTML='<div class="empty" style="grid-column:1/-1">条件に合うキャストがいません</div>';return}
  chunked($('#clist'),list,c=>castTile(c),24)}
if($('#v-cast')){
  $('#cq').oninput=debounce(()=>{CF.q=$('#cq').value;renderCast()});$('#csort').onchange=renderCast;
  $('#cregions').onclick=e=>{const b=e.target.closest('[data-cr]');if(b){CF.reg=b.dataset.cr;renderCast()}};
  $('#cstyles').onclick=e=>{const b=e.target.closest('[data-cs]');if(b){CF.style=b.dataset.cs;renderCast()}};
  $('#ctags').onclick=e=>{const b=e.target.closest('[data-ct]');if(b){CF.tag=b.dataset.ct;renderCast()}};
  ['#chairc','#chairl','#cheight'].forEach(id=>{const e=$(id);if(e)e.onclick=ev=>{const b=ev.target.closest('[data-fk]');if(b){CF[b.dataset.fk]=b.dataset.fv;renderCast()}}});
  $('#creset').onclick=()=>{CF={q:'',reg:'all',tag:'',style:'',hairc:'',hairl:'',height:''};renderCast()};
}

/* ===== 中身で選ぶ推し診断 =====
   ・外見はガチャと図鑑で見てもらい、診断は内面だけで相性を出す
   ・内面5問(会話・性格・甘え方・理想の夜・お酒)。キャスト側は性格1つ・会話1つ・お酒だけ
   ・キャスト側は本人とお店が登録したタイプ・お酒とだけ突き合わせる。どの質問も「こだわらない」を選べる
   ・キャスト側の項目が空なら、その分は「わからない」として控えめに数える */
const HAIRC=[],HAIRL=[],HEIGHTS=[];
const P_PERS=TAG_GROUPS[0][1],P_TALK=TAG_GROUPS[1][1];
const NQ=[
  {k:'talk',q:'となりの子に一番求めるのは?',opts:[['聞き上手','話をよく聞いてくれる'],['話し上手','話題をどんどんくれる'],['盛り上げ上手','場を盛り上げてくれる'],['ゆっくり話す','落ち着いて話せる']]},
  {k:'pers',q:'いちばんひかれる性格は?',opts:[['癒し系','ふんわり癒し系'],['元気系','明るく元気'],['大人っぽい','落ち着いた大人'],['天然','ちょっと天然'],['しっかり者','頼れるしっかり者'],['甘えん坊','甘えん坊']]},
  {k:'amae',q:'甘えたい? 甘えられたい?',opts:[['しっかり者','甘えたい・頼りたい'],['甘えん坊','甘えられたい・頼られたい']]},
  {k:'night',q:'理想の夜は?',opts:[['wai','みんなでワイワイ'],['shi','2人でしっとり']]},
  {k:'drink',q:'お酒のペースは?',opts:[['お酒は強め','一緒にしっかり飲みたい'],['ほどほど','ほどほどに楽しみたい'],['お酒は控えめ','お酒は少しでいい']]}];
const NW={talk:2,pers:2,amae:1,night:1,drink:1};
const NKEY='nm-oshi4',DKEY='nm-destiny2';
let NS={step:-1,ans:{}};
try{const v=JSON.parse(localStorage.getItem(NKEY));if(v&&v.ans&&typeof v.ans=='object')NS={step:NQ.length,ans:v.ans}}catch(e){}
const today=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const ladder=(arr,a,b)=>{const i=arr.indexOf(a),j=arr.indexOf(b);return i<0||j<0?0:i==j?1:Math.abs(i-j)==1?.5:0};
/* 1人ぶんの相性: {pct, cover, hit:[合った項目]} */
function oshiScore(c,A){let sum=0,tot=0,known=0;const hit=[];const tags=c.tags||[];
  const g=(k,m,label)=>{const w=NW[k];tot+=w;if(m==null){sum+=w*.4;return}known+=w;sum+=w*m;if(m>=.99&&label)hit.push(label)};
  const pick=k=>A[k]&&A[k].length?A[k]:null;
  let u;
  const hasT=a=>tags.some(t=>a.includes(t));
  const pers=tags.find(t=>P_PERS.includes(t)),talk=tags.find(t=>P_TALK.includes(t));
  if(u=pick('talk'))g('talk',talk?(talk==u[0]?1:({'聞き上手':'ゆっくり話す','ゆっくり話す':'聞き上手','話し上手':'盛り上げ上手','盛り上げ上手':'話し上手'}[u[0]]==talk?.5:0)):null,u[0]);
  if(u=pick('pers'))g('pers',pers?(u.includes(pers)?1:0):null,pers&&u.includes(pers)?pers:'');
  if(u=pick('amae')){const want=u[0],opp=want=='しっかり者'?'甘えん坊':'しっかり者';g('amae',pers?(pers==want?1:pers==opp?0:.5):null,pers==want?(want=='しっかり者'?'頼れる':'甘え上手'):'')}
  if(u=pick('night')){const wai=['元気系','盛り上げ上手','話し上手'],shi=['大人っぽい','ゆっくり話す','聞き上手','癒し系'],me=u[0]=='wai'?wai:shi,ot=u[0]=='wai'?shi:wai;g('night',pers||talk?Math.min(1,[pers,talk].filter(t=>me.includes(t)).length*.5+([pers,talk].some(t=>ot.includes(t))?0:.25)):null,'')}
  if(u=pick('drink'))g('drink',c.drink?ladder(DRINKS,u[0],c.drink):null,c.drink==u[0]?(c.drink=='お酒は強め'?'お酒好き':c.drink=='お酒は控えめ'?'お酒は控えめ':'お酒はほどほど'):'');
  if(!tot)return{pct:0,cover:0,hit};return{pct:Math.round(sum/tot*100),cover:known/tot,hit:hit.filter(Boolean)}}
const dayHash=id=>{let h=0;const k=id+today();for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))|0;return h};
function oshiRank(){return CASTS.map(c=>({c,...oshiScore(c,NS.ans)})).sort((a,b)=>b.pct-a.pct||b.cover-a.cover||dayHash(a.c.id)-dayHash(b.c.id))}
function destiny(){try{const v=JSON.parse(localStorage.getItem(DKEY));if(v&&v.day==today()&&byId[v.id])return v}catch(e){}return null}
async function drawDestiny(){if(destiny())return;const r=oshiRank();if(!r.length)return;const pick=r[0].c;
  const ts=tiersOf(pick),hi=ts.filter(t=>t!='N');const f=hi.length&&Math.random()<.35?hi[0]:'N';const cd=byId[pick.id+':'+f]||byId[pick.id+':N'];if(!cd)return;
  const o=S.own[cd.id],isNew=!o;if(!o)S.own[cd.id]={n:1,t:Date.now(),seen:false};else o.n++;S.pulls++;save();total();
  try{localStorage.setItem(DKEY,JSON.stringify({day:today(),id:cd.id,f:cd.rar}))}catch(e){}
  if(!RM.matches)await reveal([{c:cd,f:cd.rar,isNew}],'中身で選ぶ推し診断・今日の運命の1枚');prepShare(cd,cd.rar,{title:'推し診断'});renderShindan()}
function ntRestart(){NS={step:0,ans:{}};renderShindan();$('#sd').scrollIntoView({block:'start'})}
function renderShindan(){const el=$('#sd');if(!el)return;
  if(NS.step<0){el.innerHTML=`<div class="sd-intro"><div class="sd-badge">✦</div><h2>中身で選ぶ推し診断</h2><p>見た目は、ガチャと図鑑でじっくり。<br>ここでは<b>性格や話し方の相性</b>だけで、合う子を順に出します。</p><button type="button" class="main sd-go" id="sdstart">診断スタート</button><p class="note">全${NQ.length}問・約30秒・無料。どの質問も「こだわらない」を選べます</p></div>`;$('#sdstart').onclick=ntRestart;return}
  if(NS.step<NQ.length){const Q=NQ[NS.step],cur=NS.ans[Q.k]||[];
    el.innerHTML=`<div class="nt-q oq"><div class="nt-dots">${NQ.map((_,i)=>`<i class="${i<NS.step?'d':i==NS.step?'c':''}"></i>`).join('')}</div><p class="sd-n">Q${NS.step+1} / ${NQ.length}</p><h2>${esc(Q.q)}</h2>
      <div class="oq-opts ${Q.opts.length>4?'many':''}">${Q.opts.map(([v,l,d])=>`<button type="button" class="oq-o ${cur.includes(v)?'on':''}" data-v="${esc(v)}"><b>${esc(l)}</b>${d?`<small>${esc(d)}</small>`:''}</button>`).join('')}</div>
      <div class="oq-act">${Q.multi?`<button type="button" class="main" id="oqnext" ${cur.length?'':'disabled'}>次へ</button>`:''}<button type="button" class="oq-skip" id="oqany">こだわらない</button></div>
      <div class="sd-nav">${NS.step?'<button type="button" class="sd-back" id="sdback">← ひとつ戻る</button>':'<span></span>'}<button type="button" class="sd-back" id="sdreset">最初からやり直す</button></div></div>`;
    const go=()=>{NS.step++;if(NS.step>=NQ.length){try{localStorage.setItem(NKEY,JSON.stringify({ans:NS.ans,at:Date.now()}))}catch(e){}}renderShindan();$('#sd').scrollIntoView({block:'start'})};
    el.querySelectorAll('.oq-o').forEach(b=>b.onclick=()=>{const v=b.dataset.v;let a=(NS.ans[Q.k]||[]).slice();
      if(Q.multi){if(a.includes(v))a=a.filter(x=>x!=v);else{if(a.length>=Q.multi)a.shift();a.push(v)}NS.ans[Q.k]=a;el.querySelectorAll('.oq-o').forEach(x=>x.classList.toggle('on',a.includes(x.dataset.v)));$('#oqnext').disabled=!a.length}
      else{NS.ans[Q.k]=[v];b.classList.add('on');setTimeout(go,RM.matches?0:180)}});
    if(Q.multi)$('#oqnext').onclick=go;
    $('#oqany').onclick=()=>{NS.ans[Q.k]=[];go()};
    const bk=$('#sdback');if(bk)bk.onclick=()=>{NS.step--;renderShindan()};$('#sdreset').onclick=ntRestart;return}
  const A=NS.ans,rank=oshiRank(),top=rank.slice(0,5),dv=destiny(),dc=dv&&byId[dv.id];
  const prefs=NQ.flatMap(q=>(A[q.k]||[]).map(v=>{const o=q.opts.find(x=>x[0]==v);return o?o[1]:''})).filter(Boolean);
  const lowData=!rank.length||rank.slice(0,5).every(r=>r.cover<.3);
  el.innerHTML=`<div class="nt-res oshi-res"><div class="nt-card"><p class="nt-lb">あなたが求める中身</p><div class="nt-like">${prefs.length?prefs.map(k=>`<i>${esc(k)}</i>`).join(''):'<i>こだわりなし</i>'}</div></div>
  ${lowData?'<p class="note oshi-warn">まだキャストのプロフィール(性格・会話・お酒)が少ないため、今の相性は目安です。登録が増えるほど正確になります。</p>':''}
  <h3 class="oshi-h">中身の相性がいいキャスト</h3>
  <div class="oshi-list">${top.map((r,i)=>{const ph=tierPhoto(r.c,'N');return `<button type="button" class="oshi-row" data-cast="${esc(r.c.id)}"><span class="oshi-no">${i+1}</span><span class="oshi-ph">${okPhoto(ph)?`<img alt="" loading="lazy" src="${esc(ph)}">`:''}</span><span class="oshi-b"><b>${esc(r.c.name)}</b><small>${esc(r.c.store)}・${esc(r.c.area)}</small><em>${r.hit.length?esc(r.hit.slice(0,3).join('・'))+'が合う':r.cover<.3?'プロフィール準備中':'好みに近い'}</em></span><span class="oshi-pct">${r.cover<.3?'<small>準備中</small>':`<b>${r.pct}</b>%`}</span></button>`}).join('')}</div>
  <div class="nt-dest">${dc?`<p class="nt-dl">今日の運命の1枚</p><button type="button" class="nt-dcard" data-open="${esc(dc.id)}">${card(dc,dc.rar)}</button><div class="btns sd-btns"><button type="button" class="main" data-share>「${esc(dc.name)}を引いた」をシェア</button></div><p class="note">運命の1枚は1日1回。また明日引けます</p>`:`<p class="nt-dl">相性1位のキャストから</p><button type="button" class="main nt-draw" id="ntdraw">今日の運命の1枚を引く</button><p class="note">1日1回・引いたカードは図鑑に入ります</p>`}</div>
  <div class="btns sd-btns"><button type="button" id="sdagain">やり直す</button></div></div>`;
  el.querySelectorAll('.oshi-row').forEach(b=>b.onclick=()=>{const c=CASTS.find(x=>x.id==b.dataset.cast);if(c){const k=byId[c.id+':N']?c.id+':N':CAST.find(x=>x.castId==c.id)?.id;if(k)openCard(k)}});
  const db=$('#ntdraw');if(db)db.onclick=async()=>{db.disabled=true;await drawDestiny()};
  const dcb=el.querySelector('.nt-dcard');if(dcb){dcb.onclick=()=>openCard(dcb.dataset.open);if(!SHARE||SHARE.c!==dc)prepShare(dc,dc.rar,{title:'推し診断'})}
  $('#sdagain').onclick=ntRestart}
function renderSite(){try{renderHome()}catch(e){console.error(e)}const v=document.querySelector('nav button[aria-selected=true]');const cur=v&&v.dataset.v;if(cur=='cast')renderCast();if(cur=='shindan'&&NS.step>=NQ.length)renderShindan()}
/* 申請フォーム: タイプ選択 */
if($('#atags')){$('#atags').outerHTML=profileFields({});document.addEventListener('change',e=>{const box=e.target.closest('.pfx');if(!box||e.target.name!='tags')return;if(box.querySelectorAll('input[name=tags]:checked').length>TAGMAX){e.target.checked=false;const m=$('#amsg')||$('#edmsg');if(m)m.textContent=`タイプは${TAGMAX}つまで選べます`}})}
{const v=new URLSearchParams(location.search).get('v');if(v&&['shindan','dex','battle'].includes(v)&&$('#v-'+v))setTimeout(()=>show(v),0)}

}

/* ホーム画面に追加: 2回目以降の訪問か、10回以上引いたら一度だけ案内する */
(()=>{const bar=document.getElementById('a2hs');if(!bar||document.body.dataset.page!=='public')return;
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(standalone)return;
  let K='yorucolle-a2hs',st={};try{st=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
  st.visits=(st.visits||0)+1;const sv=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};sv();
  let ev=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;maybe()});
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  function maybe(){if(st.closed)return;let pulls=0;try{pulls=(JSON.parse(localStorage.getItem('cast-gacha-web-v1'))||{}).pulls||0}catch(e){}
    if(st.visits<2&&pulls<10)return;if(!ev&&!ios)return;
    if(ios){document.getElementById('a2hsT').textContent='Safariの共有ボタン→「ホーム画面に追加」で、アプリのように開けます';document.getElementById('a2hsGo').hidden=true}
    bar.hidden=false}
  document.getElementById('a2hsGo').onclick=async()=>{if(!ev)return;ev.prompt();try{await ev.userChoice}catch(e){}ev=null;bar.hidden=true;st.closed=1;sv()};
  document.getElementById('a2hsX').onclick=()=>{bar.hidden=true;st.closed=1;sv()};
  setTimeout(maybe,4000);setInterval(maybe,30000)})();
