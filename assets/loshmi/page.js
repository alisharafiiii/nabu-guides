(() => {
  const all = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const videos = all('video');
  const stopOthers = keep => videos.forEach(v => { if (v !== keep && !v.paused) v.pause() });
  videos.forEach(v => v.addEventListener('play', () => stopOthers(v)));

  for (const figure of all('.cuts')) {
    const controls = all('button', figure);
    const versions = all('video', figure);
    let active = 0;
    const half = figure.querySelector('.half input');
    if (half) {
      const applySpeed = () => {
        const video = versions[active];
        video.playbackRate = half.checked ? 0.5 : 1;
        if (video.ended) video.play().catch(() => {});
      };
      half.addEventListener('change', applySpeed);
      versions.forEach(v => v.addEventListener('ratechange', () => {
        if (!v.hidden) half.checked = v.playbackRate === 0.5;
      }));
    }
    versions.forEach((v,i) => v.hidden = i !== 0);
    figure.classList.add('ready');
    controls.forEach((b,i) => b.addEventListener('click', () => {
      if (active === i) return;
      const old = versions[active], next = versions[i];
      const playing = !old.paused && !old.ended;
      // Different edits start on different frames. Only the three mixes share one timeline.
      const at = figure.dataset.mode === 'sound' && !old.ended ? old.currentTime : 0;
      old.pause();
      old.hidden = true;
      controls[active].setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-pressed','true');
      active = i;
      next.hidden = false;
      next.muted = old.muted;
      next.volume = old.volume;
      next.playbackRate = old.playbackRate;
      if (at || next.currentTime) next.currentTime = at;
      figure.querySelector('figcaption').textContent = b.dataset.label;
      if (playing || (half && old.ended)) next.play().catch(() => {});
    }));
  }

  for (const field of all('.compare input')) {
    const box = field.closest('.compare');
    const update = () => {
      box.style.setProperty('--cut',field.value + '%');
      box.querySelector('.left').hidden = field.value < 23;
      box.querySelector('.right').hidden = field.value > 77;
      field.setAttribute('aria-valuetext',field.value + '% before, ' + (100 - field.value) + '% after');
    };
    field.addEventListener('input', update);
    update();
  }

  const modal = document.getElementById('cinema');
  const film = modal.querySelector('video');
  if (modal.showModal) {
    all('[data-time]').forEach(a => a.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      stopOthers(film);
      modal.showModal();
      film.currentTime = Number(a.dataset.time);
      film.play().catch(() => {});
    }));
    modal.querySelector('button').onclick = () => modal.close();
    modal.addEventListener('close', () => film.pause());
    modal.addEventListener('click', e => {
      const r = modal.getBoundingClientRect();
      if (e.target === modal && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) modal.close();
    });
  }

  for (const button of all('.copy')) {
    const pre = button.parentElement.querySelector('pre');
    const status = button.nextElementSibling;
    let timer;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(pre.textContent);
        status.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const s = window.getSelection();
        s.removeAllRanges();
        s.addRange(range);
        status.textContent = document.execCommand('copy') ? 'Copied' : 'Text selected. Use Copy.';
      }
      timer = setTimeout(() => { status.textContent = '' }, 3000);
    });
  }
})();
