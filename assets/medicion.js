/* Iberomundo Viajes - medicion sin GTM, gtag directo G-E898R9HXRR.
   PR acotado a 10 paginas top: sustituir en cada una el snippet
   GTM-WX5QFRMK y el handler inline por este script, sin duplicar. */
(function(){var GA='G-E898R9HXRR';var p=new URLSearchParams(location.search);
if(p.get('interno')==='1'){try{localStorage.setItem('interno','1')}catch(e){}document.cookie='interno=1;path=/;max-age=31536000;SameSite=Lax'}
if(p.get('interno')==='0'){try{localStorage.removeItem('interno')}catch(e){}document.cookie='interno=;path=/;max-age=0;SameSite=Lax'}
var interno=false;try{interno=localStorage.getItem('interno')==='1'}catch(e){}
if(!interno)interno=/(?:^|; )interno=1(?:;|$)/.test(document.cookie);
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(s);
gtag('js',new Date());var cfg={};if(interno)cfg.traffic_type='internal';gtag('config',GA,cfg);
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href*="wa.me/573015853021"]');if(!a)return;
var t='';try{t=new URL(a.href).searchParams.get('text')||''}catch(e){}
gtag('event','click_whatsapp',{page_path:location.pathname,ruta_destino:t||location.pathname,ubicacion_cta:a.getAttribute('data-cta')||(a.classList.contains('sticky')?'sticky_mobile':'contenido')});},true);})();
