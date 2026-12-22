/* Reuse the site's existing navigation and language controls. */
(() => {
  const header = document.querySelector('.topbar');
  const row = header?.querySelector('.nav');
  const nav = row?.querySelector('.nav-links');
  const language = row?.querySelector('.language-switcher');
  if (!row || !nav || !language || row.querySelector('.baggots-menu-toggle')) return;
  const mq = matchMedia('(max-width:899px)');
  const navSlot = document.createComment('navigation position');
  const langSlot = document.createComment('language position');
  nav.before(navSlot); language.before(langSlot);
  const toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'baggots-menu-toggle';
  toggle.setAttribute('aria-controls','baggots-mobile-panel');
  toggle.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';
  const panel = document.createElement('div');
  panel.id = 'baggots-mobile-panel'; panel.className = 'baggots-menu-panel';
  const overlay = document.createElement('div');
  overlay.className = 'baggots-menu-overlay'; overlay.setAttribute('aria-hidden','true');
  row.append(toggle, overlay, panel);
  document.body.classList.add('baggots-menu-ready');
  let open = false, previousInert = [];
  function label() {
    const en = document.documentElement.lang === 'en';
    toggle.setAttribute('aria-label', open ? (en?'Close menu':'Закрыть меню') : (en?'Open menu':'Открыть меню'));
    toggle.setAttribute('aria-expanded',String(open));
  }
  function setOpen(value, restore = true) {
    open = value && mq.matches;
    document.body.classList.toggle('baggots-menu-open',open);
    panel.inert = !open; label();
    if (open) {
      previousInert = [...document.body.children].filter(el=>el!==header && !['SCRIPT','STYLE'].includes(el.tagName)).concat([...row.children].filter(el=>![toggle,panel,overlay].includes(el))).map(el=>[el,el.inert]);
      previousInert.forEach(([el])=>el.inert=true);
      toggle.focus();
    } else {
      previousInert.forEach(([el,was])=>el.inert=was); previousInert=[];
      if (restore && mq.matches) toggle.focus({preventScroll:true});
    }
  }
  function layout() {
    setOpen(false,false);
    if (mq.matches) { panel.append(nav,language); }
    else { navSlot.after(nav); langSlot.after(language); }
  }
  toggle.addEventListener('click',()=>setOpen(!open));
  overlay.addEventListener('click',()=>setOpen(false));
  nav.addEventListener('click',e=>{ if(e.target.closest('a') && open) setOpen(false); });
  document.addEventListener('keydown',e=>{
    if(!open) return;
    if(e.key==='Escape'){ e.preventDefault(); setOpen(false); }
    if(e.key==='Tab'){
      const items=[toggle,...panel.querySelectorAll('a[href],button:not([disabled])')];
      const first=items[0],last=items[items.length-1];
      if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  function active(){nav.querySelectorAll('a[href^="#"]').forEach(a=>{if(a.hash===location.hash && location.hash) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');});}
  window.addEventListener('hashchange',active);
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  mq.addEventListener('change',layout); layout(); active();
})();
