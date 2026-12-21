---
name: scarpello-site
description: "Bu depodaki (scarpello-new) site ve tanıtım/ders videoları üzerinde çalışırken yükle: scarpello.dev'in kuruluşu (build.mjs, dört dil, docs/, GitHub Pages), yazı tipleri, ders videosu betikleri (araclar/video), tanıtım videosu kararları (hız, karartma, ses, kapak, müzik), görsel ve amblem üretim tecrübeleri, uygulamayla yapılan indirilebilir modeller."
---

# Scarpello sitesi ve videoları

Bu beceri projeye özeldir: scarpello.dev sitesinde ve onun videolarında verilmiş kararlar ve yaşanmış tecrübeler. 10 Aralık 2026'da hesaptaki
becerilerden (site-kurulumu, kodla-video, uretimle-gorsel-video, yerellestirme) çıkarılan proje bilgisi buraya toplandı (Şerif'in kuralı:
projeye özel tecrübe projenin deposunda, hesap becerileri genel). Bilgiler 30 Kasım - 7 Aralık 2026 site ve tanıtım videosu işlerinden çıktı.

Genel kurallar burada tekrarlanmaz, hesap becerisinden okunur:
- Site planı, iskelet, metin, çok dilli site, taşma denetimi: `site-kurulumu`; görünüm, hareket, efekt: `site-gorunumu`, `site-hareketi`, `site-efektleri`.
- Ekran kaydıyla ders videosu, kodla kapanış kartı, kurgu, kapak, ffmpeg biçim ve ses denetimi: `kodla-video`.
- Yapay zekâ ile kare, klip, amblem, müzik üretimi; onay, bütçe, istem, süreklilik, lisans: `uretimle-gorsel-video`.
- Çeviri ve dil denetimi: `yerellestirme`. Mağaza girişi ve Play tarafı: stl-atolyesi deposundaki `stl-atolyesi` becerisinin `yayin.md`'si.

Kullanıcı Şerif'tir; çalışma düzeni (şef, iş parçacığı, kanıt, onay) hesaptaki `sef-calisma-duzeni` becerisinde. Site kodu ve yayını
Şerif'in "başla" / "yayınla" demesiyle olur (hafıza `scarpello-site`).

## Site: kuruluş

- Depo `serifozdemir-bit/scarpello-new` (açık; ücretsiz planda Pages yalnız açık depoda), dal `main`. Düz HTML, CSS, JS; dış istek, sayaç,
  çerez, form yok (`README.md:3-4`). Alan adı scarpello.dev (Hostinger, 30 Kasım 2026); posta hello@scarpello.dev (Zoho Mail Lite)
  (hafıza `site-ve-video`, `scarpello-site`).
- Üretim: `node build.mjs` (bağımlılıksız). Okur `kaynak/` (diller, stil.css, site.js, gorsel, yazi), yazar `docs/` (`build.mjs:1-4`).
  `docs/` elle düzenlenmez; her üretimde `docs/video/` dışındaki her şey silinip yeniden yazılır (`build.mjs:295`). Sonra `kaynak/` ile
  birlikte `docs/` de depoya gönderilir (`README.md:23-31`).
- Yayın: GitHub Pages, `main` / `docs`, özel alan adı. `build.mjs` her üretimde `docs/CNAME` (scarpello.dev), `.nojekyll`, `robots.txt` ve
  `sitemap.xml` yazar (`build.mjs:323-327`). Pages'i Şerif Settings → Pages'ten elle açtı; Pages API'si bu ortamdan kapalıydı (proxy 403),
  "Enforce HTTPS" Şerif işaretledi; DNS 4 A kaydı (185.199.108-111.153) + www CNAME (1 Aralık 2026; hafıza `scarpello-site`).
