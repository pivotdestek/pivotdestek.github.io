// Puan sayfası: kutular ve sonuç. Hesabın kendisi puan-hesabi.js'te (uygulamanın hesabı).
(function () {
  var P = window.DirayzPuan, kok = document.getElementById("hesap"); if (!P || !kok) return;
  var dersler = document.getElementById("dersler"), sonuc = document.getElementById("sonuc"), diploma = document.getElementById("diploma"), yerlesti = document.getElementById("yerlesti");
  var sinav = location.hash === "#lgs" ? "LGS" : "YKS", alan = "SAY", girdi = {};
  function yaz(n) { return String(Math.round(n * 100) / 100).replace(".", ","); }
  function ciz() {
    kok.classList.toggle("lgs-mi", sinav === "LGS");
    kok.querySelectorAll("[data-sinav]").forEach(function (b) { sec(b, b.dataset.sinav === sinav); });
    kok.querySelectorAll("[data-alan]").forEach(function (b) { sec(b, b.dataset.alan === alan); });
    var l = sinav === "LGS" ? [{ baslik: "LGS", dersler: P.lgs }] : P.bolumler(alan);
    dersler.innerHTML = l.map(function (b) {
      return "<h3>" + b.baslik + "<span>Doğru</span><span>Yanlış</span><span>Net</span></h3>" + b.dersler.map(function (d) {
        var g = girdi[d.key] || {};
        return '<div class="ders"><span class="ad">' + d.label + " <small>" + d.total + '</small></span><input inputmode="numeric" autocomplete="off" aria-label="' + d.label + ' doğru" data-k="' + d.key + '" data-t="c" data-n="' + d.total + '" value="' + (g.c || "") + '"><input inputmode="numeric" autocomplete="off" aria-label="' + d.label + ' yanlış" data-k="' + d.key + '" data-t="w" data-n="' + d.total + '" value="' + (g.w || "") + '"><output data-net="' + d.key + '"></output></div>';
      }).join("");
    }).join("");
    hesapla();
  }
  function sec(b, s) { b.classList.toggle("secili", s); b.setAttribute("aria-pressed", s ? "true" : "false"); }
  function hesapla() {
    var bolen = sinav === "LGS" ? 3 : 4, gorunen = {};
    dersler.querySelectorAll("output").forEach(function (o) { var k = o.dataset.net, g = girdi[k] || {}; gorunen[k] = g; o.textContent = g.c || g.w ? yaz((+g.c || 0) - (+g.w || 0) / bolen) : ""; });
    var kart = P.kart(P.hesap(gorunen, diploma.value, yerlesti.checked, sinav) || [], sinav === "LGS" ? null : alan);
    sonuc.innerHTML = kart.length ? kart.map(function (k) { return "<div><span>" + k.ad + (k.ad === "LGS" ? " tahmini puan" : " tahmini yerleştirme") + "</span><strong>" + k.puan + "</strong><span>" + (k.alt || "") + "</span></div>"; }).join("") : "<p>Doğru ve yanlışlarını yaz, tahminin burada çıksın.</p>";
  }
  dersler.addEventListener("input", function (e) {
    var i = e.target, k = i.dataset.k; if (!k) return; var g = girdi[k] || (girdi[k] = {}), t = i.dataset.t;
    var v = P.sinirliGirdi(i.value, +i.dataset.n, t === "c" ? g.w : g.c); g[t] = v; if (i.value !== v) i.value = v; hesapla();
  });
  diploma.addEventListener("input", function () { var v = P.diplomaYazimi(diploma.value); if (v !== diploma.value) diploma.value = v; hesapla(); });
  diploma.addEventListener("blur", function () { diploma.value = P.diplomaNotu(diploma.value); hesapla(); });
  yerlesti.addEventListener("change", hesapla);
  kok.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.dataset.sinav) { sinav = b.dataset.sinav; ciz(); } else if (b.dataset.alan) { alan = b.dataset.alan; ciz(); } else if (b.id === "temizle") { girdi = {}; diploma.value = ""; yerlesti.checked = false; ciz(); } });
  ciz();
})();
