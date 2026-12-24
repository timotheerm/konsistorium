// Kun når siden er åbnet fra en webadresse: gem den, så den også virker uden internet, og kan lægges på hjemmeskærmen.
// Åbner du index.html fra din egen mappe, sker der ingenting her.
(() => {
  if (!/\.github\.io$/.test(location.hostname) && !location.pathname.startsWith('/konsistorium/')) return;
  const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.append(l);
  const i = document.createElement('link'); i.rel = 'apple-touch-icon'; i.href = 'ikon-180.png'; document.head.append(i);
  try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* ikke muligt her, og det gør ikke noget */ }
})();
