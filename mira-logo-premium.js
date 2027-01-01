/* Mira International — pro UI header: logo beside MIRA INTERNATIONAL (caps). Still until click/tap. Footer/favicon static. */
(() => {
  const SRC = '/9FB2851C-3DA1-46D5-91E1-4BC1E25F5438-photo-BF51F16A-7503-467E-85CF-BC985C8406DC.jpg';
  if (document.querySelector('.mira-logo-static')) return;
  document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="shortcut icon"]').forEach(n => n.remove());
  ['icon','shortcut icon','apple-touch-icon'].forEach(rel => {
    const l = document.createElement('link'); l.rel = rel; l.type = 'image/png'; l.href = SRC; document.head.appendChild(l);
  });
  const style = document.createElement('style');
  style.textContent = `
    header{overflow:visible!important;background-size:180% 180%,180% 180%,auto,220% 100%!important;animation:miraBgFlow 9s ease-in-out infinite alternate!important;background:radial-gradient(520px 160px at 12% 0,rgba(0,212,255,.38),transparent 62%),radial-gradient(460px 160px at 88% 100%,rgba(34,197,94,.38),transparent 62%),repeating-linear-gradient(102deg,transparent 0 42px,rgba(59,130,246,.22) 45px,rgba(226,232,240,.42) 48px,rgba(34,197,94,.26) 51px,transparent 64px),linear-gradient(90deg,#030d1a,#0a2a4a 45%,#06182c 72%,#0e3a63)!important}
    .mira-brand-lockup{position:relative!important;overflow:hidden!important;display:inline-flex!important;align-items:center!important;gap:12px!important;padding:7px 17px 7px 8px!important;border-radius:999px!important;background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(0,212,255,.09) 45%,rgba(255,196,0,.12))!important;border:1px solid rgba(125,211,252,.50)!important;box-shadow:0 10px 28px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.28)!important;text-decoration:none!important;animation:none!important;transition:none!important;cursor:pointer!important;-webkit-tap-highlight-color:transparent}
    .mira-brand-lockup span{background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important}
    .mira-logo-static{--s:58px;width:var(--s)!important;height:var(--s)!important;min-width:var(--s)!important;flex:0 0 auto!important;display:grid!important;place-items:center!important;border-radius:50%!important;background:#ffffff!important;background-color:#ffffff!important;border:2px solid #ffffff!important;padding:3px!important;box-sizing:border-box!important;overflow:hidden!important;box-shadow:0 4px 14px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.35)!important;animation:none!important;transition:none!important;transform:none!important}
    .mira-brand-lockup .mira-logo-static{--s:54px;background:#ffffff!important}
    .mira-logo-static img{width:100%!important;height:100%!important;object-fit:contain!important;display:block!important;background:#ffffff!important;border-radius:50%!important;animation:none!important;transition:none!important;transform:none!important}
    .mira-wm-wrap{position:relative;display:inline-flex;overflow:hidden;border-radius:10px;line-height:0;flex:0 1 auto}.mira-wm-wrap>.mira-wordmark{animation:miraBase 1.7s ease both}.mira-wm-slice{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:fill!important;border-radius:10px;animation:miraRise 1.05s cubic-bezier(.2,.9,.25,1.25) both;pointer-events:none}.mira-current{position:absolute;top:-12%;bottom:-12%;left:0;width:36%;background:linear-gradient(90deg,transparent,rgba(125,211,252,.15) 22%,rgba(224,242,254,.95) 48%,rgba(255,213,79,.85) 56%,transparent 86%);mix-blend-mode:screen;filter:blur(1px);animation:miraCurrent 2.7s ease-in-out infinite;pointer-events:none}.mira-wordmark{height:52px!important;width:auto!important;max-width:190px!important;object-fit:contain!important;display:block!important;border-radius:10px!important;background:#07182b!important}.mira-footer-lockup .mira-wordmark{height:76px!important;max-width:260px!important}.mira-brand-text{display:flex!important;flex-direction:column!important;line-height:1.05!important}
    .mira-brand-name{font-size:20px!important;font-weight:900!important;letter-spacing:.07em!important;color:#ffffff!important;text-transform:uppercase!important;white-space:nowrap!important}
    .mira-brand-name .mira-gold{background:linear-gradient(90deg,#ffe082,#ffb300 55%,#ff8f00)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
    .mira-brand-tag{margin-top:4px!important;font-size:9.5px!important;font-weight:700!important;letter-spacing:.28em!important;color:#7dd3fc!important;text-transform:uppercase!important;white-space:nowrap!important}
    .mira-bolt{position:absolute!important;right:10px!important;top:50%!important;transform:translateY(-50%) scale(.6)!important;font-size:22px!important;color:#ffd54f!important;opacity:0!important;pointer-events:none!important;text-shadow:0 0 14px rgba(255,213,79,.95)!important}
    .mira-brand-lockup.mira-animating{animation:miraPulse 1.15s ease!important}
    .mira-brand-lockup.mira-animating .mira-logo-static{animation:miraLogoPulse 1.15s ease!important}
    .mira-brand-lockup.mira-animating .mira-bolt{animation:miraBolt 1.15s ease!important}
    .mira-brand-lockup.mira-animating::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 32%,rgba(255,255,255,.60) 47%,rgba(0,212,255,.70) 52%,rgba(255,213,79,.55) 57%,transparent 68%);transform:translateX(-130%);animation:miraSweep 1.15s ease;pointer-events:none}
    @keyframes miraPulse{0%{box-shadow:0 10px 28px rgba(0,0,0,.38)}35%{box-shadow:0 0 0 3px rgba(0,212,255,.55),0 0 34px rgba(0,212,255,.85),0 0 54px rgba(255,196,0,.55);transform:scale(1.035)}100%{box-shadow:0 10px 28px rgba(0,0,0,.38);transform:scale(1)}}
    @keyframes miraLogoPulse{0%{transform:scale(1) rotate(0)}35%{transform:scale(1.14) rotate(-5deg)}65%{transform:scale(1.07) rotate(4deg)}100%{transform:scale(1) rotate(0)}}
    @keyframes miraSweep{0%{transform:translateX(-130%)}100%{transform:translateX(130%)}}
    @keyframes miraBgFlow{0%{background-position:0% 0%,100% 100%,0 0,0% 50%}100%{background-position:100% 60%,0% 0%,72px 0,100% 50%}}@keyframes miraCurrent{0%{transform:translateX(-170%) skewX(-18deg);opacity:0}16%{opacity:1}58%{opacity:1}100%{transform:translateX(290%) skewX(-18deg);opacity:0}}@keyframes miraRise{0%{transform:translateY(70%);opacity:0;filter:brightness(2.4) drop-shadow(0 0 12px rgba(125,211,252,.95))}55%{opacity:1}100%{transform:translateY(0);opacity:1;filter:brightness(1.12) drop-shadow(0 0 6px rgba(125,211,252,.45))}}@keyframes miraBase{0%,58%{opacity:0}100%{opacity:1}}@keyframes miraBolt{0%,100%{opacity:0;transform:translateY(-50%) scale(.6)}25%,60%{opacity:1;transform:translateY(-50%) scale(1.25) rotate(-8deg)}}
    .topbar.mira-top-clean{display:none!important;justify-content:flex-end!important;align-items:center!important;padding:7px 16px!important;background:radial-gradient(520px 140px at 12% 0,rgba(0,212,255,.38),transparent 62%),radial-gradient(460px 140px at 88% 100%,rgba(34,197,94,.38),transparent 62%),repeating-linear-gradient(102deg,transparent 0 42px,rgba(59,130,246,.22) 45px,rgba(226,232,240,.42) 48px,rgba(34,197,94,.26) 51px,transparent 64px),linear-gradient(90deg,#030d1a,#0a2a4a 45%,#06182c 72%,#0e3a63)!important;border-bottom:1px solid rgba(255,213,79,.45)!important}.topbar.mira-top-clean>*:not(.mira-quote-btn){display:none!important}.mira-top-quote{display:none!important;justify-content:flex-end!important;align-items:center!important;padding:7px 16px!important;background:radial-gradient(520px 140px at 12% 0,rgba(0,212,255,.38),transparent 62%),radial-gradient(460px 140px at 88% 100%,rgba(34,197,94,.38),transparent 62%),repeating-linear-gradient(102deg,transparent 0 42px,rgba(59,130,246,.22) 45px,rgba(226,232,240,.42) 48px,rgba(34,197,94,.26) 51px,transparent 64px),linear-gradient(90deg,#030d1a,#0a2a4a 45%,#06182c 72%,#0e3a63)!important;border-bottom:1px solid rgba(125,211,252,.25)!important}.mira-quote-btn{display:inline-flex!important;align-items:center!important;gap:7px!important;margin-left:14px!important;padding:9px 16px!important;border-radius:999px!important;background:linear-gradient(135deg,#ffe082,#ffb300)!important;color:#07182b!important;font-weight:900!important;font-size:13.5px!important;letter-spacing:.03em!important;text-decoration:none!important;border:1px solid rgba(255,213,79,.95)!important;box-shadow:0 8px 20px rgba(255,179,0,.35),inset 0 1px 0 #fff!important;white-space:nowrap!important;animation:none!important}.mira-footer-lockup{display:flex;flex-direction:column;align-items:center;gap:8px;margin:4px auto 16px;text-align:center}
    .mira-footer-lockup{display:flex;flex-direction:column;align-items:center;gap:8px;margin:4px auto 16px;text-align:center}.mira-footer-lockup .mira-logo-static{--s:80px}
    .mira-footer-name{color:#fff;font-weight:800;font-size:20px;line-height:1.15}
    .mira-footer-tag{color:#bfe9ff;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
    .mira-brand-lockup{border:0!important;background:transparent!important;box-shadow:none!important;padding:6px 8px!important}.mira-wm-wrap{border-left:1px solid rgba(191,219,254,.6);padding-left:14px;margin-left:2px;border-radius:0}.mira-wordmark,.mira-wm-slice{border-radius:0!important}header nav a{color:#fff!important;font-weight:700!important;letter-spacing:.06em!important;text-transform:uppercase!important}header{border-bottom:1px solid rgba(125,211,252,.38)!important;box-shadow:0 12px 34px rgba(2,12,27,.48)!important}header a[href^="tel:"]{display:none!important}@media(max-width:640px){.mira-wordmark{height:42px!important;max-width:150px!important}.mira-footer-lockup .mira-wordmark{height:60px!important;max-width:210px!important}.mira-quote-btn{padding:7px 11px!important;font-size:12px!important;margin-left:8px!important}.mira-brand-lockup{gap:9px!important;padding:5px 13px 5px 6px!important}.mira-brand-lockup .mira-logo-static{--s:46px}.mira-brand-name{font-size:15.5px!important;letter-spacing:.04em!important}.mira-brand-tag{font-size:8px!important;letter-spacing:.18em!important}.mira-footer-lockup .mira-logo-static{--s:68px}}
    @media(max-width:380px){.mira-brand-name{font-size:14px!important}.mira-brand-tag{font-size:7px!important;letter-spacing:.13em!important}}
    @property --miraA{syntax:'<angle>';initial-value:0deg;inherits:false}@keyframes miraBorderSpin{to{--miraA:360deg}}header{position:relative!important;background:linear-gradient(180deg,#ffffff,#f1f6fb)!important;animation:none!important;border-bottom:0!important;box-shadow:0 10px 30px rgba(7,24,43,.14)!important}header::after{content:'';position:absolute;inset:0;padding:2.5px;background:conic-gradient(from var(--miraA),transparent 0 66%,rgba(0,180,255,.14) 75%,#00c2ff 83%,#35e08a 88%,#ffffff 91%,rgba(0,194,255,.22) 96%,transparent 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:miraBorderSpin 5.5s linear infinite;pointer-events:none;z-index:6}header nav a{color:#07182b!important}header button{color:#07182b!important;border-color:rgba(7,24,43,.38)!important;background:#ffffff!important}.mira-wm-wrap{border-left-color:rgba(7,24,43,.28)!important}.mira-brand-lockup .mira-logo-static{box-shadow:0 4px 16px rgba(7,24,43,.22)!important;border:1px solid rgba(7,24,43,.14)!important}header{background:linear-gradient(180deg,#ffffff 0%,#f7fbff 45%,#e6eef7 100%)!important;box-shadow:inset 0 1px 0 #ffffff,inset 0 -3px 0 rgba(148,184,220,.55),inset 0 -10px 18px rgba(7,24,43,.10),0 3px 0 rgba(148,184,220,.45),0 14px 28px rgba(7,24,43,.22),0 28px 50px rgba(7,24,43,.14)!important;transform:perspective(900px) rotateX(.6deg);transform-origin:top center}header::before{content:'';position:absolute;left:0;right:0;bottom:-7px;height:7px;background:linear-gradient(180deg,rgba(190,214,238,.95),rgba(110,150,195,.55) 55%,rgba(7,24,43,.18));transform:perspective(600px) rotateX(55deg);transform-origin:top;pointer-events:none;z-index:4}.mira-brand-lockup{filter:drop-shadow(0 7px 10px rgba(7,24,43,.28))}.mira-wm-wrap{box-shadow:0 8px 18px rgba(7,24,43,.32),inset 0 1px 0 rgba(255,255,255,.5);border-radius:8px!important}header nav a{text-shadow:0 1px 0 #ffffff,0 3px 6px rgba(7,24,43,.22)!important}header button{box-shadow:0 4px 0 rgba(148,184,220,.7),0 10px 18px rgba(7,24,43,.18)!important}header{margin:12px 16px 0!important;border-radius:18px!important;top:12px!important}header::after{border-radius:18px}header::before{border-radius:0 0 18px 18px;left:10px;right:10px}header nav a{color:#065f46!important}header nav a:hover{color:#047857!important}.mira-wordmark{filter:contrast(1.14) brightness(1.07) saturate(1.05)!important}.mira-wm-wrap{background:#07182b;outline:1px solid rgba(7,24,43,.35)}@media(max-width:640px){header{margin:8px 8px 0!important;border-radius:14px!important;top:8px!important}header::after{border-radius:14px}}header{margin:0!important;border-radius:0!important;top:0!important;background:#ffffff!important;box-shadow:inset 0 -3px 0 rgba(148,184,220,.45),0 6px 14px rgba(7,24,43,.14)!important;transform:none!important}header::after{border-radius:0}header::before{display:none!important}.mira-brand-lockup{filter:none!important}.mira-wm-wrap{box-shadow:0 3px 8px rgba(7,24,43,.22)}header button{box-shadow:0 3px 0 rgba(148,184,220,.6)!important}@media(max-width:640px){header{margin:0!important;border-radius:0!important;top:0!important}header::after{border-radius:0}}header .mira-logo-static{display:none!important}header .mira-wm-wrap{border-left:0!important;padding-left:0!important;margin-left:0!important}.mira-footer-lockup .mira-logo-static{display:none!important}header{position:sticky!important;top:0!important;z-index:999!important}.card,.pillar,.contact-card,.quote-card,.stat-card,.feature-card,.service-card,article.card{position:relative}.card::after,.pillar::after,.contact-card::after,.quote-card::after,.stat-card::after,.feature-card::after,.service-card::after,article.card::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:conic-gradient(from var(--miraA),transparent 0 70%,rgba(0,180,255,.10) 79%,rgba(0,194,255,.55) 86%,rgba(53,224,138,.45) 90%,rgba(255,255,255,.75) 93%,rgba(0,194,255,.12) 97%,transparent 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:miraBorderSpin 7s linear infinite;pointer-events:none;opacity:.85}@media(prefers-reduced-motion:reduce){.mira-brand-lockup.mira-animating,.mira-brand-lockup.mira-animating .mira-logo-static,.mira-brand-lockup.mira-animating .mira-bolt,.mira-brand-lockup.mira-animating::after{animation:none!important}}
  `;
  document.head.appendChild(style);
  const makeLogo = () => {
    const wrap = document.createElement('span'); wrap.className = 'mira-logo-static'; wrap.setAttribute('aria-hidden','true');
    wrap.style.setProperty('background','#ffffff','important');
    wrap.style.setProperty('background-color','#ffffff','important');
    wrap.style.setProperty('border-radius','50%','important');
    const img = document.createElement('img'); img.src = SRC; img.alt = ''; img.decoding = 'async';
    img.style.setProperty('background','#ffffff','important');
    wrap.appendChild(img); return wrap;
  };
  const apply = () => {
    const brand = [...document.querySelectorAll('header a,.brand,a')].find(a => /Mira\s*International/i.test(a.textContent || '') && a.getBoundingClientRect().top < 220);
    if (brand && !brand.querySelector('.mira-logo-static')) {
      brand.classList.add('mira-brand-lockup');
      brand.setAttribute('aria-label','MIRA INTERNATIONAL — home');
      brand.setAttribute('title','MIRA INTERNATIONAL');
      brand.innerHTML = '';
      brand.appendChild(makeLogo());
      const wm = document.createElement('img'); wm.className = 'mira-wordmark'; wm.src = '/9FB2851C-3DA1-46D5-91E1-4BC1E25F5438-photo-BF51F16A-7503-467E-85CF-BC985C8406DC.jpg'; wm.alt = 'MIRA INTERNATIONAL'; wm.decoding = 'async'; const ww=document.createElement('span');ww.className='mira-wm-wrap';ww.appendChild(wm);[0,1,2,3].forEach(i=>{const s=wm.cloneNode();s.className='mira-wm-slice';s.alt='';s.setAttribute('aria-hidden','true');s.style.clipPath='inset(0 '+(75-i*25)+'% 0 '+(i*25)+'%)';s.style.animationDelay=(i*0.24)+'s';ww.appendChild(s);});const cur=document.createElement('span');cur.className='mira-current';cur.setAttribute('aria-hidden','true');ww.appendChild(cur);brand.appendChild(ww);
      const bolt = document.createElement('span'); bolt.className = 'mira-bolt'; bolt.setAttribute('aria-hidden','true'); bolt.textContent = '\u26A1'; brand.appendChild(bolt);
      brand.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (brand.classList.contains('mira-animating')) return;
        brand.classList.add('mira-animating');
        const dest = brand.href;
        const here = location.pathname.replace(/index\.html$/,'');
        const target = new URL(dest, location.href).pathname.replace(/index\.html$/,'');
        setTimeout(() => brand.classList.remove('mira-animating'), 1200);
        if (target !== here) setTimeout(() => { location.href = dest; }, 950);
      });
    }
    if (!document.querySelector('.mira-quote-btn')) { const q = document.createElement('a'); q.className = 'mira-quote-btn'; q.href = 'mailto:info@mirainternational.opik.net?subject=' + encodeURIComponent('Quotation Request — MIRA INTERNATIONAL') + '&body=' + encodeURIComponent('Hello MIRA INTERNATIONAL, Please send me a quotation. Name: Phone: Address: Service needed: Thank you.'); q.textContent = '\u2709 Request Quote'; q.setAttribute('aria-label','Email MIRA INTERNATIONAL for a quotation'); const top = document.querySelector('.topbar,.top-bar,.utility-bar'); if (top) { top.classList.add('mira-top-clean');  } else { const bar = document.createElement('div'); bar.className = 'mira-top-quote';  const hdr = document.querySelector('header'); if (hdr && hdr.parentNode) { hdr.parentNode.insertBefore(bar, hdr); } else { document.body.prepend(bar); } } } const footer = document.querySelector('footer');
    if (footer && !footer.querySelector('.mira-footer-lockup')) {
      const lock = document.createElement('div'); lock.className = 'mira-footer-lockup'; lock.appendChild(makeLogo());
      const wm = document.createElement('img'); wm.className = 'mira-wordmark'; wm.src = '/9FB2851C-3DA1-46D5-91E1-4BC1E25F5438-photo-BF51F16A-7503-467E-85CF-BC985C8406DC.jpg'; wm.alt = 'MIRA INTERNATIONAL'; wm.decoding = 'async'; lock.appendChild(wm);
      footer.prepend(lock);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
/* Mira corporate top bar v14 */(()=>{const run=()=>{const header=document.querySelector('header');if(!header||header.dataset.miraTopbar)return;header.dataset.miraTopbar='14';
const parent=header.parentElement;if(parent&&parent.classList.contains('topbar')&&parent.parentNode){parent.parentNode.insertBefore(header,parent);parent.style.setProperty('display','none','important');}
document.querySelectorAll('.topbar').forEach(el=>{if(!el.contains(header))el.style.setProperty('display','none','important');});
header.classList.add('mira-topbar');
const nav=header.querySelector('nav');
let call=header.querySelector('a[href^="tel:"]');if(!call){call=document.createElement('a');}
call.className='mira-call-btn';call.href='tel:+8801888522515';call.textContent='📞 কল করুন';call.setAttribute('aria-label','কল করুন');
const lang=[...header.querySelectorAll('button')].find(b=>/বাংলা|English/.test(b.textContent||''));
if(nav){nav.classList.add('mira-nav');nav.id='miraNav';const labels={'/':'হোম','/index.html':'হোম','/services.html':'সার্ভিস','/about.html':'আমাদের সম্পর্কে','/contacts.html':'যোগাযোগ'};nav.querySelectorAll('a').forEach(a=>{const p=new URL(a.href,location.href).pathname;if(labels[p])a.textContent=labels[p];const cur=location.pathname;if(p===cur||(cur==='/'&&p==='/index.html')||(cur==='/index.html'&&p==='/')){a.classList.add('mira-active');a.setAttribute('aria-current','page');}});}
const actions=document.createElement('div');actions.className='mira-actions';
if(lang){lang.classList.add('mira-lang-btn');actions.appendChild(lang);}
actions.appendChild(call);
const burger=document.createElement('button');burger.type='button';burger.className='mira-burger';burger.setAttribute('aria-label','মেনু');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-controls','miraNav');burger.innerHTML='<span></span><span></span><span></span>';actions.appendChild(burger);
header.appendChild(actions);
const mq=window.matchMedia('(max-width:920px)');const placeLang=()=>{if(!lang||!nav)return;if(mq.matches){nav.appendChild(lang);}else{actions.insertBefore(lang,call);}};placeLang();if(mq.addEventListener)mq.addEventListener('change',placeLang);else if(mq.addListener)mq.addListener(placeLang);
const close=()=>{header.classList.remove('mira-open');burger.setAttribute('aria-expanded','false');};
burger.addEventListener('click',()=>{const open=header.classList.toggle('mira-open');burger.setAttribute('aria-expanded',String(open));});
if(nav)nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
document.addEventListener('click',e=>{if(!header.contains(e.target))close();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
const s=document.createElement('style');s.id='mira-topbar-style';s.textContent=`
.mira-topbar{position:sticky!important;top:0!important;z-index:9999!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:16px!important;width:100%!important;max-width:none!important;box-sizing:border-box!important;margin:0!important;padding:8px clamp(14px,3vw,36px)!important;background:#ffffff!important;border-bottom:3px solid #0a9d4d!important;box-shadow:0 2px 14px rgba(6,42,25,.10)!important;min-height:72px!important;overflow:visible!important}
.mira-topbar *{box-sizing:border-box!important}
.mira-topbar .mira-brand-lockup{display:inline-flex!important;align-items:center!important;gap:10px!important;flex:0 1 auto!important;min-width:0!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;text-decoration:none!important}
.mira-topbar .mira-logo-static{width:52px!important;height:52px!important;flex:0 0 auto!important}
.mira-topbar .mira-logo-static img{width:100%!important;height:100%!important;object-fit:contain!important}
.mira-topbar .mira-wordmark{width:168px!important;height:auto!important;max-height:52px!important;object-fit:contain!important;flex:0 1 auto!important}
.mira-topbar .mira-bolt{display:none!important}
.mira-topbar .mira-nav{display:flex!important;align-items:center!important;gap:4px!important;margin:0 0 0 auto!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important}
.mira-topbar .mira-nav a{display:inline-flex!important;align-items:center!important;min-height:44px!important;padding:10px 13px!important;border-radius:10px!important;color:#10233f!important;background:transparent!important;font-size:16.5px!important;font-weight:700!important;line-height:1.2!important;letter-spacing:0!important;text-transform:none!important;text-decoration:none!important;white-space:nowrap!important}
.mira-topbar .mira-nav a:hover{color:#07823f!important;background:#eafaf1!important}
.mira-topbar .mira-nav a.mira-active{color:#07823f!important;background:#eafaf1!important;box-shadow:inset 0 -3px 0 #0a9d4d!important}
.mira-topbar .mira-actions{display:flex!important;align-items:center!important;gap:10px!important;flex:0 0 auto!important;margin:0!important}
.mira-topbar .mira-call-btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:46px!important;padding:0 20px!important;border-radius:999px!important;background:linear-gradient(180deg,#12b45c,#07823f)!important;color:#ffffff!important;font-size:16px!important;font-weight:800!important;line-height:1!important;white-space:nowrap!important;text-decoration:none!important;box-shadow:0 6px 16px rgba(7,130,63,.28)!important;border:0!important}
.mira-topbar .mira-call-btn:hover{background:linear-gradient(180deg,#0da653,#066e35)!important;color:#ffffff!important}
.mira-topbar .mira-lang-btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:44px!important;padding:0 14px!important;border-radius:999px!important;border:1.5px solid #d7e3dc!important;background:#ffffff!important;color:#10233f!important;font-size:14px!important;font-weight:700!important;white-space:nowrap!important;cursor:pointer!important}
.mira-topbar .mira-burger{display:none!important;width:44px!important;height:44px!important;min-width:44px!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:5px!important;border-radius:12px!important;border:1.5px solid #d7e3dc!important;background:#ffffff!important;cursor:pointer!important;padding:0!important}
.mira-topbar .mira-burger span{display:block!important;width:22px!important;height:2.5px!important;border-radius:2px!important;background:#10233f!important}
.mira-topbar a:focus-visible,.mira-topbar button:focus-visible{outline:3px solid rgba(10,157,77,.45)!important;outline-offset:2px!important}
@media(max-width:1100px){.mira-topbar .mira-wordmark{width:140px!important}.mira-topbar .mira-nav a{padding:10px 9px!important;font-size:15.5px!important}.mira-topbar .mira-lang-btn{padding:0 10px!important}}
@media(max-width:920px){.mira-topbar{min-height:64px!important;padding:6px 14px!important;gap:10px!important}.mira-topbar .mira-logo-static{width:46px!important;height:46px!important}.mira-topbar .mira-wordmark{width:132px!important;max-height:46px!important}.mira-topbar .mira-burger{display:inline-flex!important}.mira-topbar .mira-nav{display:none!important;position:absolute!important;top:calc(100% + 8px)!important;left:12px!important;right:12px!important;margin:0!important;padding:10px!important;background:#ffffff!important;border:1px solid #e2eee7!important;border-radius:16px!important;box-shadow:0 18px 40px rgba(6,42,25,.18)!important;z-index:10000!important}.mira-topbar.mira-open .mira-nav{display:flex!important;flex-direction:column!important;align-items:stretch!important}.mira-topbar .mira-nav a{width:100%!important;min-height:48px!important;padding:12px 14px!important;font-size:16px!important}.mira-topbar .mira-nav .mira-lang-btn{width:100%!important;min-height:48px!important;margin-top:6px!important}}
@media(max-width:480px){.mira-topbar{padding:6px 10px!important;gap:8px!important}.mira-topbar .mira-actions{gap:8px!important}.mira-topbar .mira-logo-static{width:42px!important;height:42px!important}.mira-topbar .mira-wordmark{width:108px!important;max-height:42px!important}.mira-topbar .mira-call-btn{min-height:44px!important;padding:0 13px!important;font-size:15px!important}}
@media(max-width:360px){.mira-topbar .mira-wordmark{width:92px!important}.mira-topbar .mira-call-btn{padding:0 10px!important;font-size:14.5px!important}}
`;document.head.appendChild(s);
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,0));else setTimeout(run,0);})();

/* Mira corporate top bar v15 refinement */
(()=>{const fix=()=>{const h=document.querySelector('header.mira-topbar');if(!h)return;h.querySelectorAll('nav').forEach(n=>{if(!n.classList.contains('mira-nav'))n.style.setProperty('display','none','important');});const s=document.createElement('style');s.id='mira-topbar-style-15';s.textContent=`
.mira-topbar .mira-call-btn,.mira-topbar .mira-lang-btn{width:auto!important}
.mira-topbar .mira-nav{overflow:visible!important}
.mira-topbar>a{display:inline-flex!important;align-items:center!important;gap:10px!important;flex:0 1 auto!important;min-width:0!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;text-decoration:none!important}
.mira-topbar>a img{height:52px!important;width:auto!important;max-width:190px!important;object-fit:contain!important}
.mira-topbar .mira-logo-static{--s:52px!important;width:auto!important;height:52px!important}
.mira-topbar .mira-logo-static img{height:52px!important;width:auto!important;max-width:120px!important}
.mira-topbar .mira-wordmark{width:auto!important;height:48px!important;max-width:180px!important}
.mira-topbar .mira-brand-name{color:#10233f!important}
.mira-topbar .mira-brand-tag{color:#07823f!important}
.mira-topbar .mira-wm-wrap{border-left:1px solid #dfe9e2!important}
@media(max-width:920px){.mira-topbar>a img{height:46px!important;max-width:150px!important}.mira-topbar .mira-logo-static{--s:46px!important;height:46px!important}.mira-topbar .mira-logo-static img{height:46px!important}.mira-topbar .mira-wordmark{height:42px!important;max-width:140px!important}.mira-topbar .mira-nav .mira-lang-btn{width:100%!important}}
@media(max-width:480px){.mira-topbar>a{gap:7px!important}.mira-topbar>a img{height:42px!important;max-width:118px!important}.mira-topbar .mira-logo-static{--s:42px!important;height:42px!important}.mira-topbar .mira-logo-static img{height:42px!important;max-width:52px!important}.mira-topbar .mira-wordmark{height:38px!important;max-width:104px!important}}
@media(max-width:360px){.mira-topbar>a img{max-width:96px!important}.mira-topbar .mira-wordmark{max-width:88px!important}}
`;document.head.appendChild(s);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(fix,30));else setTimeout(fix,30);})();

/* Mira legal safeguards v15: footer links, form consent, honest claims */
(()=>{const run=()=>{
const footer=document.querySelector('footer');
if(footer&&!footer.querySelector('.mira-legal-links')){const d=document.createElement('div');d.className='mira-legal-links';d.style.cssText='display:flex;flex-wrap:wrap;gap:8px 18px;justify-content:center;align-items:center;padding:14px 16px;margin-top:10px;border-top:1px solid rgba(127,160,140,.35);font-size:14px';d.innerHTML='<a href="/privacy.html" style="color:inherit;text-decoration:underline;min-height:44px;display:inline-flex;align-items:center">Privacy Policy · গোপনীয়তা নীতি</a><a href="/terms.html" style="color:inherit;text-decoration:underline;min-height:44px;display:inline-flex;align-items:center">Terms · শর্তাবলি</a>';footer.appendChild(d);}
document.querySelectorAll('form').forEach(form=>{if(form.querySelector('.mira-consent'))return;const label=document.createElement('label');label.className='mira-consent';label.style.cssText='display:flex;gap:10px;align-items:flex-start;margin:14px 0;font-size:15px;line-height:1.5;cursor:pointer;text-align:left';const cb=document.createElement('input');cb.type='checkbox';cb.name='privacy_terms_consent';cb.value='agreed';cb.required=true;cb.style.cssText='width:22px;height:22px;min-width:22px;margin-top:2px;accent-color:#07823f';const span=document.createElement('span');span.innerHTML='আমি <a href="/privacy.html" target="_blank" rel="noopener">গোপনীয়তা নীতি</a> ও <a href="/terms.html" target="_blank" rel="noopener">শর্তাবলিতে</a> সম্মত / I agree to the Privacy Policy and Terms.';label.appendChild(cb);label.appendChild(span);const submit=form.querySelector('button[type="submit"],input[type="submit"],button:not([type])');if(submit)form.insertBefore(label,submit);else form.appendChild(label);form.removeAttribute('novalidate');form.addEventListener('submit',e=>{if(!cb.checked){e.preventDefault();e.stopImmediatePropagation();cb.setCustomValidity('অনুগ্রহ করে গোপনীয়তা নীতি ও শর্তাবলিতে সম্মত হোন / Please agree to the Privacy Policy and Terms.');cb.reportValidity();cb.focus();}else{cb.setCustomValidity('');}},true);cb.addEventListener('change',()=>cb.setCustomValidity(''));});
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||['SCRIPT','STYLE','TEXTAREA'].includes(p.tagName))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT;}});const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(n=>{let t=n.nodeValue;const o=t;t=t.replace(/Verified Service/gi,'Mira International Service').replace(/ভেরিফাইড সার্ভিস/g,'Mira International সার্ভিস').replace(/100%\s*(?:guarantee|গ্যারান্টি)/gi,'যত্নসহকারে সার্ভিস');if(t!==o)n.nodeValue=t;});
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,40));else setTimeout(run,40);})();

