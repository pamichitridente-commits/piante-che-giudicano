/* Ripiego per browser che non conoscono light-dark() (Chrome < 123, Safari < 17.5):
   riscrive il foglio di stile scegliendo il colore chiaro o scuro secondo le preferenze del sistema. */
(function(){
  try { if (CSS.supports("color", "light-dark(#000, #fff)")) return; } catch (e) {}
  var st = document.querySelector("style"); if (!st) return;
  var src = st.textContent, k = "light-dark(";
  function risolvi(css, scuro){
    var out = "", i = 0;
    for (;;){
      var j = css.indexOf(k, i);
      if (j < 0){ out += css.slice(i); break; }
      out += css.slice(i, j);
      var p = j + k.length, d = 1, a = p, virgola = -1;
      while (p < css.length && d > 0){ var c = css.charAt(p); if (c === "(") d++; else if (c === ")") d--; else if (c === "," && d === 1 && virgola < 0) virgola = p; p++; }
      out += risolvi(scuro ? css.slice(virgola + 1, p - 1) : css.slice(a, virgola), scuro).trim();
      i = p;
    }
    return out;
  }
  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : { matches: false };
  function applica(){ var t = document.documentElement.getAttribute("data-theme"); st.textContent = risolvi(src, t ? t === "dark" : mq.matches); }
  applica();
  if (mq.addEventListener) mq.addEventListener("change", applica); else if (mq.addListener) mq.addListener(applica);
  if (window.MutationObserver) new MutationObserver(applica).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
