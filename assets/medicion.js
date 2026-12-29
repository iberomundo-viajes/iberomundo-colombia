/* Iberomundo Viajes - medicion sin GTM, gtag directo G-E898R9HXRR, CRO. */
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
gtag('event','click_whatsapp',{page_path:location.pathname,ruta_destino:t||location.pathname,ubicacion_cta:a.getAttribute('data-cta')||(a.classList.contains('sticky')?'sticky_mobile':'contenido')});},true);
function cro(){if(document.querySelector('[data-cta="sticky_mobile"]'))return;
var ruta=location.pathname.replace(/^\/|\.html$/g,'')||'portada';
var txt=encodeURIComponent('Hola Iberomundo Viajes, quiero cotizar en COP: '+ruta+' (pago a plazos sujeto a aprobacion)');
var bar=document.createElement('div');bar.setAttribute('data-cro','1');
bar.textContent='Agencia registrada RNT 306137 - Pre-reserva sin costo verificable - 8:00-21:00';
bar.style.cssText='position:fixed;left:0;right:0;bottom:52px;z-index:9998;background:#0b2a4a;color:#fff;font:12px system-ui;text-align:center;padding:6px 10px';
var a=document.createElement('a');a.href='https://wa.me/573015853021?text='+txt;a.target='_blank';a.rel='noopener';
a.setAttribute('data-cta','sticky_mobile');a.textContent='Cotizar por WhatsApp en COP';
a.style.cssText='position:fixed;left:12px;right:12px;bottom:8px;z-index:9999;background:#128c4a;color:#fff;font:700 16px system-ui;text-align:center;padding:12px;border-radius:12px;text-decoration:none';
if(window.innerWidth<820){document.body.appendChild(bar);document.body.appendChild(a);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',cro);else cro();})();
