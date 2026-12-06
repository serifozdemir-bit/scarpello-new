// Derslerde elle yazılan metinler, dört dilde. Ders betiği A.metin('ad') ile çekim dilindekini alır.
// Sayılar ve 'M8' gibi evrensel yazılar burada değil, betikte durur.
module.exports = {
  // Kutu profil: terim sözlüğü (/mnt/project-files/dil/terim-sozlugu.md) karşılıkları; HI ve ZH orada da doğrulanmamış.
  tgAd: { tr: 'Kutu profil', en: 'Rectangular hollow section', hi: 'आयताकार खोखला सेक्शन', 'zh-Hans': '矩形管' },
  tgMalzeme: { tr: 'Alüminyum', en: 'Aluminium', hi: 'एल्युमिनियम', 'zh-Hans': '铝' },
  // template dersinde kaydedilen şablonun adı.
  sablonAd: { tr: 'Boru 32', en: 'Tube 32', hi: 'नलिका 32', 'zh-Hans': '圆管 32' }, // boru: terim sözlüğü (HI BIS önerisi, ZH '?')
  // Örnek parça dosya adları (uzantısız): uygulama dosya adını parça adı olarak gösterir (rozet, Katmanlar, bildirim, alt satır).
  // flanş ve silindir terim sözlüğünden (HI BIS 2025 doğrulanmış, ZH '?'); öbürleri benim çevirim, doğrulanmadı.
  'dosya:flans': { tr: 'flans', en: 'flange', hi: 'फ्लैंज', 'zh-Hans': '法兰' },
  'dosya:destek': { tr: 'destek', en: 'bracket', hi: 'ब्रैकेट', 'zh-Hans': '支架' },
  'dosya:kap': { tr: 'kap', en: 'container', hi: 'डिब्बा', 'zh-Hans': '容器' },
  'dosya:kutu': { tr: 'kutu', en: 'box', hi: 'बॉक्स', 'zh-Hans': '盒子' },
  'dosya:parca': { tr: 'parca', en: 'part', hi: 'पुर्ज़ा', 'zh-Hans': '零件' },
  'dosya:plaka': { tr: 'plaka', en: 'plate', hi: 'प्लेट', 'zh-Hans': '板' },
  'dosya:silindir': { tr: 'silindir', en: 'cylinder', hi: 'बेलन', 'zh-Hans': '圆柱体' },
};
