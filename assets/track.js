/* Medição opcional e consentimento.
   Para ativar o Pixel do Meta, preencha PIXEL_ID. Enquanto estiver vazio,
   nenhum rastreador é carregado e o aviso de cookies não aparece. */
(function () {
  var PIXEL_ID = '';
  var KEY = 'am_consent';
  var root = (document.currentScript && document.currentScript.getAttribute('data-root')) || '';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  // origem do anuncio (UTM) acompanha a mensagem do WhatsApp
  var origem = '';
  try {
    var q = new URLSearchParams(location.search);
    var u = [q.get('utm_source'), q.get('utm_campaign')].filter(Boolean).join('/');
    if (u) { sessionStorage.setItem('am_origem', u); }
    origem = sessionStorage.getItem('am_origem') || '';
  } catch (e) {}

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
    if (!a) return;
    if (origem && a.href.indexOf('origem') < 0) {
      a.href = a.href + encodeURIComponent(' (origem: ' + origem + ')');
    }
    if (window.fbq) { window.fbq('track', 'Contact'); }
  });

  function loadPixel() {
    if (!PIXEL_ID || window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  function banner() {
    var d = document.createElement('div');
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Aviso de cookies');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:100;background:#FBFBF7;color:#2B2A29;border:2px solid #2B2A29;border-radius:20px;padding:1rem 1.2rem;box-shadow:5px 5px 0 #2B2A29;font:500 .92rem/1.5 Montserrat,system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:.8rem;align-items:center;justify-content:space-between;max-width:760px;margin:0 auto';
    d.innerHTML = '<span>Uso cookies de medição para entender quais páginas e anúncios geram contato, mas só se você aceitar. <a href="' + root + 'privacidade/" style="font-weight:700">Política de privacidade</a></span>';
    var w = document.createElement('span');
    w.style.cssText = 'display:flex;gap:.5rem';
    function btn(t, v, bg) {
      var b = document.createElement('button');
      b.textContent = t;
      b.style.cssText = 'font:700 .9rem Montserrat,system-ui,sans-serif;border:2px solid #2B2A29;border-radius:999px;padding:.55rem 1.1rem;cursor:pointer;background:' + bg + ';color:#2B2A29';
      b.onclick = function () { set(v); d.remove(); if (v === 'yes') loadPixel(); };
      return b;
    }
    w.appendChild(btn('Recusar', 'no', '#FBFBF7'));
    w.appendChild(btn('Aceitar', 'yes', '#CCF656'));
    d.appendChild(w);
    document.body.appendChild(d);
  }

  if (!PIXEL_ID) return;
  var c = get();
  if (c === 'yes') loadPixel();
  else if (c === null) banner();
})();
