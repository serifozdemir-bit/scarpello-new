// Scarpello STL Atelier sitesini üretir. Bağımlılık yok; yalnız Node gerekir.
// Çalıştırma:  node build.mjs
// Okur:  kaynak/diller/*.json (yazılar), kaynak/stil.css, kaynak/site.js, kaynak/gorsel, kaynak/yazi
// Yazar: docs/ (GitHub Pages bu klasörü yayınlar). docs/ elle düzenlenmez; her üretimde silinip yeniden yazılır.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = dirname(fileURLToPath(import.meta.url));
const KAYNAK = join(KOK, 'kaynak');
const CIKTI = join(KOK, 'docs');
// Videolar depoda tek kopya durur: docs/video/ (yayınlanan klasör). Üretim bu klasörü silmez, yalnız okur.
const VIDEO = join(CIKTI, 'video');
const ALAN = 'https://scarpello.dev';
const POSTA = 'hello@scarpello.dev';

// Dil sırası: ilki sitenin kökünde durur (scarpello.dev/), öbürleri kendi klasöründe (scarpello.dev/tr/).
// Yeni dil eklemek için kaynak/diller/ içine dosyasını koyup kodunu buraya yazmak yeter.
const DIL_SIRASI = ['en', 'tr', 'hi', 'zh-hans'];
const HTML_DILI = { en: 'en', tr: 'tr', hi: 'hi', 'zh-hans': 'zh-Hans' };
const diller = DIL_SIRASI.filter((k) => existsSync(join(KAYNAK, 'diller', k + '.json')))
  .map((k) => JSON.parse(readFileSync(join(KAYNAK, 'diller', k + '.json'), 'utf8')));

// Dersler: sıra, plan (free / pro) ve grup dilden bağımsızdır; adlar ve adımlar dil dosyasındadır.
// Ders videoları dil başına: docs/video/ders/<dil>/<slug>.mp4 (dil kodu küçük harf: en, tr, hi, zh-hans). Sayfanın dilinde video
// varsa oynatıcıya konur, yoksa "video yakında" görünür. Süreler: docs/video/ders/<dil>/sureler.json.
// Afiş (kapak): kaynak/gorsel/ders/<dil>/<slug>.webp. Üçü de araclar/video/ betikleriyle üretilir.
const PLANLAR = [
  { plan: 'free', gruplar: [
    ['baslangic', ['open-stl', 'navigate', 'save', 'drafts']],
    ['olcme', ['measure-distance', 'measure-radius', 'measure-angle', 'measure-section']],
    ['yerlestirme', ['resize', 'move-rotate', 'align-mirror', 'layers', 'multi-select']],
    ['bakim', ['repair', 'inch-to-mm']],
  ] },
  { plan: 'pro', gruplar: [
    ['uretme', ['part-from-profile', 'template', 'edit-dimensions', 'photo-schematic', 'photo-family', 'technical-view']],
    ['duzenleme', ['hole', 'fillet', 'push-pull', 'plane-cut', 'boolean', 'face-to-sketch']],
    ['cizim', ['sketch-to-solid', 'sketch-tools', 'sketch-pattern', 'revolve', 'draw-on-face']],
    ['firca', ['brush-raise', 'brush-grab-inflate', 'brush-crease-pinch', 'brush-flatten-fill', 'brush-symmetry']],
  ] },
];
const DERSLER = PLANLAR.flatMap((q) => q.gruplar.flatMap(([grup, liste]) => liste.map((slug) => ({ slug, plan: q.plan, grup }))));
const OZELLIK_GORSEL = ['olc', 'parca', 'sema', 'teknik', null];
const ANA_DERSLER = ['measure-radius', 'part-from-profile', 'brush-raise'];
// Tanıtım videoları (ana sayfa): docs/video/tanitim/<ad>-<dil>.mp4, kapak kaynak/gorsel/tanitim/<ad>.webp.
// Bir dilin dosyası yoksa o video o dilin sayfasında hiç görünmez. araclar: videoda kullanılan araçların ders adları.
const TANITIM = [
  { ad: 'tutacak', araclar: ['sketch-tools', 'sketch-to-solid', 'boolean', 'move-rotate', 'fillet'] },
];
const tanitimVideo = (ad, dil) => `video/tanitim/${ad}-${dil.kod}.mp4`;