/* Mira honest-claims checklist v15 */
(()=>{const run=()=>{const reps=[
[/স্বচ্ছ রেট চার্ট/g,'কাজ দেখে হিসাব জানানো হবে'],[/Transparent Rate Chart/gi,'Estimate after seeing the job'],[/Rate Chart/gi,'Estimate after seeing the job'],[/রেট চার্ট/g,'কাজ দেখে হিসাব জানানো হবে'],
[/অভিজ্ঞ টিম/g,'আমাদের টিম'],[/Experienced Team/gi,'Our Team'],[/অভিজ্ঞ ইলেকট্রিশিয়ান/g,'ইলেকট্রিশিয়ান'],[/experienced electrician/gi,'electrician'],[/অভিজ্ঞ টেকনিশিয়ান/g,'টেকনিশিয়ান'],[/experienced technician/gi,'technician'],
[/NID\s*যাচাইকৃত\s*/g,''],[/NID[- ]verified\s*/gi,''],[/যাচাইকৃত টেকনিশিয়ান/g,'টেকনিশিয়ান'],[/verified technician/gi,'technician'],
[/সরকার অনুমোদিত\s*/g,''],[/government[- ]approved\s*/gi,''],[/লাইসেন্সপ্রাপ্ত\s*/g,''],[/লাইসেন্সধারী কোম্পানি/g,'কোম্পানি'],[/নিবন্ধিত কোম্পানি/g,'কোম্পানি'],[/registered company/gi,'company'],
[/১০০%\s*গ্যারান্টি/g,'যত্নসহকারে সার্ভিস'],[/100%\s*guarantee/gi,'careful service'],[/সবচেয়ে সস্তা/g,'ন্যায্য হিসাব'],[/cheapest/gi,'fair estimate'],[/lowest price/gi,'fair estimate'],
[/২৪\/৭\s*সেবা/g,'যোগাযোগ করে সেবা'],[/24\/7\s*service/gi,'service by appointment'],[/24\/7/g,'by appointment'],[/২৪\/৭/g,'যোগাযোগ করে'],
[/ভারতেও সেবা দিচ্ছি/g,'ভবিষ্যতে ভারতে সেবা দেওয়ার পরিকল্পনা রয়েছে'],[/ভারতে সেবা দিচ্ছি/g,'ভবিষ্যতে ভারতে সেবা দেওয়ার পরিকল্পনা রয়েছে'],[/serving in India/gi,'planning to serve in India in future'],[/service in India/gi,'future plan for India']
];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||['SCRIPT','STYLE','TEXTAREA'].includes(p.tagName))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT;}});const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(n=>{let t=n.nodeValue;const o=t;reps.forEach(r=>{t=t.replace(r[0],r[1]);});if(t!==o)n.nodeValue=t;});
document.querySelectorAll('option').forEach(o=>{if(/^\s*(India|ভারত)\s*$/i.test(o.textContent||''))o.remove();});
document.querySelectorAll('meta[name="keywords"],meta[name="description"]').forEach(m=>{let c=m.getAttribute('content')||'';c=c.replace(/,?\s*electrician India/gi,'').replace(/Verified Service/gi,'Mira International Service');m.setAttribute('content',c);});
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,50));else setTimeout(run,50);})();

