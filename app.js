var tg = window.Telegram && Telegram.WebApp;
function openUrl(u) {
  if (!tg) { window.open(u, '_blank'); return; }
  if (/^https:\/\/t\.me\//.test(u) && tg.openTelegramLink) tg.openTelegramLink(u); else tg.openLink(u);
}
function initApp(onBack) {
  if (!tg) return;
  tg.ready(); tg.expand(); tg.BackButton.show(); tg.BackButton.onClick(onBack);
}
function closeApp() {
  var q = new URLSearchParams(location.search), p = [];
  if (q.get('k')) p.push('k=' + encodeURIComponent(q.get('k')));
  if (q.get('v')) p.push('v=' + encodeURIComponent(q.get('v')));
  location.href = 'home.html' + (p.length ? '?' + p.join('&') : '');
}
