// Kare tablosu: her videodan saniyede bir kare, 6 sütunlu tek görsel. İnceleme için (yayına girmez).
// Kullanım: HEDEF=<dil klasörü> node araclar/video/kareler.js [ders-adı …]  → <HEDEF>/kareler/<ders-adı>.jpg
// Saniyede 4 kareyle yakından bakmak için: FPS=4 ile aynı komut.
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');

if (!process.env.HEDEF) { console.error('HEDEF (dil klasörü) gerekli'); process.exit(1); }
const klasor = path.resolve(process.env.HEDEF);
const fps = Number(process.env.FPS || 1);
const cikti = path.join(klasor, fps === 1 ? 'kareler' : `kareler-${fps}fps`);
fs.mkdirSync(cikti, { recursive: true });
const istenen = process.argv.slice(2);
const dersler = istenen.length ? istenen : fs.readdirSync(klasor).filter((d) => d.endsWith('.mp4')).map((d) => d.slice(0, -4)).sort();
for (const ad of dersler) {
  const dosya = path.join(klasor, ad + '.mp4');
  const sure = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dosya]).toString());
  const satir = Math.max(1, Math.ceil((sure * fps) / 6));
  const hedef = path.join(cikti, ad + '.jpg');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', dosya, '-vf', `fps=${fps},scale=180:-2,drawtext=text='%{pts\\:hms}':x=4:y=4:fontsize=14:fontcolor=white:box=1:boxcolor=black@0.6,tile=6x${satir}:padding=4:color=gray`, '-frames:v', '1', '-q:v', '4', hedef]);
  console.log(`${ad}: ${sure.toFixed(1)} sn → ${path.relative(klasor, hedef)}`);
}
