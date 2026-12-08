// Telegram WebApp SDK loader.
// Extracted from inline <script> in index.html/en.html so the site can ship a
// strict Content-Security-Policy without script-src 'unsafe-inline'.
// Loads the official SDK only for genuine Mini App launches.
(function () {
  var params = new URLSearchParams(window.location.search);
  var isMiniAppLaunch = params.has('tgWebAppData') || params.has('tgWebAppVersion');
  if (isMiniAppLaunch) {
    var script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-web-app.js';
    script.async = true;
    script.onload = function () {
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.ready();
        window.Telegram.WebApp.expand();
      }
    };
    document.head.appendChild(script);
  }
})();