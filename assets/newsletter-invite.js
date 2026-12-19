// Nabu Guides newsletter invitation. No tracking or third-party requests.
(() => {
  'use strict';
  const url = 'https://nabuguides.substack.com/subscribe';
  const key = 'nabu.guides.invite.until';
  const fa = document.documentElement.lang.startsWith('fa');
  const preview = new URLSearchParams(location.search).get('preview') === 'newsletter';
  const home = !location.pathname.includes('/articles/');
  const read = () => {
    if (preview) return false;
    try { return Number(localStorage.getItem(key)) > Date.now(); }
    catch { return false; }
  };
  let host, timer, stopped = false;
  function stop(days) {
    stopped = true;
    clearTimeout(timer);
    window.removeEventListener('scroll', check);
    window.removeEventListener('resize', check);
    document.removeEventListener('visibilitychange', check);
    document.removeEventListener('keydown', escape);
    window.removeEventListener('storage', sync);
    if (days && !preview) {
      try { localStorage.setItem(key, String(Date.now() + days * 86400000)); } catch {}
    }
    host?.remove();
  }
  function escape(e) { if (e.key === 'Escape' && !e.defaultPrevented) stop(7); }
  function sync(e) { if (e.key === key && read()) stop(); }
  document.addEventListener('click', e => {
    if (e.composedPath().some(el => el.href === url)) setTimeout(() => stop(90), 0);
  }, true);
  if (read() || window.self !== window.top) return;
  window.addEventListener('storage', sync);
  function check() {
    const h = window.innerHeight;
    if (stopped || document.hidden || h < 280) return;
    if (!preview && !home && (
        window.scrollY < Math.min(h * 1.15, (document.documentElement.scrollHeight - h) * .25) ||
        window.scrollY < 120)) return;
    if (host || read()) return stop();
    if (document.querySelector('dialog[open], [aria-modal="true"]:not([hidden])') ||
        document.activeElement?.matches('input, textarea, select, [contenteditable=true]') ||
        document.fullscreenElement || window.getSelection()?.toString()) return;
    window.removeEventListener('scroll', check);
    window.removeEventListener('resize', check);
    document.removeEventListener('visibilitychange', check);
    host = document.createElement('div');
    host.id = 'nabu-newsletter';
    const shadow = host.attachShadow({mode:'open'});
    shadow.innerHTML = `
      <style>
        :host{all:initial;position:fixed;bottom:calc(22px + env(safe-area-inset-bottom));right:22px;width:min(371px,calc(100vw - 32px));z-index:2147483000;display:block;color-scheme:dark}
        *{box-sizing:border-box}
        aside{position:relative;background:#090909;color:#fffaf0;border:1px solid #353430;border-radius:20px;padding:22px;box-shadow:0 16px 44px #0003,0 3px 8px #0002;font:500 15px/1.46 'DM Sans',system-ui,sans-serif;max-height:80dvh;overflow:auto}
        aside[dir=rtl]{font-family:Vazirmatn,Tahoma,sans-serif;line-height:1.75}
        header{display:flex;align-items:center;gap:12px;padding-bottom:14px;border-bottom:1px dashed #514d44;margin-bottom:16px}
        svg{width:70px;flex:none;overflow:visible}
        strong{font:700 20px/1 'DM Sans',system-ui,sans-serif;letter-spacing:-1px}
        strong span{color:#f6bd39}
        button{position:absolute;inset-inline-end:10px;top:10px;border:none;width:40px;height:40px;display:grid;place-items:center;background:transparent;color:#eee5d5;cursor:pointer;border-radius:50%;font:24px/1 Arial}
        button:hover{background:#34332f}
        h2{font:inherit;font-size:25px;font-weight:750;letter-spacing:-.85px;line-height:1.2;margin:0}
        [dir=rtl] h2{font-size:23px;line-height:1.5;letter-spacing:0}
        p{margin:8px 0 18px;color:#d7d3cb}
        a{min-height:48px;display:flex;align-items:center;justify-content:center;gap:14px;border-radius:11px;background:#f4b82f;color:#090909;font-weight:750;text-decoration:none}
        a:hover{background:#ffcd59}
        a span{font:22px/1 system-ui;color:#090909}
        :focus-visible{outline:3px solid #fffaf0;outline-offset:3px}
        @media(max-width:600px){:host{right:12px;bottom:calc(12px + env(safe-area-inset-bottom));width:calc(100vw - 24px)}
          aside{padding:16px 18px;font-size:14px}header{padding-bottom:9px;margin-bottom:11px}svg{width:50px}strong{font-size:18px}h2,[dir=rtl] h2{font-size:21px}p{margin:5px 0 12px}}
        @media(prefers-reduced-motion:no-preference){aside{animation:arrive .32s ease-out}@keyframes arrive{from{opacity:0;transform:translateY(16px)}}}
        @media print,(max-height:279px){:host{display:none}}
      </style>
      <aside dir="${fa?'rtl':'ltr'}" aria-labelledby="invite-title">
        <button aria-label="${fa?'\u0628\u0633\u062a\u0646':'Dismiss newsletter invitation'}" type="button">\u00d7</button>
        <header>
          <svg viewBox="0 0 84 57" fill="none" stroke="#171713" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
            <g transform="rotate(-9 40 30)">
              <path d="M8 19 37 3 66 19V51H8Z" fill="#bd8410"/>
              <rect x="16" y="7" width="42" height="35" rx="3" fill="#fffaf0"/>
              <path d="M24 17h25M24 23h17"/>
              <path d="M8 19 37 37 66 19V51H8Z" fill="#f6c54a"/>
              <path d="M8 51 32 33Q37 29 42 33L66 51Z" fill="#e2a51d"/>
            </g>
            <path d="M70 1q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10Z" fill="#e2a51d"/>
            <path stroke="#f4b82f" d="M77 27h6M80 24v6"/>
          </svg>
          <strong dir="ltr">nabu<span>guides</span></strong>
        </header>
        <h2 id="invite-title">${fa?'\u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0628\u0639\u062f\u06cc \u0631\u0648 \u0628\u0631\u0627\u062a \u0628\u0641\u0631\u0633\u062a\u0645\u061f':'Want the next guide?'}</h2>
        <p>${fa?'\u0631\u0627\u0647\u0646\u0645\u0627\u0647\u0627\u06cc \u062c\u062f\u06cc\u062f \u0648 \u062a\u062c\u0631\u0628\u0647\u200c\u0647\u0627\u0645 \u0627\u0632 \u0686\u06cc\u0632\u0647\u0627\u06cc\u06cc \u06a9\u0647 \u062a\u0633\u062a \u06a9\u0631\u062f\u0645 \u0631\u0648 \u062a\u0648\u06cc \u0627\u06cc\u0645\u06cc\u0644\u062a \u0628\u06af\u06cc\u0631.':'Get new guides by email, with a quick look at what I tested and what actually worked.'}</p>
        <a href="${url}" target="_blank" rel="noopener noreferrer">${fa?'\u0639\u0636\u0648\u06cc\u062a \u0631\u0627\u06cc\u06af\u0627\u0646 \u062f\u0631 \u0633\u0627\u0628\u200c\u0627\u0633\u062a\u06a9':'Subscribe free on Substack'} <span aria-hidden="true">\u2197</span></a>
      </aside>`;
    shadow.querySelector('button').onclick = () => stop(7);
    document.body.append(host);
    document.addEventListener('keydown', escape);
    if (!preview) try { localStorage.setItem(key, String(Date.now() + 86400000)); } catch {}
  }
  timer = setTimeout(() => {
    if (stopped) return;
    window.addEventListener('scroll', check, {passive:true});
    window.addEventListener('resize', check);
    document.addEventListener('visibilitychange', check);
    check();
  }, preview ? 0 : home ? 5000 : 8000);
})();