- Dört dil: `DIL_SIRASI = ['en', 'tr', 'hi', 'zh-hans']`, ilki kökte, öbürleri kendi klasöründe; HTML dili `zh-Hans` (`build.mjs:17-21`).
  `kaynak/diller/<dil>.json` konunca o dilin sayfaları ve dil seçicideki yeri kendiliğinden üretilir (`README.md:38-41`). Dil kendiliğinden
  değişmez. Her sayfada `hreflang` bağlantıları (`build.mjs:93`, `:104`). Dil kodları yüzeye göre değişir: uygulama `zh-Hans`, site klasörü
  `zh-hans`, Play `zh-CN` (eşleme `stl-atolyesi` becerisinin `yayin.md`'sinde).
- Adresler: İngilizce kökte (`/`, `/features/`, `/guide/`, `/pricing/`, `/atelier/`, `/privacy/`, `/terms/`), dersler `/guide/<ders-adı>/`;
  gizlilik `https://scarpello.dev/privacy/`, hizmet şartları `https://scarpello.dev/terms/` (PR 7, avukat görmedi) (`README.md:33-36`).
- Kılavuz: ders listesi, Free / Pro ve gruplar `build.mjs` `PLANLAR`'da; kaldırılan ders `ESKI_DERSLER` ile yeni derse yönlenir
  (`README.md:43-48`). Ders sayfasında oynatıcı `preload="metadata" muted`, video yoksa "video yakında" (`build.mjs:223-224`).
- Görünüm yönü (Şerif onaylı, 30 Kasım 18:34): ölçü aleti ustasının kataloğu: koyu yeşil, porselen kâğıt, pirinç, tepede mm bölüntülü cetvel
  ve kaydırmayı ölçen sürgü (`kaynak/stil.css:1-3`; hafıza `scarpello-site`). Kapsam yalnız uygulamanın tanıtımı; çatı ad konuşulmuyor, sorma
  (hafıza `site-ve-video`).
- Sitedeki düğme adları uygulamanın o dildeki adıyla aynıdır. Uygulamada ad değişince site aynı işte uydurulur: iki kez sonradan uyduruldu
  (PR 3 İngilizce adlar, PR 5 stl-atolyesi PR 39 adları; 6 Aralık 2026; hafıza `scarpello-site`). Ders videoları eski arayüzle çekiliyse
  yeniden çekilene kadar videoda eski ad görünür (`/mnt/project-files/site/ana-sayfa/inceleme-pr5.md`, Bilgi notu).

## Yazı tipleri

- Marcellus (başlık) ve Instrument Sans (gövde), SIL OFL 1.1, dosya olarak `kaynak/yazi/`'de, lisans metinleriyle; dışarıdan yükleme yok
  (`README.md:15`, `kaynak/stil.css:4-7`). Latin ve Latin-ext ayrı `unicode-range` dosyaları.
- Hintçe ve Çince: bu iki yazı tipi o harfleri içermez; telefonun kendi Noto yazı tipleri `:lang(hi)` ve `:lang(zh-Hans)` ile seçilir, satır
  yüksekliği 1,75 (`kaynak/stil.css:213-217`).
- Video kartında Hintçe ve Çince için Noto Sans Devanagari ve Noto Sans SC gerekti (npm `@fontsource`; GitHub raw kapalıydı)
  (`/mnt/project-files/site/tanitim/3-tutacak/RAPOR-tutacak-videosu.md:23`).

## Ders videoları (`araclar/video/`)

Kullanım ve dosya düzeni `README.md:50-78`'de; burada yalnız kararlar ve tuzaklar.
- Videolar depoda TEK kopya: `docs/video/ders/<dil>/<ders>.mp4` + `sureler.json`; kapaklar `kaynak/gorsel/ders/<dil>/<ders>.webp`; dil
  klasörü küçük harf (`zh-hans`) (`README.md:16-17`; PR 4, 6 Aralık).
- Biçim: H.264 Main, `yuv420p`, 720 px genişlik, 30 fps, sessiz, `moov` başta; süre en az 5 sn, üst sınır yok (Şerif 21 Aralık 2026: "Sınır yok ya kim sınır var dedi"; 7 Aralık'tan beri `sina.js` 60 sn'yi aşanı hata sayıyordu, bu bir karar değildi); süre için adımdan ya da kaliteden vazgeçilmez, ders uzun gelirse video hızlandırılır (Şerif 21 Aralık 2026: "gerekirse video hızlandırılır ... neden süre için kaliteden ödün verelim"); diller arası süre farkı en çok %25
  (`README.md:17`, `araclar/video/sina.js:63`, `:65-69`, `:71`, `:82`).
- 2.6.3 yeniden çekimi (20 Aralık 2026, PR 10): bulut Chromium'u (SwiftShader) PR 64'ten beri tam opak alt paneli (`#alt`) 3B sahnenin
  üstüne yanlış yerde örtüyor (sahnenin üstü kesilir, kesitte model hiç görünmez); telefonda yok (Şerif denedi). Çekimde `#alt{opacity:.999}`
  (`ortak.js`), panel pikselleri aynı kalır. en-US uygulamayı inçle açar: çekimde `localStorage birim=mm`. Karşılama `karsilamaSure=0`.
- Tuzak: `/mnt/project-files`'a yazılan her dosya Anthropic c2pa imzası alır (bayt değişir, içerik aynı). Depoya giden video ve görsel
  `/tmp`'den kopyalanır; oradan geleni `ffmpeg -c copy -map_metadata -1 -movflags +faststart` ile `/tmp`'ye aktar. `sina.js` (ders) ve
  `sina.js --tanitim docs/video/tanitim` yuv420p, `moov` başta ve c2pa yokluğunu da denetler.
- Sitedeki telefon görselleri dile göre `kaynak/gorsel/ekran/<dil>/<olc|parca|sema|teknik>.webp` (600×1230), ders videolarından
  süreye oranla alınan kare: olc ← measure-radius 0,68 (R 15 · ⌀ 30 görünür), parca ← part-from-profile 0,43, sema ← photo-family 0,59,
  teknik ← technical-view 0,95. Ana sayfada `olc` yoksa `node build.mjs` durur (README tablosu).
- Netlik: 400×820 CSS düzeni, 800×1640 kayıt, uygulamaya ekran yoğunluğu 2 bildirilir, 720 px'e küçültülür (`ortak.js:14`, `:23`).
- Dokunuş halkası 44 px, pirinç dolgulu (`ortak.js:108`). Fırça sürüşü: fırça 4 px'ten kısa adımı darbe saymaz; `fircaSur` eşit ve en az
  5 px adım atar (`ortak.js:189-191`). Geren fırçalar (Kabart, Şişir, Sırt, Çimdik) çok yüksek güçte "Yüzey gerildi" deyip darbeyi keser
  (eski kural orta güç ~55 + iki geçiş; 21 Aralık hedef şekilli derslerde geren fırçalar %40-70 ve çoğu tek geçiş, 20 videoda uyarı çıkmadı; baykuşta Şişir halkası %70'te "Yüzey sıkıştı" dedi, %60'a indi); Doldur yalnız çukuru, Kazı yalnız tümseği değiştirir (`/mnt/project-files/site/tanitim/TECRUBE-video-uretimi.md:50-52`).
- Fırça dersi bir hedef şekle gider (Şerif 21 Aralık 2026: "Fırça videolarını bir hedef şekil belirleyerek tekrar yap"): artı-eksi,
  baykuş, tarak kabuğu, önü düz top, kedi yüzü (`araclar/video/dersler.js`, fırça bölümü). Çap kutuya mm ile yazılır (`A.yaz('#fircaCap', 7)`):
  `#fircaBoy` kaydırıcısı logaritmiktir (0-1000 → 0,5-200 mm), eski betikteki `kaydirici('#fircaBoy', 18)` 0,56 mm'lik fırça veriyordu ve
  izler seçilmiyordu. Örnek küre ⌀40 mm, yaklaştırınca ~8,5 px/mm; ince iş (göz, bıyık) için önce Sıklaştır. Eski 60 sn sınırı yüzünden tarak kabuğu
  tek geçişe, baykuş kısa sürüşlere indirildi; sınır kalktı, şekil için gereken geçiş yapılır. Kapak fırça derslerinde 0,98'de, şekil önden görünürken (`afis.js` `ZAMAN`).
- Tuzak: `A.yaz` ile kutuya yazıldıktan hemen sonraki düğme dokunuşu boşa gidebilir (kutu odakta kalıyor; armut dersinde Yön çalışmadı,
  video yazının tersini gösterdi, PR 10 5. inceleme E1). Yön, kutuya yazmadan önce çevrilir; `dersler.js`'teki `yon()` sonucu denetler,
  tutmazsa çekim durur. Uygulamada telefonda aynısı olur mu denenmedi.
- Ekranda görünen ve betiğin yazdığı her metin (şablon adı, örnek dosya adı) dil başına `araclar/video/yazilar.js`'te; seçiciler Türkçe
  düğme adına bağlanmaz (TECRUBE:49). Çekim, arayüz istenen dilde değilse durur (`README.md:57`): yanlış dilde video çıkabilirdi.
- `HEDEF` isteğe bağlıdır: verilmezse videolar doğrudan sitenin klasörüne yazılır (`README.md:58`). Önerilen yol `HEDEF=<klasör>` ile ayrı yere yazmak, `sina.js` ve göz denetiminden (`işaretli.json`) sonra siteye kopyalamaktır (`README.md:59`, `:68-71`).
- Kapak videodan oranla alınır: varsayılan 0,9, derse göre `ZAMAN` tablosu, webp (`araclar/video/afis.js:10-31`, `README.md:73-75`).
- Fotoğraf derslerindeki `ornek/plaka.jpg` ve `profil.jpg` Gemini ile üretildi (~0,044 $ her biri); arayüz ve sonuç gerçek kayıt
  (`README.md:78`; hafıza `scarpello-site`).
- Tuzaklar: uzun kayıtta tek ffmpeg süzgecinde çok dallı kesim SIGKILL yedi, `bitir()` parça parça işler (hafıza `scarpello-site`,
  1 Aralık 16:53). Hintçe ve Çince yazı 150-200 px kare tablosunda okunmaz, tam boy kırpılmış kareye ya da DOM taramasına bakılır
  (TECRUBE:56). `/mnt/project-files`'a kopyalanan mp4 ve webp'nin başına kutu eklenir, dosya md5'i değişir; karşılaştırma
  `ffmpeg -f md5` ile (TECRUBE:55). Bulutta ders başına 10 sn - 2 dk; Bash ön planda 10 dk sınırı var, dersler parça parça verilir (TECRUBE:54).
- Fırça videoları Şerif'in özel önemi: "bizi sıradan CAD programlarından ayıran yegâne özellikler"; yakın plan, önce / sonra belli; çekimden
  önce Şerif'e haber verilir ("başla" olmadan çekim yok) (hafıza `scarpello-site`, 1 Aralık 15:56, 17:44).

## Tanıtım videoları (ana sayfa)

Dört senaryo ve sloganları (Şerif, 1 Aralık 2026; `/mnt/project-files/site/tanitim/video-plan.md` §1): 1 iç mimar ve biblo "Estetiğin eksik
parçasını tamamlar", 2 anne-çocuk ve kırık dinozor "Eğlencenin eksik parçası", 3 arabada telefon tutacağı "Sürüş keyfinin eksik parçası",
4 usta-çırak ve teknik resim "Çalışma hayatının eksik parçası". Slogan kararlıdır, Şerif'e yeniden sorulmaz; bulamayıp aday sormak hataydı
(`RAPOR-tutacak-videosu.md:21`). Süre 90 sn sembolik, gereken sahne uzun olur (Şerif iki kez söyledi). Yalnız 3. video (tutacak) bitti.

**Hat (Şerif, 5 Aralık 14:28; hafıza `telefon-tutacagi`):** çekim listesi → karakter ve ortam kartı (Gemini, Şerif seçer) → foto roman
kareleri (Şerif seçer) → uygulama kayıtları (web derlemesi, betik, 4 dil) → kareden klip (Replicate, fiyat önce sorulur, tek sahne denemesi)
→ ffmpeg kurgu + kodla kapanış kartı (dil başına) → müzik → site.

**Klip üretimi (tutacak videosu kararları):**
- Her klipten önce başlangıç karesi, bitiş karesi ve komut Şerif'e gösterilir, onaydan sonra üretilir (Şerif 15:15; TECRUBE:6). Komut yalnız
  İngilizce, kod bloğunda değil düz yazı; Türkçesi gerekmez (Şerif 5 Aralık 18:13, 18:16; hafıza `video-uretimi-tecrube` 1).
- Her klibe ayrıntılı sahne komutu: hikâyesiz komutla çıkan Kling klibine Şerif "1 dolar çöp, sana güvenmenin maliyeti" dedi (hafıza
  `telefon-tutacagi`; TECRUBE:7).
- Video modeli yalnız Wan 2.2 i2v fast (başlangıç + bitiş karesi), ~0,11 $/klip (TECRUBE:8, :15). Kling, Veo denendi; Seedance son kareyle
  iki kez "task_type" hatası verdi, Şerif bırakmayı seçti (hafıza `telefon-tutacagi`; TECRUBE:16).
- Sonraki klibin başlangıç karesi önceki klibin son karesinden alınır, o klibin sonu kesilmez (Şerif; RAP:17). Süreklilik: telefon 01'de
  yolcu tarafında yere düştü; kumpas 04'te araçta kaldı, masada yok; videoda açılacak arka kapı başta kapalı (TECRUBE:24).
- Wan tek klipte 2-3 işten fazlasını yapamaz: 8 işli 04'ü Şerif tek klip istedi, tutmadı; ara karelerle üçe bölünce tuttu (hafıza
  `telefon-tutacagi`; TECRUBE:22). Son 1 sn çoğu zaman bozuk, kesmek kurtarır (04a, 04c; TECRUBE:28). Klip saniyede 4 kareyle incelenir;
  1 sn arayla bakınca yanlış değerlendirildi (TECRUBE:29).
