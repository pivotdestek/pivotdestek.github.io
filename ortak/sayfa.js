// Menü ve sınava kalan gün. Kalan gün Türkiye takvimine göre.
(function () {
  var menu = document.getElementById("menu"), dugme = document.getElementById("menu-dugme");
  if (menu && dugme) {
    dugme.addEventListener("click", function () { dugme.setAttribute("aria-expanded", menu.classList.toggle("acik") ? "true" : "false"); });
    document.addEventListener("click", function (e) { if (!e.target.closest("#menu") && !e.target.closest("#menu-dugme")) { menu.classList.remove("acik"); dugme.setAttribute("aria-expanded", "false"); } });
  }
  var gunNo = function (t) { var p = t.split("-"); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5); };
  // Türkiye yıl boyu UTC+3.
  var bugun = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10), kutular = document.querySelectorAll(".sayac");
  for (var i = 0; i < kutular.length; i++) {
    var k = gunNo(kutular[i].getAttribute("data-tarih")) - gunNo(bugun), g = kutular[i].querySelector(".sayac-gun"), alt = kutular[i].querySelector(".sayac-alt");
    if (k > 0) { kutular[i].classList.add("hazir"); g.innerHTML = "<b>" + k + "</b>gün"; var h = Math.floor(k / 7), a = k % 7; if (h) alt.textContent += " · " + h + " hafta" + (a ? " " + a + " gün" : ""); }
    else g.innerHTML = k === 0 ? "<b>Bugün. Başarılar!</b>" : "<b>Bu sınav yapıldı.</b>";
  }
})();