const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Uygulama ekranı görselleri dil başına: kaynak/gorsel/ekran/<dil>/<ad>.webp (her dilin sayfası kendi arayüzünü gösterir; 20 Aralık 2026).
const ekranYolu = (ad, dil) => `gorsel/ekran/${dil.kod}/${ad}.webp`;
const gorselVar = (ad, dil) => ad && existsSync(join(KAYNAK, ekranYolu(ad, dil)));
const dersVideo = (slug, dil) => `video/ders/${dil.kod}/${slug}.mp4`;
const videoVar = (slug, dil) => existsSync(join(CIKTI, dersVideo(slug, dil)));

// Bir sayfanın adresi: dil + yol parçaları. Örnek: ('tr', ['guide','measure-radius']) → tr/guide/measure-radius/
const klasor = (dil, yol) => [...(dil.kod === diller[0].kod ? [] : [dil.kod]), ...yol];
const derinlik = (dil, yol) => klasor(dil, yol).length;
const kokten = (dil, yol) => '../'.repeat(derinlik(dil, yol));
const adres = (dil, yol) => klasor(dil, yol).map((p) => p + '/').join('');

function telefon(ad, alt, dil, k) {
  // Ekran görseli yoksa derleme durur (ana sayfada yedek kutu yok; özelliklerde gorselVar ile "görüntü yakında" gösterilir).
  if (!gorselVar(ad, dil)) throw new Error(`ekran görseli yok: kaynak/${ekranYolu(ad, dil)}`);
  return `<div class="tel" role="img" aria-label="${e(alt)}" style="background-image:url('${k}${ekranYolu(ad, dil)}')"></div>`;
}
// Video süreleri (saniye): araclar/video/afis.js yazar.
const sureDosya = (dil) => join(VIDEO, 'ders', dil.kod, 'sureler.json');
const SURELER = Object.fromEntries(diller.map((d) => [d.kod, existsSync(sureDosya(d)) ? JSON.parse(readFileSync(sureDosya(d), 'utf8')) : {}]));
const sureYazi = (sn) => `${Math.floor(sn / 60)}:${String(Math.round(sn % 60)).padStart(2, '0')}`;
const afisYolu = (slug, dil) => `gorsel/ders/${dil.kod}/${slug}.webp`;
const afisVar = (slug, dil) => existsSync(join(KAYNAK, afisYolu(slug, dil)));
function afis(k, slug, dil) {
  return `<div class="afis"${afisVar(slug, dil) ? ` style="background-image:url(${k}${afisYolu(slug, dil)})"` : ''}></div>`;
}
function dersKarti(dil, yol, d, sureli = false) {
  const k = kokten(dil, yol);
  const t = dil.dersler[d.slug], g = dil.guide;
  const sn = SURELER[dil.kod][d.slug];
  const alt = !videoVar(d.slug, dil) ? dil.site.videoYakinda : sureli && sn ? sureYazi(sn) : g.gruplar[d.grup];
  return `<a class="ders" href="${k}${adres(dil, ['guide', d.slug])}">${afis(k, d.slug, dil)}<b>${e(t.ad)}</b><span>${d.plan === 'pro' ? `<i class="pro">${e(g.planlar.pro.ad)}</i>` : ''}${e(alt)}</span></a>`;
}

