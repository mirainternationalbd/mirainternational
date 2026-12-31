/* Mira International — ultra HQ static logo on clean white circular badge, no animation */
(() => {
  const SRC = '/mira-logo-ultra-hq.png?v=ultra-static-2';
  if (document.querySelector('.mira-logo-static')) return;
  document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="shortcut icon"]').forEach(n => n.remove());
  ['icon','shortcut icon','apple-touch-icon'].forEach(rel => {
    const l = document.createElement('link'); l.rel = rel; l.type = 'image/png'; l.href = SRC; document.head.appendChild(l);
  });
  const style = document.createElement('style');
  style.textContent = `
    header{overflow:visible!important}
    .mira-brand-lockup{display:inline-flex!important;align-items:center!important;gap:11px!important;text-decoration:none!important}
    .mira-logo-static{--s:58px;width:var(--s)!important;height:var(--s)!important;min-width:var(--s)!important;flex:0 0 auto!important;display:grid!important;place-items:center!important;border-radius:50%!important;background:#ffffff!important;background-color:#ffffff!important;border:2px solid #ffffff!important;padding:3px!important;box-sizing:border-box!important;overflow:hidden!important;box-shadow:0 4px 14px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.35)!important;animation:none!important;transition:none!important;transform:none!important}
    .mira-logo-static img{width:100%!important;height:100%!important;object-fit:contain!important;display:block!important;background:#ffffff!important;border-radius:50%!important;animation:none!important;transition:none!important;transform:none!important}
    .mira-footer-lockup{display:flex;flex-direction:column;align-items:center;gap:8px;margin:4px auto 16px;text-align:center}
    .mira-footer-lockup .mira-logo-static{--s:80px}
    .mira-footer-name{color:#fff;font-weight:800;font-size:20px;line-height:1.15}
    .mira-footer-tag{color:#bfe9ff;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
    @media(max-width:640px){.mira-logo-static{--s:50px}.mira-footer-lockup .mira-logo-static{--s:68px}}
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
      brand.classList.add('mira-brand-lockup'); brand.setAttribute('aria-label','Mira International — home');
      [...brand.childNodes].forEach(n => { if (n.nodeType === 3) n.textContent = n.textContent.replace(/[\u26A1]/g,'').trim(); });
      brand.prepend(makeLogo());
    }
    const footer = document.querySelector('footer');
    if (footer && !footer.querySelector('.mira-footer-lockup')) {
      const lock = document.createElement('div'); lock.className = 'mira-footer-lockup'; lock.appendChild(makeLogo());
      const name = document.createElement('div'); name.className = 'mira-footer-name'; name.textContent = 'Mira International'; lock.appendChild(name);
      const tag = document.createElement('div'); tag.className = 'mira-footer-tag'; tag.textContent = 'Power • Safety • Reliability'; lock.appendChild(tag);
      footer.prepend(lock);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
