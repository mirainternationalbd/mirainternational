/* Mira International — Sample 2: Premium Float (3D float / tilt / depth) */
(() => {
  const SRC = '/mira-logo-final-transparent.png?v=premium-float-2';
  if (document.querySelector('.mira-logo-3d')) return;

  // Favicon + touch icon: final transparent high-res logo
  document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="shortcut icon"]').forEach(n => n.remove());
  [['icon','image/png'],['shortcut icon','image/png'],['apple-touch-icon','image/png']].forEach(([rel,type]) => {
    const l = document.createElement('link'); l.rel = rel; l.type = type; l.href = SRC; document.head.appendChild(l);
  });

  const style = document.createElement('style');
  style.textContent = `
    .mira-brand-lockup{display:inline-flex!important;align-items:center!important;gap:12px!important;text-decoration:none!important}
    .mira-logo-3d{--s:54px;width:var(--s);height:var(--s);flex:0 0 auto;display:grid;place-items:center;border-radius:16px;
      background:linear-gradient(145deg,rgba(255,255,255,.99),rgba(224,246,255,.94) 55%,rgba(220,255,238,.94));
      box-shadow:0 16px 30px rgba(0,0,0,.38),0 5px 12px rgba(0,212,255,.28),inset 0 1px 0 #fff,inset 0 -8px 16px rgba(0,119,182,.12);
      perspective:800px;transform-style:preserve-3d;animation:miraPremiumFloat 5.5s ease-in-out infinite;will-change:transform;cursor:pointer}
    .mira-logo-3d img{width:94%;height:94%;object-fit:contain;display:block;pointer-events:none;
      filter:drop-shadow(0 9px 10px rgba(4,47,86,.38));transform:translateZ(30px);animation:miraLogoTilt 5.5s ease-in-out infinite}
    .mira-logo-3d.is-tilting{animation:none;transition:transform .18s ease-out}
    .mira-footer-lockup{display:flex;flex-direction:column;align-items:center;gap:10px;margin:6px auto 20px;text-align:center}
    .mira-footer-lockup .mira-logo-3d{--s:88px;border-radius:24px}
    .mira-footer-name{color:#fff;font-weight:800;font-size:22px;letter-spacing:.2px;line-height:1.15}
    .mira-footer-tag{color:#bfe9ff;font-size:13px;letter-spacing:.14em;text-transform:uppercase}
    @keyframes miraPremiumFloat{0%,100%{transform:translateY(0) rotateX(7deg) rotateY(-11deg)}50%{transform:translateY(-7px) rotateX(-5deg) rotateY(13deg)}}
    @keyframes miraLogoTilt{0%,100%{transform:translateZ(30px) rotateY(5deg)}50%{transform:translateZ(42px) rotateY(-6deg) scale(1.03)}}
    @media(max-width:640px){.mira-logo-3d{--s:46px;border-radius:13px}.mira-footer-lockup .mira-logo-3d{--s:76px}}
    @media(prefers-reduced-motion:reduce){.mira-logo-3d,.mira-logo-3d img{animation:none!important}}
  `;
  document.head.appendChild(style);

  const makeLogo = () => {
    const wrap = document.createElement('span'); wrap.className = 'mira-logo-3d'; wrap.setAttribute('aria-hidden','true');
    const img = document.createElement('img'); img.src = SRC; img.alt = ''; img.decoding = 'async'; wrap.appendChild(img);
    wrap.addEventListener('pointermove', e => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      wrap.classList.add('is-tilting');
      wrap.style.transform = `translateY(-6px) rotateX(${(-y*22).toFixed(1)}deg) rotateY(${(x*26).toFixed(1)}deg) scale(1.06)`;
    });
    wrap.addEventListener('pointerleave', () => { wrap.classList.remove('is-tilting'); wrap.style.transform = ''; });
    return wrap;
  };

  const apply = () => {
    // Header: first Mira International brand link near the top
    const brand = [...document.querySelectorAll('header a,.brand,a')].find(a =>
      /Mira\s*International/i.test(a.textContent || '') && a.getBoundingClientRect().top < 220);
    if (brand && !brand.querySelector('.mira-logo-3d')) {
      brand.classList.add('mira-brand-lockup');
      brand.setAttribute('aria-label','Mira International — home');
      [...brand.childNodes].forEach(n => { if (n.nodeType === 3) n.textContent = n.textContent.replace(/[⚡\u26A1]/g,'').trim(); });
      brand.prepend(makeLogo());
    }
    // Footer: centered premium lockup above existing footer content
    const footer = document.querySelector('footer');
    if (footer && !footer.querySelector('.mira-footer-lockup')) {
      const lock = document.createElement('div'); lock.className = 'mira-footer-lockup';
      lock.appendChild(makeLogo());
      const name = document.createElement('div'); name.className = 'mira-footer-name'; name.textContent = 'Mira International'; lock.appendChild(name);
      const tag = document.createElement('div'); tag.className = 'mira-footer-tag'; tag.textContent = 'Power • Safety • Reliability'; lock.appendChild(tag);
      footer.prepend(lock);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
