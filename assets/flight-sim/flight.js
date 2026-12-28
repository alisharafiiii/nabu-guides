(() => {
  'use strict'
  const one = selector => document.querySelector(selector)
  const all = selector => [...document.querySelectorAll(selector)]
  const sections = all('.chapter')
  const terms = all('.term')
  const filters = all('.filters button')
  const search = one('#search')
  const bank = terms.map(el => [el.dataset.tags,el.querySelector('h4').innerText,el.querySelector('p').textContent,el.querySelector('details p').textContent].join(' ').toLowerCase().replaceAll('-',' '))
  let group = 0
  function filter(g = group) {
    group = g
    const words = search.value.toLowerCase().trim().split(/[\s-]+/).filter(Boolean)
    let count = 0
    terms.forEach((el,i) => {
      el.hidden = (group !== 0 && group !== Math.floor(i/3)+1) || !words.every(w => bank[i].includes(w))
      if (!el.hidden) count++
    })
    filters.forEach((button,i) => button.setAttribute('aria-pressed', String(i===group)))
    sections.forEach(section => section.hidden = !section.querySelector('.term:not([hidden])'))
    one('#count').textContent = count + ' / 12'
    one('#empty').hidden = count !== 0
  }
  filters.forEach(b => b.addEventListener('click', () => filter(Number(b.dataset.group))))
  search.addEventListener('input', () => filter())
  one('#reset').onclick=()=>{ search.value=''; filter(0); search.focus() }
  filter()
  const openPrompt=()=>{one('#prompt').open=true}
  one('.readlink').addEventListener('click', openPrompt)
  if (location.hash==='#prompt') openPrompt()
  window.addEventListener('hashchange',()=>{ if(location.hash==='#prompt')openPrompt() })
  const toast=one('.toast'), manual=one('#manual')
  let clearToast
  for (const btn of all('[data-copy]')) btn.addEventListener('click',async()=>{
    const target = document.getElementById(btn.dataset.copy)
    const value=target.textContent.trim()
    let copied=false
    if (navigator.clipboard && navigator.clipboard.writeText){
      try {await navigator.clipboard.writeText(value);copied=true} catch {}
    }
    if(!copied){
      const field=manual.querySelector('textarea')
      field.value=value
      manual.showModal()
      field.focus()
      field.select()
      try {copied=document.execCommand('copy')} catch {}
      if(copied)manual.close()
    }
    if(copied){
      toast.textContent = target.id==='all-text'?'Full game prompt copied':target.closest('article').querySelector('h4').lastChild.textContent+' copied'
      clearTimeout(clearToast)
      clearToast=setTimeout(()=>toast.textContent='',2200)
    }
  })
  const player=one('#player'),video=player.querySelector('video')
  const playButtons=all('button[data-time]')
  const times=playButtons.map(b=>Number(b.dataset.time))
  const firstFrames=[0,96,217,286,392,466,521,583,671,732,860,923,1061]
  const labels=['Intro',...terms.map(el=>el.querySelector('h4').lastChild.textContent)]
  let current=0
  function mark(t){
    current=times.reduce((last,time,i)=>t+.009>=time ? i : last,0)
    one('#playing').textContent=t>=37.48?'Before & after':labels[current]
    one('#prev').disabled=current===0
    one('#next').disabled=current===times.length-1
  }
  function jump(i){
    if(i<0||i>=times.length)return

    // A few narration cues start just before the matching title appears.
    // Keep the first syllable and reveal the picture on the new title.
    video.classList.toggle('cueing',i>0)
    if(!player.open)player.showModal()
    video.currentTime=times[i]
    mark(times[i])
    video.play().catch(()=>video.classList.remove('cueing'))
  }
  function reveal(){
    if (!video.classList.contains('cueing')) return
    if (!video.seeking && video.readyState>=2 && video.currentTime>=(firstFrames[current]+2)/30) video.classList.remove('cueing')
    else if (player.open && !video.paused) requestAnimationFrame(reveal)
  }
  video.addEventListener('playing',reveal)
  video.addEventListener('seeked',reveal)
  video.addEventListener('pause',()=>video.classList.remove('cueing'))
  video.addEventListener('error',()=>video.classList.remove('cueing'))
  playButtons.forEach((b,i)=>b.addEventListener('click',()=>jump(i)))
  video.addEventListener('timeupdate',()=>mark(video.currentTime))
  one('#prev').onclick=()=>jump(current-1)
  one('#next').onclick=()=>jump(current+1)
  one('#close').onclick=()=>player.close()
  player.onclose=()=>video.pause()
  player.onclick=e=>{if(e.target===player)player.close()}
})()