function iskelet(dil, yol, { baslik, tanim, govde, etkin }) {
  const k = kokten(dil, yol);
  const anaYol = k + adres(dil, []);
  const gz = ['features', 'guide', 'pricing', 'atelier'].map((s) =>
    `<a href="${k}${adres(dil, [s])}"${etkin === s ? ' aria-current="page"' : ''}>${e(dil.gezin[s])}</a>`).join('');
  const dilBag = (sinif) => diller.map((d) =>
    `<a href="${k}${adres(d, yol)}" lang="${HTML_DILI[d.kod]}" hreflang="${HTML_DILI[d.kod]}"${d.kod === dil.kod ? ' aria-current="true"' : ''}>${e(d.ad)}</a>`).join(sinif);
  const tamBaslik = yol.length ? `${baslik} · Scarpello STL Atelier` : baslik;
  return `<!doctype html>
<html lang="${HTML_DILI[dil.kod]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(tamBaslik)}</title>
<meta name="description" content="${e(tanim)}">
<meta name="theme-color" content="#0c1713">
<link rel="canonical" href="${ALAN}/${adres(dil, yol)}">
${diller.map((d) => `<link rel="alternate" hreflang="${HTML_DILI[d.kod]}" href="${ALAN}/${adres(d, yol)}">`).join('\n')}
<link rel="icon" href="${k}gorsel/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="${k}gorsel/amblem-zeminli.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${k}gorsel/apple-touch-icon-180.png">
<link rel="stylesheet" href="${k}stil.css">
</head>
<body>
<a class="atla" href="#icerik">${e(dil.site.atla)}</a>
<header class="ust">
  <div class="ic">
    <a class="marka" href="${anaYol || './'}" aria-label="Scarpello STL Atelier, ${e(dil.site.anaSayfa)}">
      <img src="${k}gorsel/amblem.svg" alt="" width="40" height="40">
      <span>SCARPELLO<small>STL ATELIER</small></span>
    </a>
    <div class="sag">
      <nav class="gezin" aria-label="${e(dil.site.gezinme)}">${gz}</nav>
      <nav class="diller" aria-label="${e(dil.site.dil)}">${dilBag('')}</nav>
    </div>
  </div>
  <div class="cetvel" aria-hidden="true"><div class="surgu">0 mm</div></div>
</header>
<main id="icerik">
${govde}
</main>
<footer class="alt"><div class="ic">
  <div><a class="marka" href="${anaYol || './'}"><span>SCARPELLO<small>STL ATELIER</small></span></a><p>${e(dil.site.altbaslik)}</p></div>
  <div><b>${e(dil.site.sayfalar)}</b><ul>${['features', 'guide', 'pricing', 'atelier'].map((s) => `<li><a href="${k}${adres(dil, [s])}">${e(dil.gezin[s])}</a></li>`).join('')}</ul></div>
  <div><b>${e(dil.site.dil)}</b><ul><li>${dilBag('</li><li>')}</li></ul></div>
  <div><b>${e(dil.site.belgeler)}</b><ul><li><a href="${k}${adres(dil, ['privacy'])}">${e(dil.gezin.privacy)}</a></li><li><a href="${k}${adres(dil, ['terms'])}">${e(dil.gezin.terms)}</a></li><li><a href="${k}${adres(dil, ['atelier'])}#iletisim">${e(dil.site.iletisim)}</a></li></ul></div>
</div></footer>
<script src="${k}site.js" defer></script>
</body>
</html>
`;
}

const sayfaBasi = (h1, giris, on = '') => `<section class="sayfa-bas"><div class="ic">${on}<h1>${e(h1)}</h1>${giris ? `<p>${e(giris)}</p>` : ''}</div></section>`;

