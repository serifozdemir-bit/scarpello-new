// Ders videosu çekme ortak parçası. Uygulamanın web derlemesini (stl-atolyesi/app/src/main/assets/www) Playwright ile açar,
// dokunuşları gerçek dokunma olayı olarak gönderir, dokunulan yere halka çizer ve ekranı kaydeder.
// Kullanım: node araclar/video/cek.js <stl-atolyesi uygulama klasörü> [ders-adı …]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');

const EN = 400, BOY = 820; // CSS pikseli; site oynatıcısının oranı 440/902 ile aynı

async function ac(uygulamaKok, gecici) {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({
    viewport: { width: EN * 2, height: BOY * 2 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, locale: 'tr-TR',
    recordVideo: { dir: gecici, size: { width: EN * 2, height: BOY * 2 } },
  });
  // Ekran kaydı CSS pikseliyle alınır; net görüntü için sayfa 2 kat büyütülür (aşağıdaki viewport satırı) ve
  // uygulamaya ekran yoğunluğu 2 bildirilir. Dokunuş koordinatları yine 400 × 820'lik düzendedir.
  const www = path.join(gecici, 'www');
  fs.cpSync(path.join(uygulamaKok, 'app', 'src', 'main', 'assets', 'www'), www, { recursive: true });
  const sayfa = path.join(www, 'index.html');
  const html = fs.readFileSync(sayfa, 'utf8');
  const yeni = html.replace(/<meta name="viewport"[^>]*>/, `<meta name="viewport" content="width=${EN}, initial-scale=2, minimum-scale=2, maximum-scale=2, user-scalable=no">`);
  if (yeni === html) throw new Error('viewport satırı bulunamadı');
  fs.writeFileSync(sayfa, yeni);
  await ctx.addInitScript(() => {
    Object.defineProperty(window, 'devicePixelRatio', { get: () => 2 });
    // İkili STL yazıcı ve örnek parçalar.
    const stl = (u) => {
      const t = new ArrayBuffer(84 + u.length * 50), v = new DataView(t);
      v.setUint32(80, u.length, true);
      u.forEach((k, i) => k.forEach((q, j) => q.forEach((x, e) => v.setFloat32(84 + i * 50 + 12 + j * 12 + e * 4, x, true))));
      return t;
    };
    const prizma = (n, z0, z1) => {
      const u = [];
      for (let i = 1; i + 1 < n.length; i++) {
        u.push([[n[0][0], n[0][1], z0], [n[i + 1][0], n[i + 1][1], z0], [n[i][0], n[i][1], z0]]);
        u.push([[n[0][0], n[0][1], z1], [n[i][0], n[i][1], z1], [n[i + 1][0], n[i + 1][1], z1]]);
      }
      for (let i = 0; i < n.length; i++) {
        const a = n[i], c = n[(i + 1) % n.length];
        u.push([[a[0], a[1], z0], [c[0], c[1], z0], [c[0], c[1], z1]], [[a[0], a[1], z0], [c[0], c[1], z1], [a[0], a[1], z1]]);
      }
      return u;
    };
    const cember = (cx, cy, r, n) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * i) / n), cy + r * Math.sin((2 * Math.PI * i) / n)]);
    // Boru: dış ve iç yarıçap, z0 … z1.
    const boru = (cx, cy, rd, ri, z0, z1, n) => {
      const d = cember(cx, cy, rd, n), ic = cember(cx, cy, ri, n), u = [];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, a = d[i], c = d[j], e = ic[i], f = ic[j];
        u.push([[a[0], a[1], z0], [c[0], c[1], z0], [c[0], c[1], z1]], [[a[0], a[1], z0], [c[0], c[1], z1], [a[0], a[1], z1]]); // dış duvar
        u.push([[e[0], e[1], z0], [f[0], f[1], z1], [f[0], f[1], z0]], [[e[0], e[1], z0], [e[0], e[1], z1], [f[0], f[1], z1]]); // iç duvar
        u.push([[a[0], a[1], z1], [c[0], c[1], z1], [f[0], f[1], z1]], [[a[0], a[1], z1], [f[0], f[1], z1], [e[0], e[1], z1]]); // üst
        u.push([[a[0], a[1], z0], [f[0], f[1], z0], [c[0], c[1], z0]], [[a[0], a[1], z0], [e[0], e[1], z0], [f[0], f[1], z0]]); // alt
      }
      return u;
    };
    const yuvarlakDik = (x0, y0, en, boy, r, q) => {
      const n = [];
      for (const [mx, my, a0] of [[en - r, r, -90], [en - r, boy - r, 0], [r, boy - r, 90], [r, r, 180]]) {
        for (let i = 0; i <= q; i++) { const a = ((a0 + (90 * i) / q) * Math.PI) / 180; n.push([x0 + mx + r * Math.cos(a), y0 + my + r * Math.sin(a)]); }
      }
      return n;
    };
    window.__ornek = {
      // Flanş: 70 × 50 × 6 taban (köşe R 6), ortasında dış çap 30, iç çap 16, 24 mm yüksek göbek.
      flans: () => stl([...prizma(yuvarlakDik(-35, -25, 70, 50, 6, 8), 0, 6), ...boru(0, 0, 15, 8, 6, 24, 64)]),
      // Destek: eğik payandalı köşe parçası; profil XY düzleminde, kalınlık 30.
      destek: () => stl(prizma([[0, 0], [60, 0], [60, 10], [25, 10], [10, 40], [0, 40]], 0, 30)),
    };
    // Dokunuş halkası.
    addEventListener('DOMContentLoaded', () => {
      const s = document.createElement('style');
      s.textContent = '#__halka{position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid #fff;background:rgba(184,151,90,.55);box-shadow:0 0 0 1px rgba(0,0,0,.45);pointer-events:none;z-index:2147483647;opacity:0;transition:opacity .25s,scale .18s;scale:1.5}#__halka.var{opacity:1;scale:1}#__halka.bas{scale:.72}';
      document.head.appendChild(s);
      const h = document.createElement('div'); h.id = '__halka'; document.documentElement.appendChild(h);
      window.__halka = (x, y, durum) => { h.style.translate = `${x}px ${y}px`; h.className = durum || ''; };
    });
  });
  const p = await ctx.newPage();
  const hata = [];
  p.on('pageerror', (e) => hata.push('SAYFA: ' + e.message));
  const t0 = Date.now();
  await p.goto(`file://${www}/index.html?koru=1`);
  await p.evaluate(() => localStorage.clear());
  const cdp = await ctx.newCDPSession(p);
  const tp = (pts) => pts.map(([x, y], i) => ({ x, y, id: i }));
  const bekle = (ms) => p.waitForTimeout(ms);
  const halka = (x, y, d) => p.evaluate(([x, y, d]) => window.__halka(x, y, d), [x, y, d]);
  // Yazılımla çizim yavaş olduğu için sürükleme gerçek zamanda uzun sürer; o bölümler kayıtta istenen süreye sıkıştırılır.
  const simdi = () => (Date.now() - t0) / 1000;
  const bolumler = []; // { a, b, sure }: [a, b] aralığı "sure" saniyeye iner
  const hizli = (a, ms) => { const b = simdi(); if (b - a > ms / 1000 + 0.05) bolumler.push({ a, b, sure: ms / 1000 }); };
  const A = {
    p, hata, bekle, t0, baslangic: 0,
    D: (ad, ...a) => p.evaluate(([ad, a]) => window.__dene[ad](...a), [ad, a]),
    // Kaydın kullanılacak kısmı buradan başlar (yükleme ve hazırlık kesilir).
    async basla() { await bekle(500); A.baslangic = (Date.now() - t0) / 1000; await bekle(900); },
    async dokun(x, y) {
      await halka(x, y, 'var'); await bekle(420);
      await halka(x, y, 'var bas');
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp([[x, y]]) }); await bekle(70);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await bekle(160); await halka(x, y, 'var'); await bekle(220); await halka(x, y, ''); await bekle(650);
    },
    async dugme(secici) {
      await A.gorunsun(secici);
      const k = await p.locator(secici).first().boundingBox();
      if (!k) throw new Error('düğme görünmüyor: ' + secici);
      await A.dokun(k.x + k.width / 2, k.y + k.height / 2);
    },
    // Öğe ekranın dışındaysa sayfa yumuşakça kaydırılır.
    async gorunsun(secici) {
      const kaydi = await p.locator(secici).first().evaluate((el) => {
        const k = el.getBoundingClientRect();
        const alt = document.elementFromPoint(k.left + k.width / 2, Math.min(innerHeight - 1, k.top + k.height / 2));
        if (k.top >= 60 && k.bottom <= innerHeight - 20 && alt && (alt === el || el.contains(alt) || alt.contains(el))) return false;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' }); return true;
      });
      if (kaydi) await bekle(900);
    },
    // Kutuya dokunur ve değeri harf harf yazar.
    async yaz(secici, deger) {
      await A.dugme(secici);
      await p.locator(secici).first().fill('');
      await p.keyboard.type(String(deger), { delay: 140 });
      await p.locator(secici).first().dispatchEvent('change');
      await bekle(450);
    },
    async nokta(x, y, z) { const e = await A.D('ekran', x, y, z); await A.dokun(e.x, e.y); },
    async surukle(x0, y0, x1, y1, ms = 900) {
      const n = Math.max(8, Math.round(ms / 22));
      await halka(x0, y0, 'var'); await bekle(380); await halka(x0, y0, 'var bas');
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp([[x0, y0]]) });
      const b0 = simdi();
      for (let i = 1; i <= n; i++) {
        const k = (1 - Math.cos((Math.PI * i) / n)) / 2, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k;
        await halka(x, y, 'var bas');
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp([[x, y]]) }); await bekle(6);
      }
      hizli(b0, ms);
      await bekle(120);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await halka(x1, y1, 'var'); await bekle(220); await halka(x1, y1, ''); await bekle(500);
    },
    // İki parmak: (a0 → a1) ve (b0 → b1) birlikte hareket eder (yaklaştırma, uzaklaştırma, kaydırma).
    async ikiParmak(a0, a1, b0, b1, ms = 900) {
      const n = Math.max(8, Math.round(ms / 22));
      await p.evaluate(() => { if (!document.getElementById('__halka2')) { const h = document.getElementById('__halka').cloneNode(); h.id = '__halka2'; h.style.cssText = getComputedStyle(document.getElementById('__halka')).cssText; document.documentElement.appendChild(h); window.__halka2 = (x, y, g) => { h.style.translate = `${x}px ${y}px`; h.style.opacity = g ? 1 : 0; h.style.scale = g === 2 ? 0.72 : 1; h.style.transition = 'opacity .25s, scale .18s'; }; } });
      const h2 = (x, y, g) => p.evaluate(([x, y, g]) => window.__halka2(x, y, g), [x, y, g]);
      await halka(a0[0], a0[1], 'var'); await h2(b0[0], b0[1], 1); await bekle(420);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp([a0, b0]) });
      const bas = simdi();
      for (let i = 1; i <= n; i++) {
        const k = (1 - Math.cos((Math.PI * i) / n)) / 2;
        const a = [a0[0] + (a1[0] - a0[0]) * k, a0[1] + (a1[1] - a0[1]) * k], c = [b0[0] + (b1[0] - b0[0]) * k, b0[1] + (b1[1] - b0[1]) * k];
        await halka(a[0], a[1], 'var bas'); await h2(c[0], c[1], 2);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp([a, c]) }); await bekle(6);
      }
      hizli(bas, ms);
      await bekle(120);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await halka(a1[0], a1[1], ''); await h2(b1[0], b1[1], 0); await bekle(600);
    },
    // Dosya seçme penceresi Android'in kendi ekranıdır, kayda girmez: düğmeye dokunulur, dosya hazır verilir.
    async dosyaSec(secici, ornek, ad) {
      const veri = Buffer.from(await p.evaluate((o) => Array.from(new Uint8Array(window.__ornek[o]())), ornek));
      const bekleyen = p.waitForEvent('filechooser', { timeout: 8000 });
      await A.dugme(secici);
      await (await bekleyen).setFiles({ name: ad, mimeType: 'model/stl', buffer: veri });
      await p.waitForFunction(() => document.getElementById('bildirim').hidden, null, { timeout: 8000 });
      await bekle(600);
    },
    // Denetim: tamamlanmış ölçü sayısı beklenen değilse çekim durur (yanlış video çıkmasın).
    async say(n, ad) {
      const o = await A.D('olculer'), tam = o.filter((q) => q.deger !== null && q.deger !== undefined).length;
      if (tam !== n) throw new Error(`${ad}: ${n} ölçü bekleniyordu, ${tam} var`);
    },
    // Uygulama bir işi bitirene kadar bekler (bildirim kapanır).
    async hazir() { await bekle(300); await p.waitForFunction(() => document.getElementById('bildirim').hidden, null, { timeout: 20000 }).catch(() => {}); },
    // Fotoğraf seçme de Android'in kendi ekranıdır: düğmeye dokunulur, örnek fotoğraf hazır verilir.
    async fotoSec(secici, dosya) {
      const bekleyen = p.waitForEvent('filechooser', { timeout: 8000 });
      await A.dugme(secici);
      await (await bekleyen).setFiles(dosya);
      await bekle(1200);
    },
    async yukle(ornek, ad) {
      await p.evaluate(([o, ad]) => window.__atolye.tampondanYukle(window.__ornek[o](), ad), [ornek, ad]);
      await p.waitForFunction(() => document.getElementById('bildirim').hidden, null, { timeout: 8000 });
    },
    async bitir(hedef) {
      await bekle(1400);
      const son = simdi();
      const v = p.video();
      await ctx.close(); await b.close();
      const ham = await v.path();
      fs.mkdirSync(path.dirname(hedef), { recursive: true });
      // Parçalar: normal hızda aralıklar ve sıkıştırılan sürükleme aralıkları, sırayla birleştirilir.
      const parca = []; let t = A.baslangic;
      for (const q of bolumler.filter((q) => q.a >= A.baslangic)) { parca.push({ a: t, b: q.a, k: 1 }); parca.push({ a: q.a, b: q.b, k: (q.b - q.a) / q.sure }); t = q.b; }
      parca.push({ a: t, b: son, k: 1 });
      const sure = parca.reduce((s, q) => s + (q.b - q.a) / q.k, 0);
      const suz = parca.map((q, i) => `[0:v]trim=start=${q.a.toFixed(3)}:end=${q.b.toFixed(3)},setpts=(PTS-STARTPTS)/${q.k.toFixed(4)}[v${i}]`).join(';')
        + `;${parca.map((_, i) => `[v${i}]`).join('')}concat=n=${parca.length}:v=1:a=0,scale=720:-2:flags=lanczos,fps=30[c]`;
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', ham, '-an', '-filter_complex', suz, '-map', '[c]', '-c:v', 'libx264', '-profile:v', 'main', '-pix_fmt', 'yuv420p', '-crf', '27', '-preset', 'slow',
        '-movflags', '+faststart', hedef]);
      fs.rmSync(ham);
      return { sure, kb: Math.round(fs.statSync(hedef).size / 1024), hata };
    },
  };
  return A;
}
module.exports = { ac };
