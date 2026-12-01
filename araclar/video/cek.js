// Ders videolarını çeker: node araclar/video/cek.js <stl-atolyesi uygulama klasörü> [ders-adı …]
// Çıktı: kaynak/video/<ders-adı>.mp4 (sessiz, 720 px genişlik). Sonra `node build.mjs`.
const path = require('path');
const os = require('os');
const fs = require('fs');
const { ac } = require('./ortak.js');
const DERSLER = require('./dersler.js');

(async () => {
  const [kok, ...istenen] = process.argv.slice(2);
  if (!kok) { console.error('Kullanım: node araclar/video/cek.js <stl-atolyesi uygulama klasörü> [ders-adı …]'); process.exit(1); }
  const hedefKlasor = path.resolve(__dirname, '..', '..', 'kaynak', 'video');
  for (const ad of istenen.length ? istenen : Object.keys(DERSLER)) {
    if (!DERSLER[ad]) { console.error('Böyle bir ders yok: ' + ad); process.exit(1); }
    const gecici = fs.mkdtempSync(path.join(os.tmpdir(), 'ders-'));
    const A = await ac(path.resolve(kok), gecici);
    await DERSLER[ad](A);
    const s = await A.bitir(path.join(hedefKlasor, ad + '.mp4'));
    fs.rmSync(gecici, { recursive: true, force: true });
    console.log(`${ad}: ${s.sure.toFixed(1)} sn, ${s.kb} KB${s.hata.length ? '  SAYFA HATASI: ' + s.hata.join(' | ') : ''}`);
  }
})();
