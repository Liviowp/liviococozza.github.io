(function(){
  'use strict';
  var MEASUREMENT_ID='G-KYK0Z4R61S';
  var STORAGE_KEY='lc_cookie_consent_v1';
  var style=document.createElement('style');
  style.textContent=
    '#lc-cookie-banner{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:760px;margin:0 auto;padding:20px;background:#071b35;color:#f5fbff;border:1px solid rgba(36,197,232,.55);border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.4);font:14px/1.55 system-ui,-apple-system,Segoe UI,sans-serif}'+
    '#lc-cookie-banner[hidden],#lc-cookie-settings[hidden]{display:none}'+
    '#lc-cookie-banner p{margin:0 0 14px;color:#d4e4f4}'+
    '#lc-cookie-banner a{color:#54d9f4;text-decoration:underline}'+
    '#lc-cookie-banner .lc-cookie-title{font-size:17px;font-weight:750;color:#fff;margin:0 0 6px}'+
    '#lc-cookie-banner .lc-cookie-actions{display:flex;flex-wrap:wrap;gap:10px}'+
    '#lc-cookie-banner button,#lc-cookie-settings{border:1px solid #35c7e8;border-radius:9px;padding:10px 15px;font:700 13px system-ui;cursor:pointer}'+
    '#lc-cookie-banner .lc-accept{background:#27c6e8;color:#061a35}'+
    '#lc-cookie-banner .lc-reject{background:transparent;color:#f5fbff;border-color:#7892ad}'+
    '#lc-cookie-settings{position:fixed;z-index:2147482999;left:14px;bottom:14px;background:#071b35;color:#dffaff;box-shadow:0 4px 18px rgba(0,0,0,.3);font-size:12px;padding:8px 11px}'+
    '@media(max-width:520px){#lc-cookie-banner{left:10px;right:10px;bottom:10px;padding:16px}#lc-cookie-banner .lc-cookie-actions button{flex:1}}';
  document.head.appendChild(style);

  function readConsent(){try{return localStorage.getItem(STORAGE_KEY);}catch(e){return null;}}
  function loadAnalytics(){
    if(window.__lcAnalyticsLoaded)return;
    window.__lcAnalyticsLoaded=true;
    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag=gtag;
    gtag('js',new Date());
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('config',MEASUREMENT_ID,{anonymize_ip:true});
    var s=document.createElement('script');
    s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+MEASUREMENT_ID;
    document.head.appendChild(s);
  }
  function saveConsent(value){
    try{localStorage.setItem(STORAGE_KEY,value);}catch(e){}
    banner.hidden=true;
    settings.hidden=false;
    if(value==='accepted')loadAnalytics();
  }
  var banner=document.createElement('section');
  banner.id='lc-cookie-banner';
  banner.setAttribute('role','dialog');
  banner.setAttribute('aria-modal','false');
  banner.setAttribute('aria-label','Cookie preferences');
  banner.hidden=true;
  banner.innerHTML='<p class="lc-cookie-title">Your privacy matters</p><p>We use optional Google Analytics cookies to understand how visitors use this website and improve its content. Analytics is activated only if you choose “Accept analytics”. You can reject optional cookies or change your choice at any time. Read our <a href="'+(location.pathname.indexOf('/blog/')===0?'../cookie-policy.html':'cookie-policy.html')+'">Cookie Policy</a>.</p><div class="lc-cookie-actions"><button type="button" class="lc-reject">Reject optional</button><button type="button" class="lc-accept">Accept analytics</button></div>';
  var settings=document.createElement('button');
  settings.id='lc-cookie-settings';
  settings.type='button';
  settings.textContent='Cookie settings';
  settings.hidden=true;
  settings.addEventListener('click',function(){banner.hidden=false;settings.hidden=true;});
  banner.querySelector('.lc-reject').addEventListener('click',function(){saveConsent('rejected');});
  banner.querySelector('.lc-accept').addEventListener('click',function(){saveConsent('accepted');});
  function init(){
    document.body.appendChild(banner);
    document.body.appendChild(settings);
    var choice=readConsent();
    if(choice==='accepted'){settings.hidden=false;loadAnalytics();}
    else if(choice==='rejected'){settings.hidden=false;}
    else{banner.hidden=false;}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();