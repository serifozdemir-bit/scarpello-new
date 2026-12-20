# Scarpello STL Atelier sitesi

[scarpello.dev](https://scarpello.dev) adresinin kaynağı. Düz HTML, CSS ve JavaScript; dışarıdan hiçbir şey yüklenmez
(sayaç, çerez, form yok). GitHub Pages `docs/` klasörünü yayınlar.

## Düzen

| Yer | İçinde ne var |
| --- | --- |
| `kaynak/diller/` | Sayfa yazıları, dil başına bir dosya (`en.json`, `tr.json`). Yazı değiştirmek için yalnız burası düzenlenir. |
| `kaynak/stil.css` | Görünüm: renkler, yazı tipleri, cetvel, sayfa düzenleri. |
| `kaynak/site.js` | Tepedeki cetvelin sayıları ve sürgüsü. Sayfa içeriği bu betiğe bağlı değildir. |
| `kaynak/gorsel/` | Amblem, ikonlar ve uygulamadan ekran görüntüleri. |
| `kaynak/gorsel/ekran/<dil>/` | Ana sayfa ve Özellikler'deki telefon görselleri, dil başına (`olc`, `parca`, `sema`, `teknik` `.webp`, 600×1230). Ders videolarından alınır (olc ← measure-radius, parca ← part-from-profile, sema ← photo-family, teknik ← technical-view). Özelliklerde dosya yoksa "görüntü yakında" çıkar; ana sayfada `olc` yoksa üretim durur. |
| `kaynak/yazi/` | Yazı tipleri (Marcellus, Instrument Sans) ve lisansları (SIL OFL 1.1). |
| `docs/video/` | Videoların TEK kopyası (depo büyümesin diye `kaynak/`ta durmaz; üretim bu klasörü silmez). |
| `docs/video/ders/<dil>/` | Ders videoları, dil başına (`en`, `tr`, `hi`, `zh-hans`): `<ders-adı>.mp4` ve `sureler.json`. Sayfanın dilinde dosya varsa ders sayfasında oynatıcı çıkar, yoksa "video yakında". Kapaklar `kaynak/gorsel/ders/<dil>/<ders-adı>.webp`. Biçim: H.264 Main, yuv420p, 720 px genişlik, 30 fps, sessiz, `moov` başta (telefonda oynar). |
| `docs/video/tanitim/` | Ana sayfadaki tanıtım videoları: `<ad>-<dil>.mp4` (ör. `tutacak-tr.mp4`), kapakları `kaynak/gorsel/tanitim/<ad>-<dil>.webp` (yoksa `<ad>.webp`). Liste ve videoda kullanılan araçlar `build.mjs` başındaki `TANITIM`'da, yazıları dil dosyasında `ana.tanitim`. Bir dilin dosyası yoksa video o dilde görünmez. Biçim: H.264 High, yuv420p, `moov` başta; denetim `node araclar/video/sina.js --tanitim docs/video/tanitim`. |
| `araclar/video/` | Ders videolarını çeken betikler (aşağıda). |
| `build.mjs` | Sayfaları üretir. Sayfa listesi, ders sırası ve dil sırası bu dosyanın başındadır. |
| `docs/` | Üretilen site. **Elle düzenlenmez**; her üretimde silinip yeniden yazılır (`docs/video/` hariç). |

## Siteyi yeniden üretmek

Yalnız Node gerekir, kurulacak paket yoktur. Depo klasöründe:

```
node build.mjs
```

Sonra `kaynak/` ile birlikte `docs/` de depoya gönderilir.

## Adresler

İngilizce kökte durur (`/`, `/features/`, `/guide/`, `/pricing/`, `/atelier/`, `/privacy/`, `/terms/`); öbür diller kendi klasöründedir (`/tr/…`).
Dersler `/guide/<ders-adı>/` adresindedir. Mağazalara verilecek gizlilik politikası adresi: `https://scarpello.dev/privacy/`. Hizmet şartları adresi: `https://scarpello.dev/terms/`.

## Yeni dil eklemek

`kaynak/diller/` içine `hi.json` ya da `zh-hans.json` konur (`en.json` ile aynı anahtarlar). `build.mjs` dosyayı görünce o dilin
sayfalarını üretir ve dil seçiciye ekler. Hintçe ve Çince metinler yayından önce anadili olan birine denetletilir.

## Yeni ders eklemek

1. `build.mjs` içindeki `PLANLAR` dizisinde dersin adres adı ilgili grubun listesine eklenir (plan ve grup buradan gelir).
2. Her dil dosyasında `dersler` altına aynı adla ders adı ve adımlar yazılır.
3. Video her dil için `docs/video/ders/<dil>/<ders-adı>.mp4` olarak konur (kısa, sessiz ekran kaydı; anlatım yazılı adımlardadır).
4. Kaldırılan bir dersin adresi `build.mjs` içindeki `ESKI_DERSLER`'e yazılırsa eski adres yeni derse yönlendirilir.

## Ders videolarını yeniden çekmek

Videolar elle çekilmez; `araclar/video/` uygulamanın web derlemesini açar, dersin adımlarını oynatır ve ekranı kaydeder.
Dokunulan yerde halka görünür. Dosya ve fotoğraf seçme pencereleri (Android'in kendi ekranları) kayda girmez.

Gerekenler: Node, Playwright ve Chromium, `ffmpeg`; yanında `stl-atolyesi` deposu, içinde `web` klasöründe `npm ci && npm run build` çalıştırılmış olmalı.

Dil `DIL` ortam değişkeniyle seçilir (`en`, `tr`, `hi`, `zh-Hans`; verilmezse `tr`). Çekim, arayüz o dilde değilse durur.
`HEDEF` verilmezse videolar doğrudan sitenin klasörüne (`docs/video/ders/<dil>/`), kapaklar `kaynak/gorsel/ders/<dil>/` içine yazılır.
`HEDEF=<klasör>` verilirse hepsi (video, kapak, `sureler.json`, `kayit.txt`) o klasöre yazılır; incelemeden sonra siteye kopyalanır.

```
DIL=en node araclar/video/cek.js <stl-atolyesi deposundaki uygulama klasörü>            (bütün dersler)
DIL=en node araclar/video/cek.js <stl-atolyesi deposundaki uygulama klasörü> navigate   (tek ders)
DIL=en node araclar/video/afis.js            (kapak görselleri ve süreler; ders adı verilirse yalnız o)
node build.mjs
```

İnceleme araçları (yayına girmez): `HEDEF=<dil klasörü> node araclar/video/kareler.js` saniyede bir kare tablosu çıkarır (`FPS=4` ile
saniyede dört). `node araclar/video/sina.js <kök> [işaretli.json]` dört dil klasörünün (`en`, `tr`, `hi`, `zh-Hans`) hepsini denetler:
dosyalar, biçim (H.264 Main, yuv420p, 720 px, 30 fps, sessiz, `moov` başta, c2pa imzası yok), süre ve çekim günlüğü. `node araclar/video/sina.js --tanitim docs/video/tanitim` tanıtım videolarını (H.264 High/Main, yuv420p, sesli, `moov` başta, c2pa yok) denetler. `sina.js` yalnız `HEDEF` düzenindeki çekim klasörlerini denetler (video, kapak ve `kayit.txt` yan yana); sitedeki
`docs/video/ders/` klasörünü denetlemez. `HEDEF` verilmeden çekilirse günlük geçici klasöre yazılır, yayına girmez. Elle yazılan dile bağlı metinler `araclar/video/yazilar.js`'tedir.

Kılavuzdaki ders listesi, Free / Pro ayrımı ve gruplar `build.mjs` içindeki `PLANLAR` dizisindedir; ders adları ve yazılı adımlar
`kaynak/diller/*.json` içinde `dersler` altındadır. Kapak görselinin videonun neresinden alınacağı `araclar/video/afis.js` içindeki
`ZAMAN` tablosundadır.

Her dersin adımları `araclar/video/dersler.js` içindedir. Uygulamanın arayüzü değişirse oradaki düğme adları ve dokunma yerleri
güncellenir. Fotoğraf derslerindeki örnek fotoğraflar (`araclar/video/ornek/plaka.jpg`, `profil.jpg`) yapay zekâyla üretilmiştir.

## Alan adı

`docs/CNAME` dosyası `scarpello.dev` yazar (üretimde kendiliğinden oluşur). DNS kayıtları alan adının alındığı panelden girilir.
