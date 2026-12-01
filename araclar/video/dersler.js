// Her ders, sitedeki yazılı adımların aynısını uygulamada oynatır. A: ortak.js'teki yardımcılar.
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
    await A.yaz('#tgAd', 'Kutu profil');
    await A.yaz('#tgMalzeme', 'Alüminyum');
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
};
