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

// Optional follow invitation, dismissed once per browser across the library.
(() => {
  'use strict';
  const config = { handle: 'nabu_lines' };
  const base = new URL('../', document.currentScript.src);
  if (location.hostname === 'alisharafiiii.github.io') return;
  const path = location.pathname.slice(base.pathname.length);
  const article = /^articles\/[^/]+\.html$/.test(path);
  if (!article && path && path !== 'index.html') return;
  const key = 'nabu.guides.unlocked.v1.' + config.handle;
  function dismissed() {
    try { return localStorage.getItem(key) === 'yes'; } catch { return false; }
  }
  function invite() {
    if (location.hostname !== 'www.nabulines.com') return;
    const script = document.createElement('script');
    script.src = new URL('assets/newsletter-invite.js?v=5', base);
    document.head.append(script);
  }
  function init() {
    if (!article) {
      // Preserve old bookmarks without intercepting any library links.
      const resources = {
      'cloud-fa': 'downloads/first-ai-agent-beginners-guide-fa.pdf',
      'offline-fa': 'downloads/offline-ai-agent-guide-fa.pdf',
      'cloud-en': 'https://x.com/nabu_lines/status/2083629179724038522',
      'offline-en': 'https://x.com/nabu_lines/status/2083970762982003019',
      'langchain-en': 'https://x.com/nabu_lines/status/2085354137772818508'
      };
      const id = new URLSearchParams(location.search).get('read');
      if (Object.hasOwn(resources, id)) return location.replace(new URL(resources[id],base));
      invite();
      return;
    }
    invite();
    const footer = document.querySelector('footer');
    if (footer) {
      const row = document.createElement('div');
      row.style.cssText = 'text-align:center;margin:32px auto;direction:ltr';
      const link = document.createElement('a');
      const title = document.querySelector('meta[property="og:title"]')?.content || document.title;
      link.href = 'https://x.com/intent/tweet?' + new URLSearchParams({text:title + ' via @' + config.handle,url:location.href});
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Share this on X ↗';
      link.style.cssText = 'display:inline-block;padding:12px 20px;border-radius:30px;background:#171713;color:#fff;font:600 14px system-ui;text-decoration:none';
      row.append(link);
      footer.before(row);
    }
    if (dismissed()) return;
    const host = document.createElement('nabu-invite');
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `
      <style>
        :host{display:block;position:relative;width:min(92%,940px);margin:18px auto;direction:ltr}
        aside{display:flex;align-items:center;justify-content:space-between;gap:16px;background:#161614;color:#faf8f1;padding:16px 22px;border:1px solid #343430;border-radius:18px;font:15px/1.45 system-ui,sans-serif;text-align:left}
        strong{display:block;font-size:18px;letter-spacing:-.5px}
        p{margin:2px 0 0;color:#c5c5bf}
        div{display:flex;align-items:center;gap:16px}
        a,button{display:flex;align-items:center;justify-content:center;gap:9px;white-space:nowrap;min-height:44px;cursor:pointer}
        a{padding:0 20px;border-radius:12px;font-weight:700;background:#ffc344;color:#14120e;text-decoration:none}
        a:hover{background:#ffd376}
        button{font:500 14px system-ui;color:#ccc;background:none;border:0;text-decoration:underline;text-underline-offset:4px;padding:0}
        button:hover{color:white}
        :focus-visible{outline:3px solid #86bfff;outline-offset:3px}
        @media(max-width:820px){aside,div{flex-direction:column;text-align:center}aside{gap:14px;padding:16px 16px 6px}div{width:100%;gap:2px}a{box-sizing:border-box;width:100%}}
        @media print{:host{display:none}}
      </style>
      <aside lang="en" aria-label="Follow Nabu on X">
        <header><strong>Want the next guide?</strong><p>Follow me on X for new guides.</p></header>
        <div>
          <a target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.1 8.1L23.3 22h-6.6l-5.2-7.3L5 22H1.8l8.2-9.3L1.9 2h6.8l4.7 6.2zM17.8 20h1.8L7.7 3.9H5.8z"/></svg><span></span></a>
          <button type="button">Continue without following</button>
        </div>
      </aside>`;
    const follow = root.querySelector('a');
    follow.href = 'https://x.com/' + config.handle;
    follow.querySelector('span').textContent = 'Follow @' + config.handle;
    const events = new AbortController();
    function close() {
      events.abort();
      host.remove();
    }
    function dismiss() {
      try { localStorage.setItem(key,'yes'); } catch {}
      close();
    }
    root.querySelector('button').onclick = dismiss;
    follow.onclick = () => setTimeout(dismiss,0);
    for (const event of ['pageshow','storage']) {
      window.addEventListener(event, () => { if (dismissed()) close(); }, {signal:events.signal});
    }
    const main = document.querySelector('main');
    if (main) main.before(host);
    else document.body.prepend(host);
  }
  document.addEventListener('DOMContentLoaded',init,{once:true});
})();
