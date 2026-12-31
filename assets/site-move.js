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

// One-time post link check, remembered across the library.
(() => {
  'use strict';
  const config = {
    handle: 'nabu_lines',
    // Posts linked in the library and first-guarded-agent-en. Keep IDs as strings.
    postIds: ['2085354137772818508','2083629179724038522','2083970762982003019',
              '2087635476991635799','2086782039500456011','2077971107513020433'],
    skipDelayMs: 9000,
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
  const key = 'nabu.guides.unlocked.v2.' + config.handle;
  const preview = article && new URLSearchParams(location.search).get('preview') === 'gate';
  function unlocked() {
    if (preview) return false;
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
    const share = 'https://x.com/intent/tweet?' + new URLSearchParams({text:item.title + ' via @' + config.handle,url:preview ? new URL(path,base).href : location.href});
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
        button{margin-top:8px;min-height:46px;background:none;border:0;color:#ccc;font:500 14px system-ui;text-decoration:underline;text-underline-offset:4px}
        [hidden],#skip:disabled{display:none!important}
        video{width:100%;border-radius:14px;display:block;margin-bottom:18px}
        #post,#read{justify-content:center;min-height:48px;border-radius:12px;font-weight:650}
        #post{background:#303030;margin-bottom:16px}
        #read{background:#ffc344;color:#101010;font-size:16px;text-decoration:none}
        #read:disabled{opacity:.45;cursor:default}
        label{display:block;font-size:14px;margin-bottom:6px}
        input{width:100%;height:48px;padding:0 12px;border-radius:10px;background:#191919;color:white;border:1px solid #666;font-size:16px}
        input:focus{outline:2px solid #ffc344}
        [role=status]{font-size:14px;color:#ffcd7e;margin-top:5px}
        a:focus-visible,button:focus-visible{outline:3px solid #86bfff;outline-offset:4px}
      </style>
      <dialog lang="en" aria-labelledby="title" aria-describedby="hint">
        <section>
          <nav><a id="library">← All guides</a><b>nabu<span>guides</span><i>.</i></b></nav>
          <img alt="">
          <small>STEP 1 OF 2</small>
          <h1 id="title" dir="auto"></h1>
          <p id="hint">Follow me for new guides. Next, paste a link from one of my X posts to unlock the library.</p>
          <a id="follow" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.1 8.1L23.3 22h-6.6l-5.2-7.3L5 22H1.8l8.2-9.3L1.9 2h6.8l4.7 6.2zM17.8 20h1.8L7.7 3.9H5.8z"/></svg><span></span></a>
          <button id="skip" type="button" disabled>Continue to link check</button>
          <form hidden>
            <video controls muted playsinline preload="none" aria-label="Open the post, tap Share, choose Copy link, then paste here"></video>
            <a id="post" target="_blank" rel="noopener noreferrer">Open a post on X ↗</a>
            <label for="link">Paste the post link</label>
            <input id="link" type="url" required autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="https://x.com/nabu_lines/status/…" aria-describedby="feedback">
            <div id="feedback" role="status"></div>
            <button id="read" type="submit" disabled>Unlock guides</button>
          </form>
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
    const dialog = q('dialog'), next = q('button');
    document.documentElement.append(host);
    const events = new AbortController();
    const options = {signal:events.signal};
    let skipTimer;
    function finish() {
      if (!dialog.open) return;
      clearTimeout(skipTimer);
      events.abort();
      dialog.close();
      host.remove();
      reveal();
    }
    function continueReading() {
      if (!preview) {
        try { localStorage.setItem(key,'yes'); } catch {}
      }
      finish();
    }
    function sync() { if (unlocked()) finish(); }
    window.addEventListener('pageshow',sync,options);
    window.addEventListener('storage',e => { if (e.key === key) sync(); },options);
    dialog.addEventListener('cancel', e => {
      e.preventDefault();
      location.assign(q('#library').href);
    });
    const form = q('form'), field = q('#link'), read = q('#read');
    const postId = config.postIds.find(id => item.url?.endsWith('/'+id)) || config.postIds[0];
    q('#post').href = 'https://x.com/' + config.handle + '/status/' + postId;
    function checkLink() {
      if (!form.hidden || !dialog.open) return;
      clearTimeout(skipTimer);
      next.hidden = q('#follow').hidden = image.hidden = true;
      q('small').textContent = 'STEP 2 OF 2';
      q('#title').textContent = 'Copy a post link';
      q('#hint').textContent = 'Open the post and tap Share → Copy link. Paste it here so we can match it to a @' + config.handle + ' guide post. No need to send or publish anything.';
      form.hidden = false;
      const video = q('video');
      video.src = new URL('assets/share-walk.mp4',base).href;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(()=>{});
      q('#post').focus();
      dialog.scrollTop = 0;
    }
    function validate() {
      const match = field.value.trim().match(/^https:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/([a-z0-9_]+)\/status\/(\d+)(?:\/(?:video|photo)\/\d+)?\/?(?:[?#]\S*)?$/i);
      const valid = match && match[1].toLowerCase() === config.handle && config.postIds.includes(match[2]);
      read.disabled = !valid;
      q('#feedback').textContent = !field.value ? '' : valid ? 'Post matched.' : 'Use the guide post linked above. Choose Share → Copy link on X.';
      return valid;
    }
    field.oninput = validate;
    form.onsubmit = e => {
      e.preventDefault();
      if (!form.hidden && validate()) continueReading();
    };
    next.onclick = checkLink;
    q('#follow').onclick = () => setTimeout(checkLink,0);
    dialog.showModal();
    skipTimer = setTimeout(() => { next.disabled = false; }, config.skipDelayMs);
  }
  document.addEventListener('DOMContentLoaded',init,{once:true});
})();