- Uygulama ekranı hiçbir zaman üretilmez. 06 yöntemi (Şerif onayı 16:56): ekranı kameraya dönük olmayan Wan klibi + sert geçişle kodla
  çizilmiş telefon çerçevesinde, yeşil zeminde gerçek uygulama kaydı (TECRUBE:32; `video-plan.md` §3.6).
- Adaylar etiketli sunulur, seçimi Şerif yapar: sürücü kartı A1/A2 (A1 seçildi), 08 bitiş karesi A/B (A seçildi) (hafıza `telefon-tutacagi`).
- Betikler kalıcı: `3-tutacak/bitis/kare.py` (referanslı kare), `bitis/iki.py` (başlangıç + bitiş klibi; 429'da bekleyip yeniden dener),
  komutlar `klipler/p*.txt` (hafıza `telefon-tutacagi`).

**Bütçe:** video üretim fiyatı önce çıkarılır, bütçe sorulur, tek sahneyle denenir (Şerif'e söylenen, 1 Aralık 19:20 ve 19:33; hafıza
`scarpello-site`). Her üretimden sonra harcama yazılır, ör. "Replicate ~7,9 $ / 10 $" (hafıza `telefon-tutacagi`). Tavan Gemini ve Replicate
için ayrı ayrı 10 $ (Şerif 5 Aralık 17:06; TECRUBE:9). Toplam harcama hafızadaki rakamdır: Gemini ~5,8 $, Replicate ~7,4 $
(Şerif 10 Aralık 2026'da doğru dedi, K6). RAP:34'teki tutacak videosu toplamı (Gemini ~6,25 $, Replicate ~8,2 $) bununla uyuşmuyor; kullanılmaz. İş parçacığı başına 96 ek sınırı var (TECRUBE:35).

**Kurgu (`/mnt/project-files/site/tanitim/3-tutacak/kurgu/`):**
- `dil.sh <dil>` bütün hattı kurar: uygulama bölümü → `kurgu.py` → müzik karışımı (RAP:12).
- Uygulama kaydı 0-40 sn 4x, kalanı 30x hızlandırılır; 61x çok hızlı bulundu, 30x'i Şerif onayladı (`dil.sh:6`, RAP:24; Şerif 5 Aralık 20:14).
- Grup içi sert kesme, mekân değişiminde 0,5-1 sn `xfade` çözülme (02→04 0,5; 04→06 0,6; 08→09 0,6; 11→kart 1,0), başta 0,5 sn, sonda
  0,8 sn karartma (`kurgu.py:8`, `:18-19`).
- Klipler ve kayıt 1280×720, 24 fps, `yuv420p` (`kurgu.py:14`; RAP:5). İlk MP4'ler High 4:4:4 / `yuv444p` çıktı, telefonda ve Firefox'ta
  oynamayabileceği için engel sayıldı, `yuv420p`'ye çevrildi (`/mnt/project-files/site/ana-sayfa/inceleme-pr1.md:10-14`, `:44`; Şerif 6 Aralık A).
- Son dosya: H.264 High, level 3.1, `yuv420p`, AAC 44,1 kHz, `moov` başta, ~91 sn, ~19 MB (ffprobe `docs/video/tanitim/tutacak-tr.mp4`,
  10 Aralık 2026). Şerif: yeniden sıkıştırma yok, 19 MB sorun değil, yalnız kayıpsız faststart (`plan-ana-sayfa.md:30`, S5).
- 20 Aralık 2026 (PR 10): uygulama bölümü yeniden kurulunca `xfade`/`fade` çıktısı yine `yuv444p` ve `moov` sonda çıktı; `kurgu.py`'ye son
  `format=yuv420p` + `-pix_fmt yuv420p -profile:v high`, `dil.sh`'ye `-map_metadata -1 -movflags +faststart` eklendi (proje dosyalarında).

**Kapanış kartı:** slogan videoya gömülür, yapay zekâya yaptırılmaz; kart kodla, kendi yazı tipimizle: amblem + "Scarpello STL Atelier" +
slogan; montajda yalnız efekt; dil başına ayrı kart (Şerif 1 Aralık 19:37; hafıza `scarpello-site`; `video-plan.md` §1). Efektli kart
`kurgu/kart-efekt.html` (amblem kıvılcımla iner, ad oyulur gibi açılır, mm cetvel çizilir, slogan kelime kelime belirir, parıltı) ve
`kare-kayit.js` ile Web Animations duraklatılıp 24 fps kare kare çekilir (`kare-kayit.js:6-7`; RAP:14). HI/ZH slogan çevirileri yapanın
kendi çevirisi, geri bildirimle denetlenir (RAP:27-31).

**Müzik ve ses:**
- Müzik Replicate ile üretilir (Şerif "sorun olmaz", harcama bildirilir): Stable Audio 2.5, 0,20 $/dosya, süre videoya göre (91 sn video
  için 91 sn; `muzik/muzik.py`, hafıza `telefon-tutacagi`).
- Ham çıktı tepe +0,35 dBFS, 220 kırpık örnek (65-83 sn) ve dört tıkla geldi; Şerif "cızırtı var" dedi. Onarım: volume -3dB, `adeclip`,
  `adeclick=t=1` iki tur, lowpass 15k; karıştırmadan önce |x|>0,99 ve örnekler arası sıçrama ölçülür (RAP:20; hafıza `telefon-tutacagi`).
- Karışım (Şerif onaylı, 5 Aralık 21:10): `loudnorm=I=-16:TP=-2:LRA=11`, `aresample=44100`, `alimiter` ile `level=0` (varsayılan `level=1`
  sesi şişirir), AAC 192k, başta 1 sn açılma, sonda 3,5 sn kısılma (`dil.sh:10-11`; RAP:20; hafıza `video-uretimi-tecrube` 9).

**Ana sayfadaki yeri (Şerif 6 Aralık 12:54; `plan-ana-sayfa.md:25-31`):** 90 sn'nin tamamı; dokununca müzikle başlar (`preload="none"`);
yapılmamış 3 video görünmez; Pro araç varsa etiketlenir. Liste `build.mjs` `TANITIM` (`build.mjs:45-49`). Kapak: dile özel sloganlı
kapanış kartının videonun bitiminden 1 sn önceki karesi (`kaynak/gorsel/tanitim/<ad>-<dil>.webp`, yoksa `<ad>.webp`; `build.mjs:149-150`);
ilk aday animasyonun yarısında kalmış kareydi, Şerif uyardı (Şerif 6 Aralık 13:34; `inceleme-pr1.md:48`). Oynat düğmesi sağ altta.
`video-plan.md` §4b'deki öneriler onay değildir (Şerif 6 Aralık 12:43).

## Görsel ve amblem

- Amblem: kodla çizilmiş A-E, Gemini F-M, Recraft (Replicate `recraft-ai/recraft-v4-svg`) N-U, U1/U2 (U + elle keski), V1-V4; Şerif V3'ü seçti
  (30 Kasım 2026 19:32). Adaylar `/mnt/project-files/site/amblem-adaylari/`, temizlenmiş set `/mnt/project-files/site/amblem/` (hafıza
  `scarpello-site`). Renkler: yeşil #12211c, fildişi #efebdd, pirinç #b8975a.
- Türev seti (amblem kararı 19:32): zeminli, koyu zemin için, açık zemin için, tek renk (`currentColor`), Android ön katman 432 (güvenli alan
  paylı) ve tek renk katman, Play 512, favicon 32/48, ikon 192, apple-touch 180. Play simgesi 24 bit çıkmıştı, 32 bit kopyası kullanıldı
  (`stl-atolyesi` becerisinin `yayin.md`'si).
- "Yalnız Gemini" kararı Mergen eğitim görselleri içindi; amblemde Replicate kullanıldı (Şerif, 30 Kasım 18:40; hafıza `scarpello-site`).
- c2pa `<metadata>` bloğu (Şerif, 20 Aralık 2026, "öneriler kabul"): yalnız Anthropic'in dosya imzası silinir (bloğun içinde "Anthropic, PBC"
  ve "Claude provided this file" geçer; proje klasörüne yazılan dosyaya kendiliğinden eklenir, 2 eşleşme). Recraft'ın koyduğu işaret (meta
  veri, filigran, köken bilgisi) silinmez ve değiştirilmez: Recraft Geliştirici Şartları §6.4 (20 Ekim 2026). Bloğun sahibi silmeden önce
  çözülerek okunur (base64 → `strings`). Ham Recraft çıktısı da saklanır. Depodaki `kaynak/gorsel/amblem.svg` ve `amblem-zeminli.svg`
  (~4,9 KB) temiz (0). Denetim depoya giren kopyada yapılır.
- Recraft ticari kullanım şartı DOĞRULANDI (20 Aralık 2026; Replicate model sayfası, Replicate şartları §5.1, Recraft Geliştirici Şartları
  §6.2): ücretli API ile üretilen görselin hakları bize geçer (Recraft telif hakkını "varsa" devreder; yapay zekâ çıktısının telifle
  korunup korunmadığı doğrulanmadı), ticari kullanılabilir. Şart: Recraft görselleri hiçbir yapay zekâ modelini (Mergen dahil) eğitmekte
  kullanılmaz. Doğrulanmadı: amblemin tescil benzerliği; işe yazılırken "doğrulanmadı" denir.
- Üretilen resim doğrudan ikon olmaz; seçilirse SVG olarak yeniden çizilir ya da vektör çıktı temizlenir (hafıza `scarpello-site` 18:36).

## Uygulamayla yapılan modeller (Kolezyum biblosu, telefon tutacağı)

- Videolardaki nesneler uygulamanın kendisiyle (web derlemesi, Playwright betiği) kurulur; üretilmiş görüntüyle taklit edilmez. Hazır bir
  STL'yi yontuyormuş gibi göstermek yok (Şerif 1 Aralık 19:31; hafıza `scarpello-site`).
- Kolezyum (1. senaryodaki biblo; panter yerine, Şerif 4 Aralık: "canlı figür yoruma açık, mimari kesin"): `/mnt/project-files/site/kolezyum/`
  (kolezyum-son.stl, 697 bin üçgen; 245 mm'lik kopya; betikler kur.js, b1-b3.js, k1.js). Yöntem ve tuzaklar: 32 kemer = kesiciyi kopyala +
  Z'de döndür, çoklu seçimde ikiye katla; aynı adlı katmanlar `aria-label` ile seçilemez, `.kutucuk` sırasıyla seçilir; fırça boyu seçili
  parçanın köşegenine oranlı, büyük parçada küçük iz için önce Kes ile böl, fırçala, Birleştir; Yassılt büyük gergin üçgen yapar (hafıza
  `kolezyum-biblo`). Türkçe adım listesi istenmedi.
- Telefon tutacağı: `/mnt/project-files/site/tutacak/` (t4.js, tutacak-deneme3.stl, 45 × 60 × 62 mm); ölçüler temsili (Şerif 14:28 "temsili
  kalsın"). Tuzak: çizgiyi kapatan dokunuş köşe eklemez; başlangıç noktası 5,5 mm içinde başka köşe olmayan yerden seçilip sonda ona
  dokunulur (hafıza `telefon-tutacagi`).
- Dağıtım: bu modeller APK'ya girmez, sitede indirilebilir içerik olur (Şerif 5 Aralık; hafıza `kolezyum-biblo`, `yayin-kararlari`).
  Paylaşılan ya da hazır dosyayı (STL, görsel) dağıtmadan önce lisansı sorulur; "lisans zamanı gelince sorulacak" (hafıza `kolezyum-biblo`).

## Denetim

- Her değişiklikten sonra: taşma 360, 390, 768 px (ana sayfada 1440 de), kırık bağlantı, konsol hatası, dış istek 0
  (`/mnt/project-files/site/ana-sayfa/inceleme-pr1.md:30`, `inceleme-pr5.md:35`). Tablette ve Safari'de denenmedi (hafıza `scarpello-site`).
- Video dosyasında `ffprobe` ile profil, `pix_fmt`, boyut, fps, ses örnekleme; `moov` başta. Telefonda oynatma denenmediyse "denenmedi" yazılır.

## Kaynak

- Depo dosyaları (10 Aralık 2026, `main` 322478a): `README.md`, `build.mjs`, `kaynak/stil.css`, `araclar/video/*.js`.
- `/mnt/project-files/site/`: `tanitim/TECRUBE-video-uretimi.md` (TECRUBE), `tanitim/3-tutacak/RAPOR-tutacak-videosu.md` (RAP),
  `tanitim/video-plan.md`, `tanitim/3-tutacak/kurgu/` (`dil.sh`, `kurgu.py`, `kare-kayit.js`), `muzik/muzik.py`, `bitis/`, `klipler/`,
  `ana-sayfa/` (`plan-ana-sayfa.md`, `inceleme-pr1.md` … `inceleme-pr5.md`), `amblem/`, `amblem-adaylari/`, `kolezyum/`, `tutacak/`.
- Proje hafızası (memory_read, `/channel_private/<ad>.md`): `site-ve-video`, `scarpello-site`, `video-uretimi-tecrube`, `telefon-tutacagi`,
  `kolezyum-biblo`, `magaza-girisi`, `yayin-kararlari`, `yayin-gecmisi`.