/* Mira top bar/legal v16 polish */
(()=>{const run=()=>{const s=document.createElement('style');s.textContent=`.mira-topbar{justify-content:flex-start!important}.mira-topbar .mira-nav{margin-left:auto!important}.mira-topbar .mira-actions{margin-left:14px!important}.mira-topbar>a img,.mira-topbar .mira-logo-static img{height:56px!important;max-width:210px!important}.mira-topbar .mira-wordmark{display:block!important;height:50px!important}@media(max-width:920px){.mira-topbar .mira-actions{margin-left:auto!important}.mira-topbar>a img,.mira-topbar .mira-logo-static img{height:48px!important;max-width:160px!important}}@media(max-width:480px){.mira-topbar>a img,.mira-topbar .mira-logo-static img{height:44px!important;max-width:128px!important}}`;document.head.appendChild(s);
document.querySelectorAll('option').forEach(o=>{if(/India|ভারত/.test(o.textContent||''))o.remove();});
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);ns.forEach(n=>{let t=n.nodeValue;const o=t;t=t.replace(/দীর্ঘ অভিজ্ঞতা/g,'যত্ন ও দায়িত্ব').replace(/\(A, B or C licence category\) \(A, B or C category\)/g,'(A, B or C licence category)');if(t!==o)n.nodeValue=t;});
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,60));else setTimeout(run,60);})();

