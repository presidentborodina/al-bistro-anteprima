/* Statistiche senza cookie (Umami, 17/12/2026).
   Conta i clic che contano per il locale: WhatsApp, chiamata, indicazioni, social, email.
   L'invio dei moduli (che aprono WhatsApp) lo conta moduli.js. Ogni evento porta la pagina
   da cui parte, così si vede quale pagina porta più contatti. Se Umami non è caricato
   (blocco pubblicità, anteprima locale) non succede nulla. */
(function () {
  function conta(nome) {
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(nome, { pagina: location.pathname });
    }
  }

  var REGOLE = [
    [/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i, 'WhatsApp'],
    [/^tel:/i, 'Chiamata'],
    [/^https?:\/\/(www\.)?google\.[a-z.]+\/maps|^https?:\/\/maps\.(google|apple)\.|^https?:\/\/maps\.app\.goo\.gl/i, 'Indicazioni stradali'],
    [/^https?:\/\/(www\.)?instagram\.com/i, 'Instagram'],
    [/^https?:\/\/(www\.|m\.)?facebook\.com/i, 'Facebook'],
    [/^mailto:/i, 'Email']
  ];

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    for (var i = 0; i < REGOLE.length; i++) {
      if (REGOLE[i][0].test(href)) { conta(REGOLE[i][1]); return; }
    }
  }, true);

  window.albistroConta = conta;
})();