function tanitimBolumu(dil, yol) {
  const k = kokten(dil, yol), t = dil.ana.tanitim, g = dil.guide;
  const filmler = TANITIM.filter((v) => existsSync(join(CIKTI, tanitimVideo(v.ad, dil))) && t.videolar[v.ad]);
  if (!filmler.length) return '';
  const film = (v) => {
    const y = t.videolar[v.ad];
    // Kapak: önce dile özel (<ad>-<dil>.webp, ör. sloganlı kapanış kartı), yoksa ortak (<ad>.webp).
    const kapakAdi = [`${v.ad}-${dil.kod}`, v.ad].find((a) => existsSync(join(KAYNAK, 'gorsel', 'tanitim', a + '.webp')));
    const kapak = kapakAdi ? ` poster="${k}gorsel/tanitim/${kapakAdi}.webp"` : '';
    const arac = (slug) => { const d = DERSLER.find((x) => x.slug === slug);
      return `<li><a href="${k}${adres(dil, ['guide', slug])}">${e(dil.dersler[slug].ad)}</a>${d.plan === 'pro' ? `<i class="pro">${e(g.planlar.pro.ad)}</i>` : ''}</li>`; };
    return `<article class="film">
  <div class="perde"><video controls playsinline preload="none"${kapak} aria-label="${e(y.ad)}"><source src="${k}${tanitimVideo(v.ad, dil)}" type="video/mp4"></video><button class="oynat" type="button" hidden aria-label="${e(t.oynat)}: ${e(y.ad)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="#efebdd"/></svg></button></div>
  <div class="filmAlt">
    <div class="metin filmMetin"><h3>${e(y.ad)}</h3><p>${e(y.metin)}</p>${y.not ? `<p class="not">${e(y.not)}</p>` : ''}</div>
    <div><b class="etiket">${e(t.araclar)}</b><ul class="araclar">${v.araclar.map(arac).join('')}</ul></div>
  </div>
</article>`;
  };
  return `<section class="bolum acik tanitim"><div class="ic">
  <div class="baslikSatir"><h2>${e(t.baslik)}</h2><p>${e(t.metin)}</p></div>
  ${filmler.map(film).join('\n')}
</div></section>
`;
}

function anaSayfa(dil) {
  const yol = [], t = dil.ana, k = kokten(dil, yol);
  const govde = `<section class="kahraman"><div class="ic">
  <div class="yazi">
    <h1>${e(t.h1)}</h1>
    <p>${e(t.giris)}</p>
    <div class="magaza"><span>Google Play<small>${e(dil.site.yakinda)}</small></span></div>
  </div>
  <figure>${telefon('olc', t.gorselAlt, dil, k)}<figcaption>${e(t.uc[0].olcu)} · ø 30${dil.kod === 'tr' ? ',' : '.'}00 mm</figcaption></figure>
</div></section>
${tanitimBolumu(dil, yol)}<section class="bolum acik"><div class="ic">
  <h2>${e(t.h2)}</h2>
  <ul class="uc">${t.uc.map((u) => `<li><span class="olcu">${e(u.olcu)}</span><h3>${e(u.ad)}</h3><p>${e(u.metin)}</p></li>`).join('')}</ul>
  <p style="margin-top:36px"><a class="bag" href="${k}${adres(dil, ['features'])}">${e(dil.gezin.features)}</a></p>
</div></section>
<section class="bolum koyu"><div class="ic iki">
  <div class="metin" style="align-items:flex-start"><h2>${e(t.kilavuzBaslik)}</h2><p>${e(t.kilavuzMetin)}</p><a class="bag" href="${k}${adres(dil, ['guide'])}">${e(t.kilavuzBag)}</a></div>
  <div class="dersler">${ANA_DERSLER.map((s) => { const d = DERSLER.find((x) => x.slug === s); return dersKarti(dil, yol, d); }).join('')}</div>
</div></section>
<section class="bolum acik"><div class="ic serit">
  <div class="metin" style="gap:10px"><h2>${e(t.fiyatBaslik)}</h2><p>${e(t.fiyatMetin)}</p></div>
  <a class="bag" href="${k}${adres(dil, ['pricing'])}">${e(t.fiyatBag)}</a>
</div></section>`;
  return [yol, iskelet(dil, yol, { baslik: t.baslik, tanim: t.tanim, govde })];
}

