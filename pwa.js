/* SureNest PWA: service worker + install button (simple, dismissible) */
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (standalone) return;
  try {
    var until = parseInt(localStorage.getItem('sn-install-hide') || '0', 10);
    if (Date.now() < until) return;
  } catch (e) {}
  var deferred = null;
  function showButton(onTap, label) {
    if (document.getElementById('sn-install')) return;
    var bar = document.createElement('div');
    bar.id = 'sn-install';
    bar.setAttribute('style', 'position:fixed;left:50%;transform:translateX(-50%);bottom:88px;z-index:75;display:flex;align-items:center;gap:10px;background:#073B2E;color:#F5F1E8;border:1px solid #D6B45C;border-radius:999px;padding:9px 10px 9px 18px;box-shadow:0 14px 34px rgba(0,0,0,.35);font-family:inherit;font-size:14px;font-weight:700;max-width:92vw;white-space:nowrap');
    var text = document.createElement('span');
    text.textContent = label;
    var btn = document.createElement('button');
    btn.textContent = 'Install';
    btn.setAttribute('style', 'background:#D6B45C;color:#073B2E;border:none;border-radius:999px;padding:9px 18px;font-weight:900;font-size:14px;cursor:pointer');
    var close = document.createElement('button');
    close.textContent = '\u00d7';
    close.setAttribute('aria-label', 'Band karo');
    close.setAttribute('style', 'background:none;border:none;color:#D6B45C;font-size:20px;cursor:pointer;padding:2px 6px');
    close.onclick = function () {
      try { localStorage.setItem('sn-install-hide', String(Date.now() + 7 * 24 * 60 * 60 * 1000)); } catch (e) {}
      bar.remove();
    };
    btn.onclick = function () { onTap(bar); };
    bar.appendChild(text); bar.appendChild(btn); bar.appendChild(close);
    document.body.appendChild(bar);
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    showButton(function (bar) {
      bar.remove();
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; });
    }, 'SureNest App lagao');
  });
  window.addEventListener('appinstalled', function () {
    var bar = document.getElementById('sn-install');
    if (bar) bar.remove();
  });
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIOS) {
    setTimeout(function () {
      showButton(function () {
        alert('iPhone par: neeche Share button dabao, phir "Add to Home Screen" chuno. SureNest app home screen par lag jayega.');
      }, 'SureNest App lagao');
    }, 2500);
  }
})();
