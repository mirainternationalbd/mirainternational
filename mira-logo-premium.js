/* Mira International — pro UI header: logo beside MIRA INTERNATIONAL (caps). Still until click/tap. Footer/favicon static. */
(() => {
  const SRC = '/mira-logo-ultra-hq.png?v=ultra-static-2';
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
    @media(prefers-reduced-motion:reduce){.mira-brand-lockup.mira-animating,.mira-brand-lockup.mira-animating .mira-logo-static,.mira-brand-lockup.mira-animating .mira-bolt,.mira-brand-lockup.mira-animating::after{animation:none!important}}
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