/* Mira top bar v17 alignment */
(()=>{const run=()=>{const h=document.querySelector('header.mira-topbar');if(!h)return;const nav=h.querySelector('.mira-nav');const act=h.querySelector('.mira-actions');if(nav&&window.innerWidth>920){nav.style.setProperty('margin-left','auto','important');nav.style.setProperty('margin-right','0','important');}if(act)act.style.setProperty('margin-left','14px','important');h.querySelectorAll('.mira-wm-wrap').forEach(e=>e.style.setProperty('display','none','important'));const s=document.createElement('style');s.textContent='@media(max-width:920px){.mira-topbar .mira-actions{margin-left:auto!important}}';document.head.appendChild(s);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,70));else setTimeout(run,70);window.addEventListener('resize',()=>setTimeout(run,50));})();

/* Mira top bar v18 logo/menu fix */
(()=>{const run=()=>{const h=document.querySelector('header.mira-topbar');if(!h)return;h.querySelectorAll('.mira-wm-wrap').forEach(e=>{e.style.setProperty('display','flex','important');e.style.setProperty('align-items','center','important');});h.querySelectorAll('.mira-brand-name').forEach(e=>{e.style.setProperty('color','#10233f','important');e.style.setProperty('-webkit-text-fill-color','#10233f','important');});h.querySelectorAll('.mira-brand-tag').forEach(e=>e.style.setProperty('color','#07823f','important'));const nav=h.querySelector('.mira-nav');if(nav&&window.innerWidth>920){nav.style.setProperty('position','static','important');nav.style.setProperty('margin-left','auto','important');nav.style.setProperty('margin-right','0','important');nav.style.setProperty('flex','0 0 auto','important');}const act=h.querySelector('.mira-actions');if(act){act.style.setProperty('position','static','important');act.style.setProperty('margin-left','14px','important');}};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,80));else setTimeout(run,80);})();

