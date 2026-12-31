var tg = window.Telegram && Telegram.WebApp;
function openUrl(u) {
  if (!tg) { window.open(u, '_blank'); return; }
  if (/^https:\/\/t\.me\//.test(u) && tg.openTelegramLink) tg.openTelegramLink(u); else tg.openLink(u);
}
function initApp(onBack) {
  if (!tg) return;
  tg.ready(); tg.expand(); tg.BackButton.show(); tg.BackButton.onClick(onBack);
}
function closeApp() { if (tg) tg.close(); else history.back(); }
