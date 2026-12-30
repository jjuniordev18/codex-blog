/* CodeX // IA — Google Analytics com consentimento (LGPD)
   Consentimento negado por padrão: a tag do GA só carrega após "Aceitar".
   Quem recusar não é medido com cookies. Escolha guardada em localStorage. */
(function () {
  var GA_ID = 'G-M9F9RQ7ZLV';
  var KEY = 'codex-consentimento-cookies';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', wait_for_update: 500
  });
  function loadGA() {
    if (window.__gaLoaded || !/^G-[A-Z0-9]+$/.test(GA_ID)) return;
    window.__gaLoaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
  }
  function choice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function banner() {
    if (document.getElementById('cookie-banner')) return;
    var css = document.createElement('style');
    css.textContent = '#cookie-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:999;background:#1c1917;color:#f5f0eb;border:1px solid #44403c;border-radius:14px;padding:16px 18px;box-shadow:0 12px 40px rgba(0,0,0,.45);font:15px/1.5 system-ui,sans-serif;max-width:640px;margin:0 auto}' +
      '#cookie-banner p{margin:0 0 12px}#cookie-banner a{color:#fb923c}' +
      '#cookie-banner .cb-btns{display:flex;gap:10px;flex-wrap:wrap}' +
      '#cookie-banner button{flex:1;min-width:140px;padding:11px 16px;border-radius:10px;border:1px solid #e8742a;background:#e8742a;color:#fff;font-weight:700;font-size:15px;cursor:pointer}' +
      '#cookie-banner button.cb-recusar{background:transparent;color:#f5f0eb}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'cookie-banner';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Consentimento de cookies');
    d.innerHTML = '<p>Usamos cookies do Google Analytics para entender quais artigos ajudam mais. ' +
      'Você escolhe: se recusar, nada é medido com cookies. Detalhes na ' +
      '<a href="privacidade.html">página de Privacidade</a>.</p>' +
      '<div class="cb-btns"><button type="button" id="cb-aceitar">Aceitar</button>' +
      '<button type="button" id="cb-recusar" class="cb-recusar">Recusar</button></div>';
    document.body.appendChild(d);
    document.getElementById('cb-aceitar').onclick = function () { save('aceito'); d.remove(); loadGA(); };
    document.getElementById('cb-recusar').onclick = function () { save('recusado'); d.remove(); };
  }
  window.reverCookies = function () { try { localStorage.removeItem(KEY); } catch (e) {} banner(); };
  var c = choice();
  if (c === 'aceito') loadGA();
  else if (c !== 'recusado') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
    else banner();
  }
})();