/* Mira top bar v19 logo */
(()=>{const run=()=>{const s=document.createElement('style');s.textContent=`.mira-topbar .mira-brand-lockup,.mira-topbar>a{overflow:visible!important}.mira-topbar .mira-logo-static{--s:54px!important;width:54px!important;height:54px!important;flex:0 0 54px!important}.mira-topbar .mira-logo-static img{width:100%!important;height:100%!important;max-width:none!important;object-fit:contain!important}.mira-topbar .mira-wordmark{display:block!important;height:46px!important;width:auto!important;max-width:170px!important}.mira-topbar .mira-wm-wrap{display:flex!important;align-items:center!important}.mira-topbar .mira-logo-static{display:none!important}@media(max-width:920px){.mira-topbar .mira-logo-static{--s:48px!important;width:48px!important;height:48px!important;flex-basis:48px!important}}@media(max-width:480px){.mira-topbar .mira-logo-static{--s:44px!important;width:44px!important;height:44px!important;flex-basis:44px!important}}`;document.head.appendChild(s);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,90));else setTimeout(run,90);})();

/* Mira top bar v20 logo unclipped */
(()=>{const run=()=>{const h=document.querySelector('header.mira-topbar');if(!h)return;h.querySelectorAll('.mira-wordmark').forEach(img=>{img.style.setProperty('clip-path','none','important');img.style.setProperty('animation','none','important');img.style.setProperty('height','40px','important');img.style.setProperty('width','auto','important');img.style.setProperty('max-width','150px','important');img.style.setProperty('object-fit','contain','important');});};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,100));else setTimeout(run,100);})();