function ozellikler(dil) {
  const yol = ['features'], t = dil.features, k = kokten(dil, yol);
  const satir = (o, i) => {
    const g = OZELLIK_GORSEL[i];
    const gorsel = g === null ? '' : `<figure>${gorselVar(g, dil) ? telefon(g, o.alt, dil, k) : `<div class="duz">${e(dil.site.goruntuYakinda)}</div>`}</figure>`;
    const ozet = o.ozet.length ? `<dl>${o.ozet.map(([a, b]) => `<dt>${e(a)}</dt><dd>${e(b)}</dd>`).join('')}</dl>` : '';
    return `<div class="oz${g === null ? ' tek' : ''}">${gorsel}<div><h2>${e(o.ad)}</h2><p>${e(o.metin)}</p>${ozet}</div></div>`;
  };
  const govde = `${sayfaBasi(t.baslik, t.giris)}
<section class="acik"><div class="ic">${t.liste.map(satir).join('\n')}</div></section>`;
  return [yol, iskelet(dil, yol, { baslik: t.baslik, tanim: t.tanim, govde, etkin: 'features' })];
}

function kilavuz(dil) {
  const yol = ['guide'], t = dil.guide;
  const grup = ([g, liste]) => `<div class="grup"><h3>${e(t.gruplar[g])}</h3><div class="dersler">${liste
    .map((slug) => dersKarti(dil, yol, DERSLER.find((d) => d.slug === slug), true)).join('')}</div></div>`;
  const plan = (q) => `<section class="acik plan" id="${q.plan}"><div class="ic"><div class="planBas"><h2>${e(t.planlar[q.plan].ad)}</h2><p>${e(t.planlar[q.plan].alt)}</p></div>
${q.gruplar.map(grup).join('\n')}</div></section>`;
  const govde = `${sayfaBasi(t.baslik, t.giris)}
${PLANLAR.map(plan).join('\n')}`;
  return [yol, iskelet(dil, yol, { baslik: t.baslik, tanim: t.tanim, govde, etkin: 'guide' })];
}

function ders(dil, d, i) {
  const yol = ['guide', d.slug], t = dil.guide, y = dil.dersler[d.slug], k = kokten(dil, yol);
  const sonraki = DERSLER[(i + 1) % DERSLER.length];
  const iz = `<div class="iz"><a href="${k}${adres(dil, ['guide'])}">${e(t.baslik)}</a><span>/</span><span>${e(t.planlar[d.plan].ad)}</span><span>/</span><span>${e(t.gruplar[d.grup])}</span></div>`;
  const ekran = videoVar(d.slug, dil)
    ? `<div class="ekran"><video controls playsinline preload="metadata" muted${afisVar(d.slug, dil) ? ` poster="${k}${afisYolu(d.slug, dil)}"` : ''} aria-label="${e(y.ad)}"><source src="${k}${dersVideo(d.slug, dil)}" type="video/mp4"></video></div>`
    : `<div class="ekran"><em>${e(dil.site.videoYakinda)}</em></div>`;
  const adimlar = y.adimlar.length ? `<ol class="adim">${y.adimlar.map((a) => `<li><p>${e(a)}</p></li>`).join('')}</ol>` : `<p>${e(t.adimYok)}</p>`;
  const govde = `${sayfaBasi(y.ad, '', iz)}
<section class="bolum acik"><div class="ic oynatici">
  ${ekran}
  <div class="metin" style="gap:22px;min-width:0"><h2>${e(t.adimlar)}</h2>${adimlar}
  <a class="bag" style="align-self:flex-start" href="${k}${adres(dil, ['guide', sonraki.slug])}">${e(t.sonraki)}: ${e(dil.dersler[sonraki.slug].ad)}</a></div>
</div></section>`;
  return [yol, iskelet(dil, yol, { baslik: y.ad, tanim: `${y.ad}. ${t.tanim}`, govde, etkin: 'guide' })];
}

