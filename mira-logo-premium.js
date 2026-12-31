/* Mira International — ultra HQ static transparent logo, balanced size, no animation */
(() => {
  const SRC = '/mira-logo-ultra-hq.png?v=ultra-static-1';
  if (document.querySelector('.mira-logo-static')) return;
  document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="shortcut icon"]').forEach(n => n.remove());
  ['icon','shortcut icon','apple-touch-icon'].forEach(rel => {
    const l = document.createElement('link'); l.rel = rel; l.type = 'image/png'; l.href = SRC; document.head.appendChild(l);
  });
  const style = document.createElement('style');
  style.textContent = `
    .mira-brand-lockup{display:inline-flex!important;align-items:center!important;gap:10px!important;text-decoration:none!important}
    .mira-logo-static{--s:48px;width:var(--s);height:var(--s);flex:0 0 auto;display:grid;place-items:center;border-radius:13px;background:linear-gradient(145deg,#ffffff,#e7f6ff 58%,#e2fff0);box-shadow:0 6px 14px rgba(0,0,0,.28),inset 0 1px 0 #fff;animation:none!important;transition:none!important;transform:none!important}
    .mira-logo-static img{width:94%;height:94%;object-fit:contain;display:block;animation:none!important;transition:none!important;transform:none!important}
    .mira-footer-lockup{display:flex;flex-direction:column;align-items:center;gap:8px;margin:4px auto 16px;text-align:center}
    .mira-footer-lockup .mira-logo-static{--s:72px;border-radius:18px}
    .mira-footer-name{color:#fff;font-weight:800;font-size:20px;line-height:1.15}
    .mira-footer-tag{color:#bfe9ff;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
    @media(max-width:640px){.mira-logo-static{--s:42px;border-radius:11px}.mira-footer-lockup .mira-logo-static{--s:64px}}
  `;
  document.head.appendChild(style);
  const makeLogo = () => {
    const wrap = document.createElement('span'); wrap.className = 'mira-logo-static'; wrap.setAttribute('aria-hidden','true');
    const img = document.createElement('img'); img.src = SRC; img.alt = ''; img.decoding = 'async'; wrap.appendChild(img); return wrap;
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
