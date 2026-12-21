// Ders videolarının sınaması (video-plan.md 5.7). Kullanım: node araclar/video/sina.js <kök klasör> [işaretli.json]
// Tanıtım videoları: node araclar/video/sina.js --tanitim docs/video/tanitim
// Kök klasörde en/, tr/, hi/, zh-Hans/ dil klasörleri beklenir. Ders listesi dersler.js'ten gelir.
// işaretli.json (isteğe bağlı): { "<dil>/<ders>": "gözle bakıldı" , ... } kare tablosu incelemesinin kaydı (5. ölçüt).
// Çıktı: her ölçüt için kalan sayısı; kalan 0 değilse çıkış kodu 1.
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const DERSLER = Object.keys(require('./dersler.js'));
const DILLER = ['en', 'tr', 'hi', 'zh-Hans'];

const TANITIM = process.argv[2] === '--tanitim';
const [kok, isaretDosya] = TANITIM ? [] : process.argv.slice(2);
if (!kok && !TANITIM) { console.error('Kullanım: node araclar/video/sina.js <kök klasör> [işaretli.json] | --tanitim <klasör>'); process.exit(1); }
const isaret = isaretDosya && fs.existsSync(isaretDosya) ? JSON.parse(fs.readFileSync(isaretDosya, 'utf8')) : null;
const kalan = [];
const sorun = (olcut, yer, ne) => kalan.push(`${olcut} ${yer}: ${ne}`);
const sureler = {}; // ders → { dil: sn }
const probe = (f) => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', f]).toString());
// Dosya biçimi (20 Aralık 2026, PR 10 incelemesi N4): renk biçimi yuv420p, moov mdat'tan önce (faststart), dosyada c2pa imzası yok
// (/mnt/project-files'a yazılan dosyalar Anthropic imzası alır; depoya oradan kopyalanmaz).
const bicimSorunu = (f, v) => {
  const vs = v.streams.find((s) => s.codec_type === 'video'), r = [];
  if (vs && vs.pix_fmt !== 'yuv420p') r.push(`renk biçimi ${vs.pix_fmt} (yuv420p olmalı)`);
  const b = fs.readFileSync(f), moov = b.indexOf('moov'), mdat = b.indexOf('mdat');
  if (moov < 0 || mdat < 0 || moov > mdat) r.push('moov başta değil (faststart yok)');
  if (b.indexOf('c2pa') >= 0) r.push('c2pa imzası var');
  return r;
};
// Tanıtım videoları: node araclar/video/sina.js --tanitim docs/video/tanitim
if (TANITIM) {
  const k = process.argv[3]; if (!k) { console.error('Kullanım: node araclar/video/sina.js --tanitim <klasör>'); process.exit(1); }
  const kal = [];
  const dosyalar = fs.existsSync(k) ? fs.readdirSync(k).filter((d) => d.endsWith('.mp4')) : [];
  if (!dosyalar.length) kal.push(`${k}: mp4 yok`);
  for (const d of dosyalar.sort()) {
    const f = path.join(k, d), v = probe(f), vs = v.streams.filter((s) => s.codec_type === 'video');
    if (vs.length !== 1 || vs[0].codec_name !== 'h264' || !['High', 'Main'].includes(vs[0].profile)) kal.push(`${d}: H.264 High/Main değil`);
    if (!v.streams.some((s) => s.codec_type === 'audio')) kal.push(`${d}: ses yok`);
    for (const n of bicimSorunu(f, v)) kal.push(`${d}: ${n}`);
  }
  console.log(`Tanıtım videosu: ${dosyalar.length}`);
  console.log(kal.length ? kal.join('\n') : 'Bütün tanıtım videoları geçti.'); console.log(`KALAN: ${kal.length}`);
  process.exit(kal.length ? 1 : 0);
}

for (const dil of DILLER) {
  const k = path.join(kok, dil);
  if (!fs.existsSync(k)) { sorun(1, dil, 'dil klasörü yok'); continue; }
  if (!fs.existsSync(path.join(k, 'sureler.json'))) sorun(1, dil, 'sureler.json yok');
  // Çekim günlüğü: her dersin SON kaydı TAMAM olmalı.
  const gunluk = fs.existsSync(path.join(k, 'kayit.txt')) ? fs.readFileSync(path.join(k, 'kayit.txt'), 'utf8').split('\n') : [];
  if (!gunluk.length) sorun(4, dil, 'kayit.txt yok');
  const fazla = fs.readdirSync(k).filter((d) => d.endsWith('.mp4') && !DERSLER.includes(d.slice(0, -4)));
  if (fazla.length) sorun(1, dil, 'listede olmayan video: ' + fazla.join(' '));
  for (const ders of DERSLER) {
    const yer = `${dil}/${ders}`, mp4 = path.join(k, ders + '.mp4');
    if (!fs.existsSync(path.join(k, ders + '.webp'))) sorun(1, yer, 'kapak yok');
    if (!fs.existsSync(mp4)) { sorun(1, yer, 'video yok'); continue; }
    const v = probe(mp4), vs = v.streams.filter((s) => s.codec_type === 'video'), as = v.streams.filter((s) => s.codec_type === 'audio');
    if (vs.length !== 1 || vs[0].codec_name !== 'h264') sorun(2, yer, 'H.264 değil');
    else {
      if (vs[0].width !== 720) sorun(2, yer, `genişlik ${vs[0].width}`);
      const [a, b] = vs[0].r_frame_rate.split('/').map(Number);
      if (Math.abs(a / b - 30) > 0.01) sorun(2, yer, `fps ${vs[0].r_frame_rate}`);
    }
    if (as.length) sorun(2, yer, 'ses izi var');
    if (vs[0] && vs[0].profile !== 'Main') sorun(2, yer, `profil ${vs[0].profile} (Main olmalı)`);
    for (const n of bicimSorunu(mp4, v)) sorun(2, yer, n);
    const sn = parseFloat(v.format.duration);
    // Üst sınır yok (Şerif, 21 Aralık 2026: "Sınır yok ya kim sınır var dedi"); 7 Aralık'taki 60 sn sınırı kaldırıldı.
    if (!(sn >= 5)) sorun(3, yer, `süre ${sn.toFixed(1)} sn (5 sn'den kısa)`);
    (sureler[ders] ||= {})[dil] = sn;
    const son = gunluk.filter((s) => s.split(' ')[2] === ders).pop();
    if (!son) sorun(4, yer, 'günlükte kaydı yok');
    else if (!/ TAMAM /.test(son)) sorun(4, yer, 'son kayıt: ' + son.split(' ').slice(3).join(' '));
    if (isaret && !isaret[yer]) sorun(5, yer, 'kare tablosu gözle işaretlenmedi');
  }
}
for (const [ders, s] of Object.entries(sureler)) {
  const d = Object.values(s); if (d.length < 2) continue;
  const en = Math.min(...d), bu = Math.max(...d);
  if (bu / en > 1.25) sorun(3, ders, 'diller arası süre farkı %' + Math.round((bu / en - 1) * 100) + ' (' + Object.entries(s).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(', ') + ')');
}
if (!isaret) kalan.push('5 (hepsi): işaretli.json verilmedi, kare tablosu incelemesi kayıtlı değil');
const toplam = DILLER.length * DERSLER.length;
console.log(`Ders: ${DERSLER.length}, dil: ${DILLER.length}, video: ${toplam}`);
console.log(kalan.length ? kalan.join('\n') : 'Bütün ölçütler geçti.');
console.log(`KALAN: ${kalan.length}`);
process.exit(kalan.length ? 1 : 0);
