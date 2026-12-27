(() => {
  const byId = id => document.getElementById(id)
  const take = byId('take')
  const beats = [...document.querySelectorAll('.cue')]
  function cue() {
    const active = beats.filter(b => take.currentTime >= Number(b.dataset.at)).pop()
    beats.forEach(b => b.setAttribute('aria-current', String(b === active)))
  }
  beats.forEach(b => b.addEventListener('click', () => {
    take.pause()
    take.currentTime = Number(b.dataset.at)
    cue()
  }))
  take.addEventListener('timeupdate', cue)
  cue()
  let portrait
  const template = byId('recipe').textContent
  function render(canvas, live, name, handle) {
    const ctx = canvas.getContext('2d')
    const rect = (x,y,w,h,c) => {ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
    const circle = (x,y,r,c) => {ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()}
    const label = (txt,x,y,size,weight=600,color='#f2f5f7',width=720) => {
      ctx.fillStyle=color
      ctx.font=weight+' '+size+'px Arial, sans-serif'
      if(ctx.measureText(txt).width>width)ctx.font=weight+' '+Math.floor(size*width/ctx.measureText(txt).width)+'px Arial, sans-serif'
      ctx.fillText(txt,x,y)
    }
    rect(0,0,900,1200,'#000')
    rect(0,94,900,268,'#292e32')
    label('←',28,63,52)
    label('Profile',120,62,39,700)
    label('•••',803,62,35)
    circle(142,355,122,'#000')
    circle(142,355,113,live?'#f2b638':'#14171a')
    if(live) {
      if(portrait) {
        ctx.save()
        ctx.beginPath();ctx.arc(142,355,113,0,Math.PI*2);ctx.clip()
        const dim=Math.min(portrait.width,portrait.height)
        ctx.drawImage(portrait,(portrait.width-dim)/2,(portrait.height-dim)/2,dim,dim,29,242,226,226)
        ctx.restore()
      } else {
        ctx.save()
        ctx.textAlign='center'
        label(Array.from(name)[0].toUpperCase(),142,398,122,800,'#10382d',180)
        ctx.restore()
      }
    }
    label(name,34,539,46,700,'#fff',329)
    label('@'+handle,34,585,32,400,'#9ba6ae',329)
    if(live) {
      label('Happy holidays!',34,680,37,700,'#fff',324)
      label('Back online.',34,732,31,400,'#a3adb6')
    } else {
      label('This account doesn’t exist',88,782,49,700,'#f5f6f7',724)
      label('Try searching for another.',88,838,32,400,'#939ea8')
    }
    ;['Posts','Replies','Media','Likes'].forEach((item,i)=>label(item,46+i*224,1041,35,700,i?'#9098a1':'#fff'))
    rect(0,1074,900,3,'#34383e');rect(33,1066,120,10,'#1c9bef')
  }
  function refresh() {
    const name=byId('profileName').value.trim() || 'Nabu'
    const handle=byId('profileHandle').value.replace(/[^a-zA-Z0-9_]/g,'').slice(0,15) || 'nabushhh'
    render(byId('emptyPage'),false,name,handle)
    render(byId('livePage'),true,name,handle)
    byId('recipe').textContent=template.replaceAll('[NAME]',()=>name).replaceAll('[HANDLE]',()=>handle)
  }
  byId('profileName').addEventListener('input',refresh)
  byId('profileHandle').addEventListener('input',e => {
    e.target.value=e.target.value.replace(/[^a-zA-Z0-9_]/g,'').slice(0,15)
    refresh()
  })
  const upload=byId('avatar')
  let version=0
  upload.addEventListener('change',async()=>{
    const v=++version
    const file=upload.files[0]
    if(!file)return
    const url=URL.createObjectURL(file)
    try {
      const photo=new Image()
      photo.src=url
      await photo.decode()
      if(v!==version)return
      portrait=photo
      refresh()
      byId('notice').textContent='Avatar ready. Your picture stays in this tab.'
    } catch {byId('notice').textContent='Cannot open that photo. Try a JPG or PNG.'}
    finally { URL.revokeObjectURL(url) }
  })
  byId('clearPhoto').addEventListener('click',()=>{
    version++;portrait=null;upload.value='';refresh()
    byId('notice').textContent='Using your initial for the avatar.'
  })
  document.querySelectorAll('[data-save]').forEach(b => b.addEventListener('click',()=>{
    const a=document.createElement('a')
    a.download=b.dataset.file
    a.href=byId(b.dataset.save).toDataURL('image/png')
    document.body.append(a);a.click();a.remove()
  }))
  refresh()
})()
