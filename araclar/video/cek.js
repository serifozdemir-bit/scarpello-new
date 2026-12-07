// Ders videolarını çeker: DIL=<en|tr|hi|zh-Hans> [HEDEF=<klasör>] node araclar/video/cek.js <stl-atolyesi uygulama klasörü> [ders-adı …]
// Çıktı: <HEDEF>/<ders-adı>.mp4 (sessiz, 720 px genişlik) ve <HEDEF>/kayit.txt (her çekimin sonucu, sırayla eklenir).
// HEDEF verilmezse çekim günlüğü yayına girmesin diye geçici klasöre yazılır (yolu ekrana basılır).
// HEDEF verilmezse sitenin düzeni: docs/video/ders/<dil>/ (dil klasör adı küçük harf: zh-hans). Bir ders bozulursa öbürlerine devam edilir; sonunda bozulan varsa çıkış kodu 1.
const path = require('path');
const os = require('os');
const fs = require('fs');
const { ac, DIL, siteKlasoru } = require('./ortak.js');
const DERSLER = require('./dersler.js');

(async () => {
  const [kok, ...istenen] = process.argv.slice(2);
  if (!kok) { console.error('Kullanım: DIL=<dil> [HEDEF=<klasör>] node araclar/video/cek.js <stl-atolyesi uygulama klasörü> [ders-adı …]'); process.exit(1); }
  const hedefKlasor = process.env.HEDEF ? path.resolve(process.env.HEDEF) : siteKlasoru('video');
  fs.mkdirSync(hedefKlasor, { recursive: true });
  const kayit = process.env.HEDEF ? path.join(hedefKlasor, 'kayit.txt') : path.join(os.tmpdir(), `scarpello-kayit-${DIL}.txt`);
  if (!process.env.HEDEF) console.log('Çekim günlüğü: ' + kayit);
  const yaz = (satir) => { console.log(satir); fs.appendFileSync(kayit, satir + '\n'); };
  const liste = istenen.length ? istenen : Object.keys(DERSLER);
  for (const ad of liste) if (!DERSLER[ad]) { console.error('Böyle bir ders yok: ' + ad); process.exit(1); }
  const bozuk = [];
  for (const ad of liste) {
    const gecici = fs.mkdtempSync(path.join(os.tmpdir(), 'ders-'));
    const zaman = new Date().toISOString();
    try {
      const A = await ac(path.resolve(kok), gecici);
      try {
        await DERSLER[ad](A);
      } catch (e) {
        await A.kapat().catch(() => {});
        throw e;
      }
      const s = await A.bitir(path.join(hedefKlasor, ad + '.mp4'));
      if (s.hata.length) { bozuk.push(ad); yaz(`${zaman} ${DIL} ${ad} SAYFA HATASI ${s.sure.toFixed(1)} sn ${s.kb} KB: ${s.hata.join(' | ')}`); }
      else yaz(`${zaman} ${DIL} ${ad} TAMAM ${s.sure.toFixed(1)} sn ${s.kb} KB`);
    } catch (e) {
      bozuk.push(ad);
      yaz(`${zaman} ${DIL} ${ad} BOZUK: ${String(e && e.message || e).split('\n')[0]}`);
    }
    fs.rmSync(gecici, { recursive: true, force: true });
  }
  yaz(`${new Date().toISOString()} ${DIL} ÖZET ${liste.length - bozuk.length}/${liste.length} tamam${bozuk.length ? ', bozuk: ' + bozuk.join(' ') : ''}`);
  process.exit(bozuk.length ? 1 : 0);
})();
