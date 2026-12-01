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
    await A.bekle(600);
  },
};