/* Mira top bar v21 circular logo */
(()=>{const run=()=>{const s=document.createElement('style');s.textContent=`.mira-topbar .mira-wordmark{display:none!important}.mira-topbar .mira-wm-wrap{display:none!important}.mira-topbar .mira-logo-static{display:grid!important;--s:50px!important;width:50px!important;height:50px!important;flex:0 0 50px!important}.mira-topbar .mira-logo-static img{width:100%!important;height:100%!important;max-width:none!important;object-fit:contain!important}@media(max-width:480px){.mira-topbar .mira-logo-static{--s:44px!important;width:44px!important;height:44px!important;flex-basis:44px!important}}`;document.head.appendChild(s);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,110));else setTimeout(run,110);})();

/* Mira pro trending v22: original rectangular wordmark (NOT circle), white sticky top bar, pro body, legal kept */
(()=>{const run=()=>{const h=document.querySelector('header.mira-topbar');if(!h||document.getElementById('mira-pro-v22'))return;
const s=document.createElement('style');s.id='mira-pro-v22';s.textContent=`
html{scroll-behavior:smooth}
body{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;background:#f6faf7;color:#0d2419}
::selection{background:#059669;color:#fff}
#mira-progress{position:fixed;top:0;left:0;height:3px;width:0;z-index:10001;background:linear-gradient(90deg,#065f46,#10b981,#facc15);border-radius:0 99px 99px 0}
header.mira-topbar{position:sticky!important;top:0!important;z-index:9999!important;display:flex!important;align-items:center!important;gap:26px!important;min-height:82px!important;padding:8px clamp(16px,3.2vw,44px)!important;background:rgba(255,255,255,.96)!important;backdrop-filter:blur(16px) saturate(1.5);-webkit-backdrop-filter:blur(16px) saturate(1.5);border-bottom:1px solid #e3efe7!important;box-shadow:0 6px 28px rgba(6,61,36,.08)!important}
header.mira-topbar.mira-scrolled{box-shadow:0 14px 38px rgba(6,61,36,.16)!important}
.mira-topbar .mira-logo-static,.mira-topbar .mira-bolt,.mira-topbar .mira-logo-slice,.mira-topbar .mira-brand-name,.mira-topbar .mira-brand-tag{display:none!important}
.mira-topbar .mira-brand-lockup,.mira-topbar>a{display:inline-flex!important;align-items:center!important;flex:0 0 auto!important;overflow:visible!important;padding:0!important;margin:0!important;background:transparent!important;border:0!important;box-shadow:none!important}
.mira-topbar .mira-wm-wrap{display:flex!important;align-items:center!important;width:202px!important;height:66px!important;overflow:hidden!important;background:#fff!important;border:0!important;border-left:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important}
.mira-topbar .mira-wordmark{display:block!important;width:202px!important;height:66px!important;max-width:none!important;object-fit:contain!important;object-position:center!important;border-radius:0!important;clip-path:none!important;filter:none!important;opacity:1!important;transform:scale(1.38)!important;animation:none!important;background:#fff!important}
.mira-topbar .mira-nav{display:flex!important;align-items:center!important;gap:4px!important;margin-left:auto!important;overflow:visible!important}
.mira-topbar .mira-nav a{color:#063d24!important;font-weight:800!important;font-size:15.5px!important;letter-spacing:.01em!important;text-decoration:none!important;padding:11px 15px!important;border-radius:999px!important;transition:all .22s ease!important;white-space:nowrap!important}
.mira-topbar .mira-nav a:hover,.mira-topbar .mira-nav a:focus-visible{background:#e7f6ec!important;color:#047857!important;transform:translateY(-1px)}
.mira-topbar .mira-actions{display:flex!important;align-items:center!important;gap:10px!important;margin-left:6px!important}
.mira-topbar .mira-call-btn,header.mira-topbar a[href^="tel:"]{display:inline-flex!important;align-items:center!important;gap:8px!important;background:linear-gradient(135deg,#10b981,#065f46)!important;color:#fff!important;font-weight:900!important;padding:12px 21px!important;border-radius:999px!important;text-decoration:none!important;box-shadow:0 10px 24px rgba(5,150,105,.34)!important;transition:all .22s ease!important;white-space:nowrap!important}
.mira-topbar .mira-call-btn:hover,header.mira-topbar a[href^="tel:"]:hover{transform:translateY(-2px);box-shadow:0 16px 30px rgba(5,150,105,.4)!important}
.mira-topbar .mira-lang-btn{border:1.5px solid #cfe5d7!important;background:#fff!important;color:#063d24!important;font-weight:800!important;padding:10px 15px!important;border-radius:999px!important;cursor:pointer;transition:all .2s ease}
.mira-topbar .mira-lang-btn:hover{border-color:#059669!important;background:#ecfdf5!important}
.mira-topbar .mira-menu-btn{background:#063d24!important;color:#fff!important;border:0!important;border-radius:14px!important;padding:11px 14px!important;font-weight:900!important;cursor:pointer}
main h1,main h2,.hero h1,.corp-hero h1{letter-spacing:-.025em!important;line-height:1.08!important}
main section{scroll-margin-top:96px}
.card,.pillar,.quote-card,.service-card,.stat,main article{border-radius:24px!important;border:1px solid rgba(6,61,36,.08)!important;box-shadow:0 10px 34px rgba(6,61,36,.07)!important;transition:transform .28s ease,box-shadow .28s ease!important}
.card:hover,.pillar:hover,.quote-card:hover,.service-card:hover,main article:hover{transform:translateY(-6px);box-shadow:0 24px 48px rgba(6,61,36,.14)!important}
.btn,.button,main button[type=submit],form button{border-radius:999px!important;font-weight:900!important;transition:transform .22s ease,box-shadow .22s ease!important}
.btn:hover,.button:hover,form button:hover{transform:translateY(-2px)}
input,select,textarea{border-radius:14px!important;transition:border-color .2s ease,box-shadow .2s ease!important}
input:focus,select:focus,textarea:focus{outline:0!important;border-color:#059669!important;box-shadow:0 0 0 4px rgba(16,185,129,.18)!important}
footer{background:linear-gradient(160deg,#04251a,#065f46 58%,#043325)!important}
footer img{border-radius:0!important}
.mira-reveal{opacity:0;transform:translateY(26px) scale(.995);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}
.mira-reveal.mira-in{opacity:1;transform:none}
@media(max-width:1080px){.mira-topbar .mira-nav a{padding:10px 10px!important;font-size:14.5px!important}.mira-topbar .mira-wm-wrap,.mira-topbar .mira-wordmark{width:176px!important;height:60px!important}}
@media(max-width:920px){header.mira-topbar{min-height:72px!important;gap:12px!important;padding:6px 14px!important}.mira-topbar .mira-wm-wrap,.mira-topbar .mira-wordmark{width:158px!important;height:56px!important}.mira-topbar .mira-nav{display:none!important}.mira-topbar .mira-actions{margin-left:auto!important}.mira-topbar .mira-call-btn,header.mira-topbar a[href^="tel:"]{padding:10px 15px!important;font-size:14px!important}}
@media(max-width:480px){.mira-topbar .mira-wm-wrap,.mira-topbar .mira-wordmark{width:132px!important;height:50px!important}.mira-topbar .mira-lang-btn{padding:9px 11px!important}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.mira-reveal{opacity:1;transform:none;transition:none}*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;document.head.appendChild(s);
h.querySelectorAll('.mira-logo-static,.mira-bolt,.mira-logo-slice').forEach(e=>e.remove());
const wm=h.querySelector('.mira-wordmark');if(wm){wm.src='/9FB2851C-3DA1-46D5-91E1-4BC1E25F5438-photo-BF51F16A-7503-467E-85CF-BC985C8406DC.jpg';wm.alt='MIRA INTERNATIONAL';}
let calls=0;h.querySelectorAll('a,span,div,p,li').forEach(e=>{const href=(e.getAttribute&&e.getAttribute('href'))||'';const t=(e.textContent||'').trim();
if(/^mailto:/i.test(href)||/facebook\.com|instagram\.com|youtube\.com|linkedin\.com|twitter\.com|x\.com|wa\.me|whatsapp/i.test(href)){e.style.display='none';return;}
if(/^tel:/i.test(href)){calls++;if(calls>1)e.style.display='none';return;}
if(e.children.length===0&&/quotation|get a quote|কোটেশন|@|road\s*17|uttara,?\s*dhaka|\+?880\s?1\d{3}/i.test(t)&&!e.closest('.mira-brand-lockup'))e.style.display='none';});
const bar=document.createElement('div');bar.id='mira-progress';document.body.appendChild(bar);
const onScroll=()=>{const y=scrollY;h.classList.toggle('mira-scrolled',y>12);const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?Math.min(100,y/max*100):0)+'%';};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const items=document.querySelectorAll('main section,main article,.card,.pillar,.quote-card,.service-card');
items.forEach(e=>e.classList.add('mira-reveal'));
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('mira-in');io.unobserve(x.target);}}),{threshold:.06});items.forEach(e=>io.observe(e));}else items.forEach(e=>e.classList.add('mira-in'));
setTimeout(()=>items.forEach(e=>e.classList.add('mira-in')),2600);
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,80));else setTimeout(run,80);})();

/* Mira premium motion graphics v23: attractive, pro, not cheap */
(()=>{const run=()=>{if(document.getElementById('mira-motion-v23'))return;const s=document.createElement('style');s.id='mira-motion-v23';s.textContent=`
@keyframes miraFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes miraOrb{0%{transform:translate(0,0) scale(1)}50%{transform:translate(46px,-34px) scale(1.14)}100%{transform:translate(-30px,26px) scale(.94)}}
@keyframes miraShine{0%{transform:translateX(-160%) skewX(-18deg)}55%,100%{transform:translateX(240%) skewX(-18deg)}}
@keyframes miraGradient{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes miraPulseRing{0%{box-shadow:0 0 0 0 rgba(16,185,129,.45)}70%{box-shadow:0 0 0 16px rgba(16,185,129,0)}100%{box-shadow:0 0 0 0 rgba(16,185,129,0)}}
@keyframes miraBarGrow{0%,100%{transform:scaleX(.72)}50%{transform:scaleX(1)}}
.mira-orb{position:absolute;border-radius:50%;pointer-events:none;filter:blur(2px);opacity:.55;z-index:0;animation:miraOrb 13s ease-in-out infinite alternate}
.mira-orb-a{width:340px;height:340px;right:-90px;top:-120px;background:radial-gradient(circle,rgba(52,211,153,.55),rgba(52,211,153,0) 68%)}
.mira-orb-b{width:260px;height:260px;left:-80px;bottom:-110px;background:radial-gradient(circle,rgba(250,204,21,.4),rgba(250,204,21,0) 68%);animation-delay:-4s}
.mira-orb-c{width:180px;height:180px;left:44%;top:12%;background:radial-gradient(circle,rgba(56,189,248,.38),rgba(56,189,248,0) 68%);animation-delay:-8s}
.mira-hero-motion{position:relative!important;overflow:hidden!important;isolation:isolate}
.mira-hero-motion>*{position:relative;z-index:1}
.hero h1,.corp-hero h1,main>section:first-of-type h1{background:linear-gradient(92deg,#fff 18%,#a7f3d0 42%,#fde68a 58%,#fff 82%);background-size:220% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:miraGradient 7s ease infinite}
main section h2{position:relative;padding-bottom:14px}
main section h2::after{content:'';position:absolute;left:0;bottom:0;width:76px;height:4px;border-radius:99px;background:linear-gradient(90deg,#065f46,#10b981,#facc15);transform-origin:left;animation:miraBarGrow 3.6s ease-in-out infinite}
.mira-topbar .mira-nav a{position:relative}
.mira-topbar .mira-nav a::after{content:'';position:absolute;left:15px;right:15px;bottom:6px;height:3px;border-radius:99px;background:linear-gradient(90deg,#059669,#facc15);transform:scaleX(0);transform-origin:left;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.mira-topbar .mira-nav a:hover::after,.mira-topbar .mira-nav a.mira-active::after{transform:scaleX(1)}
.mira-call-btn,.btn,.button,main button[type=submit],form button{position:relative!important;overflow:hidden!important}
.mira-call-btn::after,.btn::after,.button::after{content:'';position:absolute;top:0;bottom:0;width:42%;left:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);animation:miraShine 3.8s ease-in-out infinite;pointer-events:none}
.card,.pillar,.quote-card,.service-card,main article{position:relative;overflow:hidden;will-change:transform}
.card::before,.pillar::before,.quote-card::before,.service-card::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,#065f46,#10b981,#facc15);transform:scaleX(0);transform-origin:left;transition:transform .45s cubic-bezier(.2,.8,.2,1);z-index:2}
.card:hover::before,.pillar:hover::before,.quote-card:hover::before,.service-card:hover::before{transform:scaleX(1)}
.card img,.pillar img,main article img{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.card:hover img,.pillar:hover img,main article:hover img{transform:scale(1.05)}
.stat strong,.stat b{background:linear-gradient(90deg,#065f46,#10b981,#d97706);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:miraGradient 6s ease infinite}
footer a{transition:transform .25s ease,color .25s ease;display:inline-block}
footer a:hover{transform:translateX(4px);color:#a7f3d0!important}
a[href*="wa.me"],a[href*="whatsapp"]{animation:miraPulseRing 2.6s ease-out infinite}
.mira-float{animation:miraFloat 5.5s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){.mira-orb,.mira-float{display:none}*{animation:none!important}}
`;document.head.appendChild(s);
const hero=document.querySelector('.corp-hero,.hero,main>section');if(hero&&!hero.querySelector('.mira-orb')){hero.classList.add('mira-hero-motion');['a','b','c'].forEach(k=>{const o=document.createElement('span');o.className='mira-orb mira-orb-'+k;o.setAttribute('aria-hidden','true');hero.appendChild(o);});}
document.querySelectorAll('.card,.pillar,.quote-card,.service-card').forEach((c,i)=>{c.style.transitionDelay=((i%4)*55)+'ms';
if(matchMedia('(hover:hover)').matches){c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateX('+(-y*4).toFixed(2)+'deg) rotateY('+(x*5).toFixed(2)+'deg) translateY(-6px)';});c.addEventListener('mouseleave',()=>{c.style.transform='';});}});
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,140));else setTimeout(run,140);})();
