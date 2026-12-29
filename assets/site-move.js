(() => {
  'use strict';
  const oldHost = 'alisharafiiii.github.io';
  const oldPath = '/nabu-guides/';
  if (location.hostname !== oldHost) return;
  if (location.pathname !== '/nabu-guides' && !location.pathname.startsWith(oldPath)) return;

  let path = location.pathname === '/nabu-guides' ? '' : location.pathname.slice(oldPath.length);
  if (path === 'index.html') path = '';
  const destination = 'https://www.nabulines.com/nabuguides/' + path + location.search + location.hash;

  // Keep an existing watchlist accessible on the origin where the reader saved it.
  if (path === 'articles/arc-launch-fa.html') {
    let savedPlan = false;
    try { savedPlan = Boolean(localStorage.getItem('nabu.arc-launch.plan.v1')); } catch { /* Storage is optional. */ }
    if (savedPlan) {
      document.addEventListener('DOMContentLoaded', () => {
        const note = document.createElement('aside');
        note.setAttribute('role', 'note');
        note.setAttribute('dir', 'rtl');
        note.style.cssText = 'max-width:1100px;margin:18px auto;padding:16px 22px;border:1px solid #c7d8cd;border-radius:16px;background:#fffbed;color:#173b2b;font:inherit;line-height:1.9';
        note.append('این راهنما به آدرس جدید رفته. فهرست قبلی‌ات هنوز همین‌جاست؛ قبل از رفتن، از بخش واچ‌لیست دانلودش کن. ');
        const saved = document.createElement('a');
        saved.href = '#watchlist';
        saved.textContent = 'رفتن به فهرست قبلی';
        const moved = document.createElement('a');
        moved.href = destination;
        moved.textContent = 'بازکردن آدرس جدید';
        note.append(saved, ' · ', moved);
        document.body.prepend(note);
      }, { once: true });
      return;
    }
  }

  location.replace(destination);
})();

