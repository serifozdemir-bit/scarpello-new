// Tepedeki cetvel: 10 mm'de bir sayı yazar; sürgü, sayfanın ne kadar kaydırıldığını mm olarak gösterir.
// Betik çalışmazsa cetvelin bölüntüleri yine görünür (CSS ile çizilir); sayfa içeriği betiğe bağlı değildir.
(function () {
  var cetvel = document.querySelector('.cetvel');
  if (!cetvel) return;
  var surgu = cetvel.querySelector('.surgu');
  var mm = 96 / 25.4; // 1 mm kaç CSS pikseli

  function sayilar() {
    var eski = cetvel.querySelectorAll('span');
    for (var i = 0; i < eski.length; i++) cetvel.removeChild(eski[i]);
    for (var n = 10; n * mm < cetvel.clientWidth; n += 10) {
      var s = document.createElement('span');
      s.textContent = n;
      s.style.left = n * mm + 'px';
      cetvel.insertBefore(s, surgu);
    }
  }
  function olc() {
    var en = document.documentElement.scrollHeight - window.innerHeight;
    var y = Math.max(0, window.scrollY);
    var x = en > 0 ? Math.min(1, y / en) * (cetvel.clientWidth - surgu.offsetWidth) : 0;
    surgu.style.transform = 'translateX(' + x + 'px)';
    surgu.textContent = Math.round(y / mm) + ' mm';
  }
  window.addEventListener('scroll', olc, { passive: true });
  window.addEventListener('resize', function () { sayilar(); olc(); });
  sayilar();
  olc();
})();
