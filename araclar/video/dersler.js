// Her ders, sitedeki yazılı adımların aynısını uygulamada oynatır. A: ortak.js'teki yardımcılar.
// Fırça derslerinin kayıt dışı hazırlığı: örnek küre, iki parmakla yaklaştırma; hazir verilirse fırça aracına girilir (sik: önce sıklaştır).
async function fircaOrnek(A, hazir, sik = true, onden = false) {
  await A.p.tap('#btnOrnek'); await A.hazir();
  // onden: kamera Z çevresinde döndürülüp önden bakılır; X ekranda yatay olur, simetri düzlemi (X = 0) ekranın ortasında dik durur.
  if (onden) await A.surukle(200, 600, 280, 600, 400);
  await A.ikiParmak([170, 380], [150, 360], [230, 440], [250, 460], 600); // ~1,6 kat
  if (hazir !== undefined) await A.fircaHazirla(hazir && sik);
}

module.exports = {
  'measure-radius': async (A) => {
    await A.yukle('flans', 'flans.stl');
    await A.dugme('#btnSigdir'); // hazırlık (kayda girmez)
    await A.basla();
    await A.dugme('[data-mod=olc]');
    await A.dugme('[data-olc-tur=yaricap]');
    const a = (-55 * Math.PI) / 180;
    await A.nokta(15 * Math.cos(a), 15 * Math.sin(a), 24); // göbeğin dış ağzı: R 15
    await A.bekle(900);
    await A.nokta(8 * Math.cos(a), 8 * Math.sin(a), 24); // iç ağız: R 8
    await A.say(2, 'yarıçap');
    await A.bekle(600);
  },
  'open-stl': async (A) => {
    await A.basla();
    await A.bekle(500);
    await A.dosyaSec('#btnAcBuyuk', 'flans', 'flans.stl');
    await A.bekle(1500);
    // Üst şeritteki X, Y, Z ölçüleri: yalnız göstermek için kısa bir dönüş.
    await A.surukle(120, 420, 250, 380, 1100);
    await A.bekle(600);
  },
  'navigate': async (A) => {
    await A.yukle('flans', 'flans.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.surukle(110, 430, 290, 380, 1400); // tek parmak: döndür
    await A.ikiParmak([185, 405], [165, 380], [225, 445], [245, 470], 1100); // iki parmak: yaklaştır
    await A.ikiParmak([150, 380], [190, 330], [260, 480], [300, 430], 1000); // iki parmak: kaydır
    await A.dugme('#btnSigdir');
    await A.dugme('#btnAyar');
    await A.dugme('[data-tema-sec="B"]');
    await A.bekle(700);
    await A.dugme('[data-tema-sec="A"]');
    await A.dokun(60, 700); // kutunun dışına dokun: kapanır
  },
  'measure-angle': async (A) => {
    await A.yukle('destek', 'destek.stl');
    await A.dugme('#btnSigdir');
    await A.surukle(260, 400, 140, 430, 300); // hazırlık: eğik yüz görünsün
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=olc]');
    await A.dugme('[data-olc-tur=aci]');
    await A.nokta(60, 10, 30); await A.nokta(25, 10, 30); await A.nokta(10, 40, 30); // açı ortadaki noktada
    await A.bekle(1100);
    await A.dugme('[data-olc-tur=yuzAci]');
    await A.nokta(47, 10, 9); await A.nokta(19, 22, 9); // üst yüz ve eğik yüz
    await A.say(2, 'yüz açısı');
    await A.bekle(900);
  },
  'measure-section': async (A) => {
    await A.yukle('flans', 'flans.stl');
    await A.dugme('#btnSigdir');
    await A.dugme('[data-mod=olc]');
    await A.basla();
    await A.dugme('#btnKesit');
    await A.dugme('[data-kesit-eksen="0"]');
    await A.ikiParmak([180, 250], [130, 190], [230, 300], [290, 370], 1000); // yaklaştır: duvar büyüsün
    await A.dugme('[data-olc-tur=serbest]');
    await A.nokta(0, 8.3, 16); await A.nokta(0, 14.6, 16); // göbek duvarının iki kenarı: 7,00
    await A.say(1, 'kesitten ölçü');
    await A.bekle(1300);
    await A.dugme('#btnKesitKapat');
  },
  'part-from-profile': async (A) => {
    await A.basla();
    await A.dugme('#btnOlcuBuyuk');
    await A.dugme('[data-aile=kutu]');
    await A.dugme('[data-kose=keskin]');
    await A.yaz('[data-olcu="A"]', 40);
    await A.yaz('[data-olcu="B"]', 30);
    await A.yaz('[data-olcu="E"]', 2); // iç ölçüler kuraldan hesaplanır
    await A.bekle(600);
    await A.yaz('#sbBoy', 120);
    await A.dugme('[data-durus=yatik]');
    await A.dugme('#sbOlustur');
    await A.hazir();
    await A.bekle(900);
    await A.surukle(270, 430, 130, 400, 1200);
  },
  'technical-view': async (A) => {
    // Hazırlık (kayda girmez): 40 × 30 × 2 kutu profil, boy 120, yatık.
    const p = A.p;
    await p.tap('#btnOlcuBuyuk'); await p.tap('[data-aile=kutu]'); await p.tap('[data-kose=keskin]');
    for (const [h, v] of [['A', 40], ['B', 30], ['E', 2]]) { await p.fill(`[data-olcu="${h}"]`, String(v)); await p.dispatchEvent(`[data-olcu="${h}"]`, 'change'); }
    await p.fill('#sbBoy', '120'); await p.dispatchEvent('#sbBoy', 'change'); await p.tap('[data-durus=yatik]'); await p.tap('#sbOlustur');
    await A.hazir(); await A.bekle(600);
    await A.dugme('[data-mod=olc]');
    await A.basla();
    await A.dugme('#btnTeknik');
    await A.hazir(); await A.bekle(1500);
    await A.dugme('[data-tg-arac="kenar"]');
    await A.dokun(185, 342); // üst görünüşün sağ kenarı: boyu ölçülür
    await A.bekle(900);
    await A.dugme('#tgBilgi');
    await A.yaz('#tgAd', A.metin('tgAd'));
    await A.yaz('#tgMalzeme', A.metin('tgMalzeme'));
    await A.dugme('#tgBilgiTamam');
    await A.bekle(900);
    await A.dugme('#tgKaydet');
    await A.dugme('#tgPng');
    await A.bekle(900);
  },
  'photo-schematic': async (A) => {
    await A.basla();
    await A.dugme('#btnFotoBuyuk');
    await A.fotoSec('#fsSec', require('path').join(__dirname, 'ornek', 'plaka.jpg'));
    await A.dugme('[data-fs-arac="cokgen"]');
    for (const [x, y] of [[157, 191], [283, 190], [286, 414], [115, 416], [115, 232], [157, 191]]) await A.dokun(x, y); // köşeler; ilk noktada kapanır
    await A.dugme('[data-fs-yeni="delik"]');
    await A.dugme('[data-fs-arac="daire"]');
    await A.surukle(200, 302, 223, 302, 900); // ortadan kenara
    await A.dugme('#fsOlcuSec');
    await A.dokun(200, 415); // kumpasla ölçülen kenar: alt kenar
    await A.yaz('#fsMm', 60);
    await A.dugme('#fsAktar');
    await A.bekle(2200);
  },
  // ---------- Free: yeni dersler ----------
  'measure-distance': async (A) => {
    await A.yukle('destek', 'destek.stl');
    await A.dugme('#btnSigdir');
    await A.surukle(260, 400, 140, 430, 300); await A.dugme('#btnSigdir'); // hazırlık
    await A.basla();
    await A.dugme('[data-mod=olc]');
    await A.dugme('[data-olc-tur=serbest]');
    await A.nokta(0, 40, 30); await A.nokta(60, 10, 30); // iki köşe
    await A.say(1, 'mesafe');
    await A.bekle(900);
    await A.dugme('[data-olc-tur=x]'); // yalnız X farkı
    await A.bekle(700);
    await A.dugme('[data-olc-tur=y]'); // yalnız Y farkı
    await A.bekle(900);
  },
  'resize': async (A) => {
    await A.yukle('flans', 'flans.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=boyut]');
    await A.dugme('#oranKoru'); // oranı koru: açık
    await A.yaz('#girX', 105); // öbür ölçüler de aynı oranda büyür
    await A.bekle(900);
    await A.dugme('#oranKoru'); // kapalı
    await A.yaz('#girZ', 24); // yalnız yükseklik
    await A.bekle(600);
    await A.dugme('#btnSigdir');
    await A.bekle(500);
  },
  'move-rotate': async (A) => {
    await A.yukle('flans', 'flans.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=boyut]');
    const o = await A.D('ekran', 0, 0, 12);
    await A.surukle(o.x, o.y, o.x + 70, o.y + 40, 1100); // gövdesinden sürükle: tabla üstünde taşınır
    await A.dugme('[data-don="0"]'); // X 90°
    await A.bekle(600);
    await A.yaz('#girKZ', 20); // yukarı kaldır
    await A.dugme('#btnOturt'); // tablaya oturur
    await A.bekle(700);
    await A.dugme('[data-don-eksen="2"]');
    await A.yaz('#girAci', 30);
    await A.dugme('#btnDondur');
    await A.bekle(800);
  },
  'align-mirror': async (A) => {
    await A.yukle('kutu', 'kutu.stl');
    await A.katman('destek', 'destek.stl');
    await A.dugme('[data-mod=boyut]');
    const o = await A.D('ekran', 30, 20, 15);
    await A.surukle(o.x, o.y, o.x + 75, o.y - 35, 300); // hazırlık: silindir kenara
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('#btnHizala');
    await A.dugme('[data-hiz-ref="1"]'); // referans: kutu
    await A.dugme('[data-hiz-eksen="0"][data-hiz="orta"]');
    await A.dugme('[data-hiz-eksen="1"][data-hiz="orta"]');
    await A.dugme('[data-hiz-eksen="2"][data-hiz="sonra"]'); // kutunun üstüne daya
    await A.bekle(800);
    await A.dugme('#btnHizalaKapat');
    await A.dugme('#btnAyna');
    await A.bekle(900);
  },
  'layers': async (A) => {
    await A.yukle('flans', 'flans.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=katman]');
    await A.dugme('#btnKatEkle');
    await A.dugme('#btnEkleHazir');
    await A.dugme('[data-sekil="silindir"]');
    await A.bekle(500);
    await A.dugme('#btnOlustur');
    await A.hazir(); await A.bekle(900);
    await A.dugme('[data-mod=katman]'); // ekleme Boyut sekmesine geçirir; listeye dön
    await A.dugme('#katmanListe .katSatir:first-child .goz'); // ilk katmanı gizle (göz düğmesi; dile bağlı yazıyla seçilmez)
    await A.bekle(800);
    await A.dugme('#katmanListe .katSatir:first-child .goz'); // yeniden göster
    await A.bekle(500);
    await A.dugme('#btnKatKopya');
    await A.bekle(900);
  },
  'save': async (A) => {
    await A.yukle('flans', 'flans.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('#btnKaydet');
    await A.bekle(900);
    await A.dugme('#btnKaydetHepsi'); // STL
    await A.hazir(); await A.bekle(1200);
    await A.dugme('#btnKaydet');
    await A.dugme('#btnKaydetTasarim'); // tasarım dosyası (.stlat)
    await A.hazir(); await A.bekle(1200);
  },
  // ---------- Pro: ölçüsüz fırçalar ----------
  // ---------- Pro: serbest fırçalar (5 ders; her fırça ve ters yönü gösterilir) ----------
  // Ortak hazırlık kayda girmez: örnek küre (⌀ 40) açılır, iki parmakla yaklaştırılır (yakın plan, önce/sonra belli olsun).
  // Açık fırça hataları görüntüye girmez (SURUM-HATALARI 8-10): küre küçük ve sık; Oy ince kenara, Yassılt kesilmiş düz yüze sürülmez.
  'brush-raise': async (A) => {
    await fircaOrnek(A);
    await A.basla();
    await A.dugme('#btnAyar');
    await A.dugme('#serbestAc'); // Serbest şekillendirme (deneysel)
    await A.bekle(600);
    await A.dokun(30, 780); // kutunun dışı: kapanır
    await A.dugme('[data-mod=yont]');
    await A.dugme('#hucreSerbest');
    await A.dugme('#btnFirca');
    await A.dugme('#btnSik'); // sıklaştır: fırça daha temiz iz bırakır
    await A.hazir(); await A.bekle(700);
    await A.dokun(30, 110);
    await A.kaydirici('#fircaBoy', 18);
    await A.kaydirici('#fircaGuc', 60);
    await A.fircaSur(150, 330, 250, 330, 1500); // Kabart: yüzeyi kabartır
    await A.bekle(800);
    await A.dugme('#btnYon'); // artı / eksi: Oy
    await A.fircaSur(150, 430, 250, 430, 1500); // Oy: yüzeyi oyar
    await A.bekle(800);
    await A.cevirGoster();
  },
  'brush-grab-inflate': async (A) => {
    await fircaOrnek(A, true);
    await A.basla();
    await A.firca('tut'); await A.kaydirici('#fircaBoy', 24);
    await A.fircaSur(200, 175, 200, 105, 1300); // Tut-çek: kürenin üst kenarını tutup dışarı çeker
    await A.bekle(800);
    await A.firca('sisir'); await A.kaydirici('#fircaBoy', 20); await A.kaydirici('#fircaGuc', 30);
    await A.fircaSur(140, 400, 190, 400, 1400); // Şişir: yüzeyi her yönde dışarı şişirir
    await A.bekle(800);
    await A.kaydirici('#fircaGuc', 60); await A.dugme('#btnYon'); // artı / eksi: Söndür
    await A.fircaSur(215, 400, 265, 400, 1400); // Söndür: yüzeyi içeri çeker
    await A.bekle(800);
    await A.cevirGoster();
  },
  'brush-crease-pinch': async (A) => {
    await fircaOrnek(A, true);
    await A.basla();
    // Geren fırçalar (Sırt, Çimdik) yüksek güçte "Yüzey gerildi" deyip darbeyi keser; orta güçte iki geçiş yapılır.
    await A.firca('sirt'); await A.kaydirici('#fircaBoy', 18); await A.kaydirici('#fircaGuc', 55);
    await A.fircaSur(140, 330, 260, 330, 1200); await A.fircaSur(140, 330, 260, 330, 1000); // Sırt: keskin bir hat çıkarır
    await A.bekle(800);
    await A.dugme('#btnYon'); // artı / eksi: Oluk
    await A.fircaSur(140, 440, 260, 440, 1200); await A.fircaSur(140, 440, 260, 440, 1000); // Oluk: keskin bir yiv açar
    await A.bekle(800);
    await A.firca('cimdik'); await A.kaydirici('#fircaBoy', 18); await A.kaydirici('#fircaGuc', 55);
    await A.fircaSur(140, 330, 200, 330, 1000); await A.fircaSur(140, 330, 200, 330, 900); // Çimdik: hattın yarısını sıkıştırıp keskinleştirir
    await A.bekle(800);
    await A.dugme('#btnYon'); // artı / eksi: Yay
    await A.fircaSur(200, 440, 260, 440, 1000); await A.fircaSur(200, 440, 260, 440, 900); // Yay: yivin yarısını açıp yumuşatır
    await A.bekle(800);
    await A.cevirGoster();
  },
  'brush-flatten-fill': async (A) => {
    await fircaOrnek(A, true);
    // Kayıt dışı hazırlık: Doldur yalnız çukuru, Kazı yalnız tümseği düzler; önce bir tümsek hattı (Kabart) ve bir yiv (Oy) açılır.
    await A.firca('kabart'); await A.kaydirici('#fircaBoy', 18); await A.kaydirici('#fircaGuc', 60);
    await A.fircaSur(130, 330, 270, 330, 600); await A.fircaSur(130, 330, 270, 330, 600);
    await A.dugme('#btnYon');
    await A.fircaSur(130, 440, 270, 440, 600); await A.fircaSur(130, 440, 270, 440, 600);
    await A.dugme('#btnYon');
    await A.basla();
    await A.firca('yassi'); await A.kaydirici('#fircaBoy', 24); await A.kaydirici('#fircaGuc', 90);
    await A.fircaSur(345, 250, 365, 330, 1100); await A.fircaSur(365, 330, 345, 250, 1100); // Yassılt: kenarda düz bir yüz açar
    await A.bekle(800);
    await A.firca('dolgu'); await A.kaydirici('#fircaBoy', 18); await A.kaydirici('#fircaGuc', 90);
    await A.fircaSur(130, 440, 200, 440, 1100); await A.fircaSur(200, 440, 130, 440, 1000); // Doldur: yivin yarısını doldurur
    await A.bekle(800);
    await A.dugme('#btnYon'); // artı / eksi: Kazı
    await A.fircaSur(130, 330, 200, 330, 1100); await A.fircaSur(200, 330, 130, 330, 1000); // Kazı: tümseğin yarısını indirir
    await A.bekle(800);
    await A.firca('duz'); await A.kaydirici('#fircaBoy', 18); await A.kaydirici('#fircaGuc', 90);
    await A.fircaSur(205, 330, 270, 330, 1000); await A.fircaSur(270, 330, 205, 330, 900); // Düzleştir: tümseğin öbür yarısını yumuşatır
    await A.bekle(800);
    await A.cevirGoster();
  },
  'brush-symmetry': async (A) => {
    await fircaOrnek(A, false, true, true);
    await A.kaydirici('#fircaBoy', 16); await A.kaydirici('#fircaGuc', 50);
    await A.basla();
    await A.dugme('#btnSimetri');
    await A.fircaSur(240, 310, 250, 380, 1500); // sağa sür: solda da olur
    await A.bekle(900);
    await A.yaz('#fircaSinir', 1); // derinlik sınırı 1 mm
    await A.fircaSur(235, 430, 245, 470, 1500);
    await A.bekle(800);
    await A.dugme('#btnFirca'); // üçgen sayısı, Sıklaştır ve "Gerekince kendiliğinden sıklaştır" burada
    await A.bekle(1200);
    await A.dugme('#btnSik');
    await A.hazir(); await A.bekle(1200);
    await A.dokun(30, 110);
    await A.cevirGoster();
  },
  // ---------- Pro: ölçüyle düzenleme ----------
  'hole': async (A) => {
    await A.yukle('plaka', 'plaka.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=yont]');
    await A.dugme('#hucreDelik');
    await A.nokta(0, 0, 8); // deliğin içine dokun: çap ve derinlik yazar
    await A.bekle(900);
    await A.yaz('#girCap', 20);
    await A.dugme('#btnCapDegistir');
    await A.hazir(); await A.bekle(1200);
    await A.nokta(0, 0, 8);
    await A.bekle(500);
    await A.dugme('#btnDelikDoldur'); // delik kapanır
    await A.hazir(); await A.bekle(1200);
  },
  'fillet': async (A) => {
    await A.yukle('plaka', 'plaka.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=yont]');
    await A.dugme('#hucreRadyus');
    await A.nokta(25, 0, 8); // keskin kenar
    await A.yaz('#girYaricap', 3);
    await A.dugme('[data-radyus="yuvarlat"]');
    await A.dugme('#btnRadyusUygula');
    await A.hazir(); await A.bekle(1200);
    await A.nokta(0, -25, 8); // başka bir kenar
    await A.yaz('#girYaricap', 2);
    await A.dugme('[data-radyus="pah"]');
    await A.dugme('#btnRadyusUygula');
    await A.hazir(); await A.bekle(1200);
  },
  'push-pull': async (A) => {
    await A.yukle('plaka', 'plaka.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=yont]');
    await A.dugme('#hucreYuzit');
    await A.nokta(15, -25, 4); // yan yüz
    await A.yaz('#girMesafe', 15);
    await A.dugme('[data-yuzit="cek"]');
    await A.dugme('#btnYuzitUygula');
    await A.hazir(); await A.bekle(1200);
    await A.nokta(-15, 15, 8); // üst yüz
    await A.yaz('#girMesafe', 3);
    await A.dugme('[data-yuzit="it"]');
    await A.dugme('#btnYuzitUygula');
    await A.hazir(); await A.bekle(1200);
  },
  'plane-cut': async (A) => {
    await A.yukle('plaka', 'plaka.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=yont]');
    await A.dugme('#hucreKes');
    await A.dugme('[data-kes-eksen="0"]'); // X eksenine dik düzlem
    await A.yaz('#girKes', 15);
    await A.yaz('#girEgim1', 20); // eğim
    await A.dugme('[data-kes-sonuc="ust"]');
    await A.bekle(500);
    await A.dugme('#btnKes');
    await A.hazir(); await A.bekle(1500);
  },
  'boolean': async (A) => {
    await A.yukle('kutu', 'kutu.stl');
    await A.katman('silindir', 'silindir.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=katman]');
    await A.dugme('#katmanListe >> text=' + A.parcaAdi('kutu')); // hedef: kutu (adı çekim dilinde)
    await A.dugme('#btnKatIslem');
    await A.dugme('[data-islem="cikar"]');
    await A.bekle(700);
    await A.dugme('#btnIslemUygula');
    await A.hazir(); await A.bekle(1200);
    await A.dugme('[data-mod=gezin]');
    await A.surukle(170, 380, 230, 395, 1000);
    await A.bekle(500);
  },
  'sketch-to-solid': async (A) => {
    await A.basla();
    await A.dugme('#btnYeniBuyuk'); await A.bekle(500);
    await A.dugme('[data-cs-arac=dik]');
    await A.csSuruk(10, 10, 58, 42, 900);
    await A.yaz('#csAlt input[data-alan=en]', 60);
    await A.yaz('#csAlt input[data-alan=boy]', 40);
    await A.dugme('[data-cs-arac=daire]');
    await A.csSuruk(34, 26, 41, 26, 800); // dörtgenin ortasından
    await A.dugme('[data-cs-dolgu=delik]');
    await A.yaz('#csAlt input[data-alan=cap]', 12);
    await A.yaz('#csDeger', 8);
    await A.dugme('#csKati'); await A.hazir(); await A.bekle(900);
    await A.surukle(270, 430, 150, 400, 1200);
  },
  'sketch-tools': async (A) => {
    await A.basla();
    await A.dugme('#btnYeniBuyuk'); await A.bekle(500);
    await A.dugme('[data-cs-arac=cizgi]');
    for (const [x, y] of [[0, 0], [40, 0], [40, 15], [15, 15], [15, 40], [0, 40], [0, 0]]) await A.csDokun(x, y); // ilk noktada kapanır
    await A.dugme('[data-cs-arac=cokgen]');
    await A.csSuruk(62, 22, 72, 22, 800);
    await A.yaz('#csAlt input[data-alan=cap]', 24);
    await A.dugme('[data-cs-arac=serbest]');
    await A.csYol([[25, 60], [30, 72], [42, 76], [52, 68], [50, 56], [38, 52], [27, 57]], 1600);
    await A.dugme('[data-cs-arac=yazi]');
    await A.csDokun(60, 60);
    await A.yaz('#csAlt [data-alan=metin]', 'M8');
    await A.bekle(800);
    await A.yaz('#csDeger', 5);
    await A.dugme('#csKati'); await A.hazir(); await A.bekle(900);
    await A.surukle(270, 430, 170, 380, 1200);
  },
  'sketch-pattern': async (A) => {
    await A.basla();
    await A.dugme('#btnYeniBuyuk'); await A.bekle(500);
    await A.dugme('[data-cs-arac=daire]');
    await A.csSuruk(35, 35, 60, 35, 900);
    await A.yaz('#csAlt input[data-alan=cap]', 60);
    await A.yaz('#csAlt input[data-alan=x]', 0);
    await A.yaz('#csAlt input[data-alan=y]', 0);
    await A.dugme('#csSigdir'); await A.bekle(500);
    await A.csSuruk(0, 20, 3, 20, 700); // küçük daire
    await A.dugme('[data-cs-dolgu=delik]');
    await A.yaz('#csAlt input[data-alan=cap]', 6);
    await A.dugme('[data-cs-is=dizi]');
    await A.dugme('[data-dizi-tur=dairesel]');
    await A.yaz('[data-dizi=adet]', 6);
    await A.bekle(700);
    await A.dugme('#csDiziUygula'); await A.bekle(900);
    await A.dugme('[data-cs-arac=dik]');
    await A.csSuruk(7, -2, 13, 2, 700);
    await A.dugme('[data-cs-dolgu=delik]');
    await A.dugme('[data-cs-is=ayna]');
    await A.dugme('[data-ayna=kopyaY]'); await A.bekle(900);
    await A.yaz('#csDeger', 5);
    await A.dugme('#csKati'); await A.hazir(); await A.bekle(900);
    await A.surukle(270, 430, 170, 380, 1200);
  },
  'revolve': async (A) => {
    await A.basla();
    await A.dugme('#btnYeniBuyuk'); await A.bekle(500);
    await A.dugme('[data-cs-arac=cizgi]');
    for (const [x, y] of [[0, 0], [25, 0], [25, 5], [8, 5], [8, 30], [14, 40], [0, 40], [0, 0]]) await A.csDokun(x, y); // yarım kesit, Y ekseninin sağında
    await A.dugme('[data-cs-yol=dondur]'); await A.bekle(800);
    await A.yaz('#csDeger', 360);
    await A.dugme('#csKati'); await A.hazir(); await A.bekle(900);
    await A.surukle(270, 430, 170, 370, 1200);
    await A.bekle(400);
  },
  'draw-on-face': async (A) => {
    await A.yukle('kutu', 'kutu.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=yont]');
    await A.dugme('#hucreYuzey');
    await A.nokta(0, 0, 20); await A.bekle(900); // üst yüz
    await A.dugme('[data-cs-arac=daire]');
    await A.csSuruk(20, 15, 25, 15, 800);
    await A.yaz('#csAlt input[data-alan=cap]', 14);
    await A.yaz('#csDeger', 10);
    await A.dugme('#csIt'); await A.hazir(); await A.bekle(1200);
    await A.dugme('#hucreYuzey').catch(() => {});
    await A.nokta(-14, 0, 20); await A.bekle(900);
    await A.dugme('[data-cs-arac=dik]');
    await A.csSuruk(2, 5, 8, 25, 800);
    await A.yaz('#csDeger', 4);
    await A.dugme('#csCek'); await A.hazir(); await A.bekle(1200);
  },
  'face-to-sketch': async (A) => {
    await A.yukle('plaka', 'plaka.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=yont]');
    await A.dugme('#hucreAktar');
    await A.nokta(15, 15, 8); await A.bekle(900);
    await A.dugme('#btnAktarAc'); await A.bekle(1000);
    await A.dugme('[data-cs-arac=sec]');
    await A.csDokun(25, 25); // delik
    await A.yaz('#csAlt input[data-alan=cap]', 24);
    await A.csDokun(5, 5); // dış hat
    await A.yaz('#csAlt input[data-alan=r]', 8);
    await A.bekle(600);
    await A.dugme('#csKati'); await A.hazir(); await A.bekle(1500);
  },
  'template': async (A) => {
    await A.basla();
    await A.dugme('#btnOlcuBuyuk');
    await A.dugme('[data-aile=boru]');
    await A.yaz('[data-olcu="A"]', 32);
    await A.yaz('[data-olcu="C"]', 2);
    await A.yaz('#sbBoy', 200);
    await A.dugme('[data-durus=yatik]');
    await A.dugme('#sbSablon');
    await A.yaz('#sablonAd', A.metin('sablonAd'));
    await A.dugme('#sablonKaydet'); await A.bekle(1200);
    await A.dugme('#sbVazgec'); await A.bekle(500);
    await A.dugme('#sbOnayEvet').catch(() => {});
    await A.bekle(600);
    await A.dugme('#btnKayitlar'); await A.bekle(1200);
    await A.dugme('#kySablonListe li button'); await A.bekle(1500);
  },
  'edit-dimensions': async (A) => {
    await A.dugme('#btnOlcuBuyuk');
    for (const [s, v] of [['[data-olcu="A"]', 40], ['[data-olcu="B"]', 30], ['[data-olcu="E"]', 2], ['#sbBoy', 120]]) {
      if (s === '[data-olcu="A"]') { await A.p.tap('[data-aile=kutu]'); await A.p.tap('[data-kose=keskin]'); }
      await A.p.fill(s, String(v)); await A.p.dispatchEvent(s, 'change');
    }
    await A.p.tap('[data-durus=yatik]'); await A.p.tap('#sbOlustur'); await A.hazir(); await A.bekle(600);
    await A.basla();
    await A.dugme('[data-mod=yont]');
    await A.dugme('#btnOlcuDegis'); await A.bekle(900);
    await A.yaz('[data-olcu="A"]', 60);
    await A.yaz('#sbBoy', 80);
    await A.bekle(600);
    await A.dugme('#sbOlustur'); await A.hazir(); await A.bekle(1500);
  },
  'photo-family': async (A) => {
    const F = (f, ...a) => A.p.evaluate(([f, a]) => window.__dene.fs[f](...a), [f, a]);
    await A.basla();
    await A.dugme('#btnFotoBuyuk');
    await A.fotoSec('#fsSec', require('path').join(__dirname, 'ornek', 'profil.jpg'));
    await A.dugme('[data-fs-yol=aile]');
    await A.dugme('[data-fs-aile=kutu]'); await A.bekle(700);
    // Fotoğraftaki profil (piksel): dış 205..700 × 412..780, iç sağ kenar 668.
    const sol = (await F('ekran', 205, 780)), sag = (await F('ekran', 700, 412)), ic = (await F('ekran', 668, 596));
    const kose = async () => { const k = await F('semaKoseleri'); return { x0: Math.min(...k.map((q) => q.x)), x1: Math.max(...k.map((q) => q.x)), y0: Math.min(...k.map((q) => q.y)), y1: Math.max(...k.map((q) => q.y)) }; };
    const tut = async (h) => (await F('tutamaclar')).harfler.find((q) => q.harf === h);
    let k = await kose();
    await A.surukle((k.x0 + k.x1) / 2, (k.y0 + k.y1) / 2, (k.x0 + k.x1) / 2 + sol.x - k.x0, (k.y0 + k.y1) / 2 + sol.y - k.y1, 1000); // gövdeden taşı: sol alt köşe yerine
    k = await kose(); let t = await tut('A');
    await A.surukle(t.tut.x, t.tut.y, t.tut.x + sag.x - k.x1, t.tut.y, 900);
    k = await kose(); t = await tut('B');
    await A.surukle(t.tut.x, t.tut.y, t.tut.x, t.tut.y + sag.y - k.y0, 900);
    t = await tut('E');
    await A.surukle(t.tut.x, t.tut.y, t.tut.x + ic.x - t.uc.x, t.tut.y, 900);
    k = await kose();
    if (Math.hypot(sol.x - k.x0, sol.y - k.y1) > 3) await A.surukle((k.x0 + k.x1) / 2, (k.y0 + k.y1) / 2, (k.x0 + k.x1) / 2 + sol.x - k.x0, (k.y0 + k.y1) / 2 + sol.y - k.y1, 800);
    await A.bekle(800);
    await A.dugme('#fsAileAktar'); await A.bekle(1500);
    await A.yaz('[data-olcu="A"]', 40);
    await A.yaz('[data-olcu="B"]', 30);
    await A.yaz('[data-olcu="E"]', 3);
    await A.bekle(1200);
  },
  'multi-select': async (A) => {
    await A.yukle('kutu', 'kutu.stl');
    await A.katman('silindir', 'silindir.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('[data-mod=katman]');
    await A.dugme('#btnCoklu');
    await A.dugme('#katmanListe .katSatir:first-child .kutucuk'); // ilk satır kutu; silindir zaten seçili, kutu da eklenir
    await A.bekle(800);
    await A.dugme('[data-mod=boyut]');
    await A.yaz('#girKX', 30);
    await A.bekle(600);
    await A.dugme('[data-don-eksen="2"]').catch(() => {});
    await A.yaz('#girAci', 45);
    await A.dugme('#btnDondur'); await A.hazir(); await A.bekle(1200);
    await A.dugme('#btnSigdir'); await A.bekle(800);
  },
  'repair': async (A) => {
    await A.yukle('acik', 'kap.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.surukle(200, 330, 215, 420, 1000); // üstten bak: açık yüz görünür
    await A.dugme('[data-mod=katman]');
    await A.dugme('#btnKatOnar'); await A.bekle(1800);
    await A.dugme('#btnOnar'); await A.hazir(); await A.bekle(1800);
    await A.dugme('#btnOnarKapat'); await A.bekle(600);
  },
  'inch-to-mm': async (A) => {
    await A.basla();
    await A.dosyaSec('#btnAcBuyuk', 'incKutu', 'parca.stl');
    await A.bekle(1800);
    await A.dugme('#btnIncCevir'); await A.hazir(); await A.bekle(1500);
    await A.dugme('#btnSigdir'); await A.bekle(800);
  },
  'drafts': async (A) => {
    await A.yukle('flans', 'flans.stl');
    await A.dugme('#btnSigdir');
    await A.basla();
    await A.dugme('#btnAnaSayfa'); await A.bekle(1200);
    await A.dugme('#taslakKaydet'); await A.bekle(1500);
    await A.dugme('#btnKayitlar'); await A.bekle(1200);
    await A.dugme('#taslakListe li button'); await A.bekle(1800);
  },
};
