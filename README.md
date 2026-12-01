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
| `kaynak/yazi/` | Yazı tipleri (Marcellus, Instrument Sans) ve lisansları (SIL OFL 1.1). |
| `kaynak/video/` | Ders videoları: `<ders-adı>.mp4` (ör. `measure-radius.mp4`). Dosya varsa ders sayfasında oynatıcı çıkar. |
| `build.mjs` | Sayfaları üretir. Sayfa listesi, ders sırası ve dil sırası bu dosyanın başındadır. |
| `docs/` | Üretilen site. **Elle düzenlenmez**; her üretimde silinip yeniden yazılır. |

## Siteyi yeniden üretmek

Yalnız Node gerekir, kurulacak paket yoktur. Depo klasöründe:

```
node build.mjs
```

Sonra `kaynak/` ile birlikte `docs/` de depoya gönderilir.

## Adresler

İngilizce kökte durur (`/`, `/features/`, `/guide/`, `/pricing/`, `/atelier/`, `/privacy/`); öbür diller kendi klasöründedir (`/tr/…`).
Dersler `/guide/<ders-adı>/` adresindedir. Mağazalara verilecek gizlilik politikası adresi: `https://scarpello.dev/privacy/`.

## Yeni dil eklemek

`kaynak/diller/` içine `hi.json` ya da `zh-hans.json` konur (`en.json` ile aynı anahtarlar). `build.mjs` dosyayı görünce o dilin
sayfalarını üretir ve dil seçiciye ekler. Hintçe ve Çince metinler yayından önce anadili olan birine denetletilir.

## Yeni ders eklemek

1. `build.mjs` içindeki `DERSLER` listesine satır eklenir (adres adı, grup, görsel).
2. Her dil dosyasında `dersler` altına aynı adla ders adı ve adımlar yazılır.
3. Video varsa `kaynak/video/<ders-adı>.mp4` olarak konur (kısa, sessiz ekran kaydı; anlatım yazılı adımlardadır).

## Alan adı

`docs/CNAME` dosyası `scarpello.dev` yazar (üretimde kendiliğinden oluşur). DNS kayıtları alan adının alındığı panelden girilir.