function fiyat(dil) {
  const yol = ['pricing'], t = dil.pricing;
  const isaret = (v) => `<i class="${v ? 'var' : 'yok'}" role="img" aria-label="${e(v ? t.var : t.yok)}"></i>`;
  const govde = `${sayfaBasi(t.baslik, t.giris)}
<section class="bolum acik"><div class="ic">
<table class="cizelge">
<thead><tr><th scope="col"><span class="gizli">${e(t.ozellik)}</span></th><th scope="col">${e(t.free)}<small>${e(t.freeAlt)}</small></th><th scope="col">${e(t.pro)}<small>${e(t.proAlt)}</small></th></tr></thead>
<tbody>${t.gruplar.map((g) => `<tr class="ara"><th colspan="3" scope="colgroup">${e(g.ad)}</th></tr>` +
    g.satirlar.map(([ad, free]) => `<tr><th scope="row">${e(ad)}</th><td>${isaret(free)}</td><td>${isaret(true)}</td></tr>`).join('')).join('')}</tbody>
</table>
</div></section>`;
  return [yol, iskelet(dil, yol, { baslik: t.baslik, tanim: t.tanim, govde, etkin: 'pricing' })];
}

function atolye(dil) {
  const yol = ['atelier'], t = dil.atelier;
  const govde = `${sayfaBasi(t.baslik, t.giris)}
<section class="bolum acik"><div class="ic oyku">
  <p class="soz" style="color:var(--murekkep)">${e(t.soz)}</p>
  <div><p>${e(t.oyku)}</p>
    <ul class="ilke" style="margin-top:14px">${t.ilkeler.map(([a, b]) => `<li><h3>${e(a)}</h3><p>${e(b)}</p></li>`).join('')}</ul>
  </div>
</div></section>
<section class="bolum koyu" id="iletisim"><div class="ic serit"><div class="metin" style="gap:10px"><h2>${e(t.iletisimBaslik)}</h2><p>${e(t.iletisimMetin)}</p></div>
<a class="soz posta" href="mailto:${POSTA}">${POSTA}</a></div></section>`;
  return [yol, iskelet(dil, yol, { baslik: t.baslik, tanim: t.tanim, govde, etkin: 'atelier' })];
}

// Belge sayfaları (gizlilik, hizmet şartları): aynı düzen, yazılar dil dosyasında (privacy, terms). Sonda öbür belgeye bağlantı.
const BELGELER = ['privacy', 'terms'];
function belge(dil, ad) {
  const yol = [ad], t = dil[ad], k = kokten(dil, yol);
  const obur = BELGELER.filter((b) => b !== ad).map((b) => `<p><a class="bag" href="${k}${adres(dil, [b])}">${e(dil.gezin[b])}</a></p>`).join('');
  const govde = `${sayfaBasi(t.baslik, t.giris)}
<section class="bolum acik"><div class="ic metin">${t.tarih ? `<p class="tarih">${e(t.tarih)}</p>` : ''}${(t.bolumler || [{ metin: t.metin || [] }]).map((b) => `${b.ad ? `<h2>${e(b.ad)}</h2>` : ''}${b.metin.map((p) => `<p>${e(p)}</p>`).join('')}`).join('')}${obur}</div></section>`;
  return [yol, iskelet(dil, yol, { baslik: t.baslik, tanim: t.tanim, govde })];
}