// Shared library gate. One browser unlock covers all guides.
// This is an honor-system follow prompt, not an X identity check.
(() => {
  'use strict';
  const config = {
    handle: 'nabu_lines', seconds: 9,
    // Article title, preview and destination default to the page's metadata and URL.
    // To override a specific page, add 'slug-en.html': {title, preview, url} below.
    overrides: {},
    resources: {
      'cloud-fa': 'downloads/first-ai-agent-beginners-guide-fa.pdf',
      'offline-fa': 'downloads/offline-ai-agent-guide-fa.pdf',
      'cloud-en': 'https://x.com/nabu_lines/status/2083629179724038522',
      'offline-en': 'https://x.com/nabu_lines/status/2083970762982003019',
      'langchain-en': 'https://x.com/nabu_lines/status/2085354137772818508'
    }
  };
  const base = new URL('../', document.currentScript.src);
  const path = location.pathname.slice(base.pathname.length);
  if (location.hostname === 'alisharafiiii.github.io') return;
  const article = /^articles\/[^/]+\.html$/.test(path);
  if (!article && path && path !== 'index.html') return;
  const resource = new URLSearchParams(location.search).get('read');
  const key = 'nabu.guides.unlocked.v1.' + config.handle;
  function unlocked() {
    try { return localStorage.getItem(key) === 'yes'; } catch { return false; }
  }
  function invite() {
    if (location.hostname !== 'www.nabulines.com') return;
    const script = document.createElement('script');
    script.src = new URL('assets/newsletter-invite.js?v=5', base);
    document.head.append(script);
  }
  const lock = document.createElement('style');
  if ((article || Object.hasOwn(config.resources, resource)) && !unlocked()) {
    lock.textContent = 'html:root{background:#101010!important;overflow:hidden!important}html:root body{opacity:0!important;pointer-events:none!important}';
    document.head.append(lock);
  }
  function init() {
    const meta = name => document.querySelector('meta[property="og:' + name + '"]')?.content;
    let item;
    if (article) {
      item = { title: meta('title') || document.title, preview: meta('image'), ...config.overrides[path.slice(9)] };
    } else {
      // Only route to real library links. Never redirect to a visitor-supplied URL.
      for (const link of document.querySelectorAll('.card a.language-link')) {
        const id = Object.keys(config.resources).find(k => config.resources[k] === link.getAttribute('href'));
        if (!id) continue;
        const card = link.closest('.card');
        if (id === resource) item = {title:card.querySelector('h3').textContent,preview:card.querySelector('img')?.src,url:link.href};
        if (!unlocked()) {
          link.href = new URL('?read=' + id, base);
          link.removeAttribute('target');
        }
      }
    }
    if (!item) { lock.remove(); invite(); return; }
    const share = 'https://x.com/intent/tweet?' + new URLSearchParams({text:item.title + ' via @' + config.handle,url:location.href});
    function reveal() {
      lock.remove();
      if (item.url) { location.replace(item.url); return; }
      const footer = document.querySelector('footer');
      if (footer) {
        const row = document.createElement('div');
        row.style.cssText = 'text-align:center;margin:32px auto;direction:ltr';
        const link = document.createElement('a');
        link.href = share;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Share this on X ↗';
        link.style.cssText = 'display:inline-block;padding:12px 20px;border-radius:30px;background:#171713;color:#fff;font:600 14px system-ui;text-decoration:none';
        row.append(link);
        footer.before(row);
      }
      invite();
    }
    if (unlocked()) { reveal(); return; }
    const host = document.createElement('div');
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `
      <style>
        :host{all:initial}
        *{box-sizing:border-box}
        dialog{border:0;padding:0;max-width:none;max-height:none;width:100%;height:100%;background:#101010;color:#faf8f1;font:16px/1.5 system-ui,sans-serif;direction:ltr;text-align:left;overscroll-behavior:contain}
        dialog::backdrop{background:#101010}
        section{width:min(100%,486px);padding:28px 22px;margin:auto;min-height:100%;display:flex;flex-direction:column;justify-content:center}
        nav,a,button,small{display:flex;align-items:center}
        nav{justify-content:space-between;margin-bottom:24px}
        a{color:inherit;text-decoration:none}
        nav a{font-size:14px;gap:6px;color:#ccc}
        b{font-size:19px;letter-spacing:-.9px}
        b span{font-weight:400} b i{color:#ffbd30}
        img{display:block;width:100%;aspect-ratio:5/2;object-fit:contain;background:#191919;border-radius:16px}
        small{margin-top:22px;gap:7px;font-size:11px;letter-spacing:1.6px;color:#ffc44b;font-weight:700}
        h1{font-size:clamp(24px,6.8vw,32px);line-height:1.12;letter-spacing:-.035em;margin:10px 0;text-wrap:balance}
        p{font-size:15px;color:#bbb;margin:0 0 22px}
        #follow,button{width:100%;min-height:52px;justify-content:center;gap:10px;border-radius:13px;font:650 16px system-ui;cursor:pointer}
        #follow{background:#ffc344;color:#14120e}
        #follow:hover{background:#ffd376}
        button{margin-top:10px;background:#faf8f1;color:#111;border:1px solid transparent}
        button:disabled{background:#1c1c1c;color:#999;border-color:#333;cursor:default}
        a:focus-visible,button:focus-visible{outline:3px solid #86bfff;outline-offset:4px}
        #back{width:auto;align-self:center;background:none;color:#ddd;font-size:14px;text-decoration:underline;min-height:36px;margin:0}
        [hidden]{display:none}
        output{font-size:13px;color:#bbb;text-align:center;min-height:22px;margin-top:14px}
      </style>
      <dialog lang="en" aria-labelledby="title" aria-describedby="hint">
        <section>
          <nav><a id="library">← All guides</a><b>nabu<span>guides</span><i>.</i></b></nav>
          <img alt="">
          <small><svg width="14" height="15" viewBox="0 0 16 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="7" width="12" height="9" rx="2"/><path d="M5 7V5a3 3 0 0 1 6 0v2M8 10v3"/></svg> UNLOCK THE LIBRARY</small>
          <h1 id="title" dir="auto"></h1>
          <p id="hint">Follow me on X, then come back here. One unlock opens every guide in this browser.</p>
          <a id="follow" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.1 8.1L23.3 22h-6.6l-5.2-7.3L5 22H1.8l8.2-9.3L1.9 2h6.8l4.7 6.2zM17.8 20h1.8L7.7 3.9H5.8z"/></svg><span></span></a>
          <button disabled>Continue →</button>
          <output role="status"></output>
          <button id="back" hidden>I’m back from X</button>
        </section>
      </dialog>`;
    const q = s => root.querySelector(s);
    q('#title').textContent = item.title;
    q('#library').href = new URL('#library', base);
    q('#follow').href = 'https://x.com/' + config.handle;
    q('#follow span').textContent = 'Follow @' + config.handle;
    const image = q('img');
    image.onerror = () => image.remove();
    if (item.preview) image.src = item.preview; else image.remove();
    const dialog = q('dialog'), next = q('button'), status = q('output');
    document.documentElement.append(host);
    dialog.addEventListener('cancel', e => { e.preventDefault(); location.assign(q('#library').href); });
    dialog.showModal();
    const events = new AbortController();
    const options = {signal:events.signal};
    let opened = false, away = false, timer, deadline;
    function finish() {
      events.abort();
      clearInterval(timer);
      dialog.close();
      host.remove();
      reveal();
    }
    function tick() {
      const left = Math.max(0,Math.ceil((deadline-Date.now())/1000));
      next.textContent = left ? 'Continue in ' + left + 's' : 'Continue →';
      if (!left) {
        clearInterval(timer);
        next.disabled = false;
        status.textContent = 'Ready when you are.';
      }
    }
    function leave() { if (opened) away = true; }
    function returned() {
      if (unlocked()) return finish();
      if (!opened || !away || deadline || document.hidden) return;
      deadline = Date.now() + config.seconds*1000;
      q('#back').hidden = true;
      status.textContent = '';
      timer = setInterval(tick,200);
      tick();
    }
    q('#follow').onclick = () => {
      opened = true;
      if (!deadline) {
        status.textContent = 'Return from X to start the ' + config.seconds + '-second timer.';
        q('#back').hidden = false;
      }
    };
    // Some in-app browsers open X without sending blur or visibility events.
    q('#back').onclick = () => {
      leave();
      returned();
    };
    window.addEventListener('blur',leave,options);
    window.addEventListener('focus',returned,options);
    window.addEventListener('pageshow',returned,options);
    window.addEventListener('storage',e => { if (e.key === key && unlocked()) finish(); },options);
    document.addEventListener('visibilitychange',() => document.hidden ? leave() : returned(),options);
    next.onclick = () => {
      if (!deadline || Date.now() < deadline) return;
      try { localStorage.setItem(key,'yes'); } catch {}
      finish();
    };
  }
  document.addEventListener('DOMContentLoaded',init,{once:true});
})();
