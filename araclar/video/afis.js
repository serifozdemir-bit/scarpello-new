// Ders videolarından kapak görseli çıkarır: DIL=<en|tr|hi|zh-Hans> [HEDEF=<klasör>] node araclar/video/afis.js [ders-adı …]
// HEDEF verilmezse sitenin düzeni: videolar docs/video/ders/<dil>/ içinden okunur, sureler.json oraya,
// kapaklar kaynak/gorsel/ders/<dil>/<ders-adı>.webp olarak yazılır (dil klasör adı küçük harf: zh-hans). Sonra `node build.mjs`.
// HEDEF verilirse videolar oradan okunur, kapaklar ve sureler.json da oraya yazılır (çekim/inceleme düzeni).
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');

// Karenin alınacağı yer, videonun süresine oranla (0 baş, 1 son). Yazılmayan ders için VARSAYILAN kullanılır.
const VARSAYILAN = 0.9;
const ZAMAN = {
  'open-stl': 0.7, 'navigate': 0.5, 'photo-schematic': 0.55, 'photo-family': 0.5, 'technical-view': 0.45,
  'template': 0.3, 'drafts': 0.95, 'save': 0.2, 'inch-to-mm': 0.95, 'measure-section': 0.6,
  // Fırça dersleri hedef şekille biter (21 Aralık 2026): kapak son çeviriden sonra, şekil önden görünürken alınır.
  'brush-raise': 0.98, 'brush-grab-inflate': 0.98, 'brush-crease-pinch': 0.98, 'brush-flatten-fill': 0.98, 'brush-symmetry': 0.98,
};

const { siteKlasoru } = require('./ortak.js');
const video = process.env.HEDEF ? path.resolve(process.env.HEDEF) : siteKlasoru('video');
const hedef = process.env.HEDEF ? path.resolve(process.env.HEDEF) : siteKlasoru('kapak');
fs.mkdirSync(hedef, { recursive: true });
const istenen = process.argv.slice(2);
const dersler = istenen.length ? istenen : fs.readdirSync(video).filter((d) => d.endsWith('.mp4')).map((d) => d.slice(0, -4)).sort();
const sureDosya = path.join(video, 'sureler.json');
const sureler = fs.existsSync(sureDosya) ? JSON.parse(fs.readFileSync(sureDosya, 'utf8')) : {};
for (const ad of dersler) {
  const dosya = path.join(video, ad + '.mp4');
  const sure = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dosya]).toString());
  sureler[ad] = Math.round(sure);
  const t = (sure * (ZAMAN[ad] ?? VARSAYILAN)).toFixed(2);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', t, '-i', dosya, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '72', path.join(hedef, ad + '.webp')]);
  console.log(`${ad}: ${t} sn, ${Math.round(fs.statSync(path.join(hedef, ad + '.webp')).size / 1024)} KB`);
}
fs.writeFileSync(sureDosya, JSON.stringify(Object.fromEntries(Object.entries(sureler).sort()), null, 1) + '\n');