// Kaldırılan derslerin eski adresleri: yeni derse yönlendiren küçük sayfa (eski bağlantılar kırılmasın). Site haritasına girmez.
const ESKI_DERSLER = { 'brush-first': 'brush-raise', 'brush-types': 'brush-raise' };
function yonlendirme(dil, eski, yeni) {
  const yol = ['guide', eski], hedef = kokten(dil, yol) + adres(dil, ['guide', yeni]);
  return `<!doctype html>
<html lang="${HTML_DILI[dil.kod]}">
<head>
<meta charset="utf-8">
<title>${e(dil.dersler[yeni].ad)} · Scarpello STL Atelier</title>
<link rel="canonical" href="${ALAN}/${adres(dil, ['guide', yeni])}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${hedef}">
</head>
<body><p><a href="${hedef}">${e(dil.dersler[yeni].ad)}</a></p></body>
</html>
`;
}

// ---- üretim ----
// Ana sayfanın ekran görseli her dilde olmalı; eksikse docs/ silinmeden durulur (yarım docs/ kalmasın).
for (const dil of diller) if (!gorselVar('olc', dil)) throw new Error(`ekran görseli yok: kaynak/${ekranYolu('olc', dil)}`);
mkdirSync(CIKTI, { recursive: true });
for (const ad of readdirSync(CIKTI)) if (ad !== 'video') rmSync(join(CIKTI, ad), { recursive: true, force: true });
let sayi = 0;
for (const dil of diller) {
  const sayfalar = [anaSayfa(dil), ozellikler(dil), kilavuz(dil), ...DERSLER.map((d, i) => ders(dil, d, i)), fiyat(dil), atolye(dil), ...BELGELER.map((b) => belge(dil, b))];
  for (const [yol, html] of sayfalar) {
    const hedef = join(CIKTI, ...klasor(dil, yol));
    mkdirSync(hedef, { recursive: true });
    writeFileSync(join(hedef, 'index.html'), html);
    sayi++;
  }
  for (const [eski, yeni] of Object.entries(ESKI_DERSLER)) {
    const hedef = join(CIKTI, ...klasor(dil, ['guide', eski]));
    mkdirSync(hedef, { recursive: true });
    writeFileSync(join(hedef, 'index.html'), yonlendirme(dil, eski, yeni));
  }
}
// 404: kök dilde, adresler kökten verilir (hangi derinlikte açılacağı bilinmez).
{
  const dil = diller[0];
  const govde = `${sayfaBasi(dil.site.bulunamadiBaslik, dil.site.bulunamadiMetin)}
<section class="bolum acik"><div class="ic"><a class="bag" href="/">${e(dil.site.bulunamadiBag)}</a></div></section>`;
  const html = iskelet(dil, [], { baslik: dil.site.bulunamadiBaslik, tanim: dil.site.bulunamadiMetin, govde })
    .replace(/(href|src)="(?!https?:|mailto:|#|\/)([^"]*)"/g, (m, a, b) => `${a}="/${b === './' ? '' : b}"`)
    .replace(/<link rel="(canonical|alternate)"[^>]*>\n/g, '');
  writeFileSync(join(CIKTI, '404.html'), html);
}
for (const d of ['stil.css', 'site.js']) cpSync(join(KAYNAK, d), join(CIKTI, d));
for (const d of ['gorsel', 'yazi']) if (existsSync(join(KAYNAK, d))) cpSync(join(KAYNAK, d), join(CIKTI, d), { recursive: true });
writeFileSync(join(CIKTI, 'CNAME'), 'scarpello.dev\n');
writeFileSync(join(CIKTI, '.nojekyll'), '');
writeFileSync(join(CIKTI, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ALAN}/sitemap.xml\n`);
const adresler = diller.flatMap((dil) => [[], ['features'], ['guide'], ...DERSLER.map((d) => ['guide', d.slug]), ['pricing'], ['atelier'], ...BELGELER.map((b) => [b])].map((y) => `${ALAN}/${adres(dil, y)}`));
writeFileSync(join(CIKTI, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresler.map((a) => `<url><loc>${a}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${diller.map((d) => d.kod).join(', ')}: ${sayi} sayfa yazıldı → docs/ (${readdirSync(CIKTI).length} kök öğe)`);
