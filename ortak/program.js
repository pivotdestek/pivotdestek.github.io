// Hazır program sayfası: "Uygulamada aç" düğmesi telefona göre uygulamayı açar (Android'de yüklü değilse Google Play'e gider).
(function () {
  var d = document.getElementById("uygulamada"); if (!d) return;
  var kod = "s/p/" + d.getAttribute("data-kod"), ua = navigator.userAgent || "";
  var android = /Android/i.test(ua), ios = !android && (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1));
  if (android) d.href = "intent://" + kod + "#Intent;scheme=derecelab;package=com.derecelab.app;S.browser_fallback_url=" + encodeURIComponent("https://play.google.com/store/apps/details?id=com.derecelab.app") + ";end";
  else if (ios) d.href = "derecelab://" + kod;
  else { d.textContent = "Dirayz'ı indir"; var n = document.querySelector(".kapak-not"); if (n) n.hidden = true; }
})();
