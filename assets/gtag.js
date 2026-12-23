/* Google Ads (AAPSP Ad Grants) - tag AW-18605660051. Instalado em 01/12/2026. */
(function () {
  var TAG = "AW-18605660051";
  var CONV = {
    membro: TAG + "/Drp-CJ-vi8MdEJOv76dF",
    rsvp: TAG + "/HNYsCJqwi8MdEJOv76dF",
    contato: TAG + "/u1qsCJ2wi8MdEJOv76dF"
  };
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + TAG;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", TAG);

  var RSVP = /\b(rsvp|send my interest|enviar meu interesse|enviar o meu interesse|get notified|avise-me|quero ser avisad|join a group|participe de um grupo|participe num grupo|inscrev|confirmar (a )?presen)/i;
  /* 23/12/2026: os botoes de filiacao mudaram ("Filie-se agora mesmo") e a candidatura ganhou pagina propria */
  var FILIACAO = /(candidatura-membro|member-application|instituto-membro-candidatura)/;

  function disparar(tipo) {
    try {
      window.gtag("event", "conversion", { send_to: CONV[tipo] });
    } catch (e) {}
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest("a, button") : null;
    if (!el) return;
    var href = (el.getAttribute("href") || "").toLowerCase();
    var texto = (el.textContent || "").trim();
    if (FILIACAO.test(href) || href.indexOf("pricing-plans") !== -1 || /^(apply as|candidatar-se como|candidatar como|candidate-se como)/i.test(texto)) return disparar("membro");
    if (href.indexOf("mailto:") === 0) return disparar("contato");
    if (RSVP.test(texto)) return disparar("rsvp");
  }, true);
})();