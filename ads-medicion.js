/* Gasfiter a tu Casa: medición publicitaria opcional, sin datos de formularios. */
(() => {
  'use strict';
  const key = 'gasfiter_ads_consent_v1';
  let choice = null, initialized = false, pageMeasured = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const approved = () => choice === 'yes';
  function init() {
    if (initialized) return;
    (function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f);})(window,document,'script','https://bzrcdn.openai.com/sdk/oaiq.min.js');
    window.oaiq('consent', true);
    window.oaiq('init', {pixelId:'9qsY4RRZodtL5w4Tq2xFUP', debug:false});
    initialized = true;
  }
  function measurePage() {
    if (!approved() || pageMeasured) return;
    init();
    window.oaiq('measure','page_viewed',{type:'contents'},{opt_out:true});
    pageMeasured = true;
  }
  const names = new Set(['whatsapp_click','phone_click','quote_whatsapp_open']);
  function contact(name) {
    if (!approved() || !names.has(name)) return;
    init();
    window.oaiq('measure','custom',{type:'custom'},{custom_event_name:name,opt_out:true});
  }
  window.gasfiterAds = {contact};
  function apply(value) {
    choice = value;
    try { localStorage.setItem(key,value); } catch (_) {}
    if (approved()) { init(); window.oaiq('consent',true); measurePage(); }
    else if (initialized) { window.oaiq('consent',false); }
    panel.remove(); settings.focus();
  }
  const panel = document.createElement('section');
  panel.className = 'ads-consent';
  panel.setAttribute('aria-label','Preferencias de medición publicitaria');
  panel.innerHTML = '<div class="ads-consent-inner"><div><strong>Medición publicitaria opcional</strong><p>Con tu permiso, usamos el píxel de OpenAI para medir visitas y pulsaciones de contacto y evaluar nuestra publicidad. Puedes rechazarlo y seguir utilizando la web y WhatsApp. <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacidad de OpenAI</a>.</p></div><div class="ads-consent-actions"><button type="button" data-choice="yes">Aceptar medición</button><button type="button" data-choice="no">Rechazar</button></div></div>';
  // Se agrega el panel solo al abrir las preferencias.
  panel.hidden = true;
  panel.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>apply(b.dataset.choice)));
  const settings = document.createElement('button');
  settings.type='button'; settings.className='ads-privacy-settings'; settings.textContent='Preferencias de privacidad';
  settings.addEventListener('click',()=>{document.body.prepend(panel);panel.hidden=false;panel.scrollIntoView({block:'start'});panel.querySelector('button').focus();});
  (document.querySelector('.footer-bottom') || document.querySelector('footer') || document.body).append(settings);
  // Solo medimos clics; no suponemos que WhatsApp envió un mensaje ni que una llamada fue atendida.
  document.addEventListener('click',event=>{
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const a=event.target.closest('a[href]'); if (!a) return;
    const url=a.getAttribute('href');
    if (/^tel:/i.test(url)) contact('phone_click');
    else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(url)) contact('whatsapp_click');
  });
  if (approved()) measurePage();
})();
