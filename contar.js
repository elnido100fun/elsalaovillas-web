// Contador anónimo de visitas: sin cookies, sin guardar nada en el aparato y sin identificar a nadie.
(function(){
'use strict';
var n=navigator,l=location;
if(l.hostname!=='elsalaovillas.com'&&l.hostname!=='www.elsalaovillas.com'&&!window.__contar)return;
if(n.globalPrivacyControl||n.doNotTrack==='1'||n.webdriver||/bot|crawl|spider|slurp|preview|lighthouse|headless/i.test(n.userAgent))return;
try{if(localStorage.getItem('no_contar'))return}catch(e){} // aparatos del equipo, que se marcan solos al abrir el informe
var movil=/Mobi|Android|iPhone|iPad/i.test(n.userAgent),pag=l.pathname.replace(/index\.html$/,'').toLowerCase();
function origen(){
  var u=(new URLSearchParams(l.search).get('utm_source')||'').toLowerCase(),h='';
  try{h=document.referrer?new URL(document.referrer).hostname.toLowerCase().replace(/^www\./,''):''}catch(e){}
  if(h==='elsalaovillas.com')return null; // ya estaba dentro de la web
  var t=u+' '+h,M=[['ia',/chatgpt|openai|claude\.ai|perplexity|gemini\.google|copilot/],['instagram',/instagram|^ig /],['facebook',/facebook|^fb |fb\.|messenger/],['tiktok',/tiktok/],['booking',/booking\./],['airbnb',/airbnb/],['whatsapp',/whatsapp|wa\.me/],['guia-100fun',/elnido100fun/],['google',/google/],['otros-buscadores',/bing\.|duckduckgo|yahoo|ecosia|yandex|brave/]];
  for(var i=0;i<M.length;i++)if(M[i][1].test(t))return M[i][0];
  if(/Instagram/.test(n.userAgent))return 'instagram';if(/FBAN|FBAV/.test(n.userAgent))return 'facebook';if(/TikTok|musical_ly|BytedanceWebview/i.test(n.userAgent))return 'tiktok';
  return h||'directo'}
function envia(tipo,o){fetch('https://pzddsichdeamisjmswzx.supabase.co/rest/v1/rpc/web_contar',{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json',apikey:'sb_publishable_v3L6GO64UDyfuAUHbl63MA_ov2egaJA'},body:JSON.stringify({p_tipo:tipo,p_pag:pag,p_origen:o,p_movil:movil})}).catch(function(){})}
envia('pagina',origen());
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.href,
  t=/booking\.com/.test(h)?'booking':/airbnb\./.test(h)?'airbnb':/wa\.me/.test(h)?'whatsapp':/^mailto:/.test(h)?'correo':/instagram\.com/.test(h)?'instagram':/tiktok\.com/.test(h)?'tiktok':/google\.com\/maps.*El\+Salao/.test(h)?'mapa':'';
  if(t)envia(t,null)},true);
})();
