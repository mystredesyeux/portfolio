const $=id=>document.getElementById(id)
const [stage,go,desk,grid,about,bio]=['stage','go','desk','grid','about','bio'].map($)
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
const names=['the goats','OrtoItaliano','Теберда 2025','Le Chic','Tennis Pro','INNER','Logos 2023','Сайт психолога','Польские плакаты']
const catalog=$('catalog')
const descriptions=["концепт пластинки для группы the goats. авторский леттеринг, обложка и мерч в духе психоделики 1960–1970-х.", "айдентика московского ресторана, где прямо в зале растут лимоны и пряные травы, а гостей учат готовить итальянские блюда.", "учебная концепция зимней олимпиады в теберде. знак, плакаты и пиктограммы видов спорта в стиле модерн.", "логотип и монограмма для премиального магазина одежды."]
for(const i of [1,2,3,4,5,6,7,8,9]){
 const a=document.createElement('a')
 a.href=i+'.html'
 a.innerHTML='<img alt="" src="'+(['','v1.webp','o-01.jpg','t1.webp','le-chic.png'][i]||'c'+(i-1)+'.webp')+'"><span>'+names[i-1]+'</span>'
 a.onclick=()=>sessionStorage.featureY=grid.scrollTop-height()
 const card=a.cloneNode(true)
 card.onclick=()=>{sessionStorage.catalogY=catalog.scrollTop}
 catalog.append(card)
 if(i<=4){
  a.querySelector('span').remove()
  a.querySelector('img').style.aspectRatio=['1800/1462','1500/1174','1800/1408','809/633'][i-1]
  a.insertAdjacentHTML('afterbegin','<div><small>0'+i+'　/　04</small><h2>'+names[i-1]+'</h2><p>'+descriptions[i-1]+'</p><em>смотреть проект</em></div>')
  grid.append(a)
 }
}
let source
function show(d,from,restore=false){
 source=from
 d.showModal()
 d.querySelector('[autofocus]').focus()
 if(d===desk){switchView(restore&&sessionStorage.galleryView==='all',restore)}
}
for(const d of [about,desk]){
 d.querySelector('[autofocus]').onclick=()=>d.close()
 d.onclose=()=>{
 history.replaceState(null,'',location.pathname+location.search)
 source?.focus({preventScroll:true})
 }
 d.onkeydown=e=>{
 if(e.key!=='Tab')return
 const list=[...d.querySelectorAll('button,a:not([tabindex="-1"])')].filter(el=>el.getClientRects().length)
 if(document.activeElement===list[e.shiftKey?0:list.length-1]){
 e.preventDefault();list[e.shiftKey?list.length-1:0].focus()
 }
 }
}
function route(){
 if(location.hash==="#projects"){show(desk,go,true)}
 if(location.hash==='#about')show(about,bio)
}

bio.onclick=()=>show(about,bio)
let startPoint,ignore
go.onpointerdown=e=>{startPoint=[e.clientX,e.clientY];ignore=false}
go.onpointermove=e=>{
 if(startPoint&&Math.hypot(e.clientX-startPoint[0],e.clientY-startPoint[1])>6)ignore=true
}
go.onpointerup=go.onpointercancel=()=>startPoint=null
go.onclick=$("works").onclick=e=>{
 if(e.currentTarget===go&&e.detail&&ignore)return
 const r=go.getBoundingClientRect()
 history.replaceState(null,'','#projects')
 show(desk,e.currentTarget)
 if(!motion())return
 const d=desk.getBoundingClientRect()
 const start='translate('+(r.left-d.left)+'px,'+(r.top-d.top)+'px) scale('+r.width/d.width+','+r.height/d.height+')'
 desk.animate([{transform:start},{transform:'none'}],{duration:540,easing:'cubic-bezier(.6,0,.2,1)'})
 grid.animate([{opacity:0},{opacity:1}],{delay:85,duration:340,fill:'backwards'})
}

// Two ink impressions with a fine, reproducible spray around the four points.
const paper=document.querySelector('.star').getContext('2d')
paper.fillStyle=getComputedStyle(document.body).getPropertyValue('--blue').trim()
let seed=17
function random(){
 seed=seed*16807%2147483647
 return seed/2147483647
}
const tiny=new Path2D('M0 -1 C.1 -.23 .18 -.12 .85 0 C.18 .12 .1 .23 0 1 C-.1 .23 -.18 .12 -.85 0 C-.18 -.12 -.1 -.23 0 -1Z')
function stamp(ctx,x,y,r,alpha){
 ctx.save()
 ctx.translate(x,y)
 ctx.scale(r,r)
 ctx.globalAlpha=alpha
 ctx.fill(tiny)
 ctx.restore()
}
function cluster(ctx,x,y,size,angle){
 ctx.save()
 ctx.translate(x,y)
 ctx.rotate(angle)
 ctx.scale(size,size*1.15)
 for(let row=-24;row<=24;row++){
 for(let col=-21;col<=21;col++){
 const u=col*14+(row%2)*7,v=row*14
 const edge=Math.sqrt(Math.abs(u)/278)+Math.sqrt(Math.abs(v)/330)
 if(edge<1||random()<.42*Math.exp(-12*(edge-1))){
 stamp(ctx,u+random()*3,v+random()*3,5+random()*4,edge<1?.65+.35*random():.25+.45*random())
 }
 }
 }
 ctx.restore()
}
cluster(paper,551,373,1.13,-.43)
cluster(paper,250,535,.66,-.43)
const left=paper.canvas.cloneNode()
left.classList.add('leftSky')
paper.canvas.after(left)
const sky=left.getContext('2d')
sky.fillStyle=paper.fillStyle
cluster(sky,415,470,1.42,.33)
cluster(sky,737,264,.53,.33)
cluster(sky,104,530,.38,.33)

const accent=$('accent').getContext('2d')
accent.fillStyle=paper.fillStyle
cluster(accent,495,409,1.05,.29)
cluster(accent,215,530,.38,.29)

const more=document.createElement('button')
more.className='more'
more.textContent='смотреть больше проектов'
more.onclick=()=>{ $('all').click(); $('all').focus() }
grid.append(more)
const slides=[...grid.children]
function repeatSlides(){
 return slides.map(a=>{
  const copy=a.cloneNode(true)
  copy.tabIndex=-1
  copy.setAttribute('aria-hidden','true')
  copy.onclick=a.onclick
  return copy
 })
}
grid.prepend(...repeatSlides())
grid.append(...repeatSlides())
const height=()=>slides[0].offsetTop-grid.firstElementChild.offsetTop
let frame,lastTime,carry=0,resume=0,down=false
function hold(){resume=performance.now()+3000}
grid.addEventListener('wheel',hold,{passive:true})
grid.onpointerdown=()=>{down=true;hold()}
for(const type of ['pointerup','pointercancel'])window.addEventListener(type,()=>{if(down){down=false;hold()}})
function advance(t){
 if(!desk.open||grid.hidden)return
 const h=height()
 const elapsed=Math.min(60,t-lastTime)
 lastTime=t
 if(h&&!down&&!grid.contains(document.activeElement)){
  if(grid.scrollTop>=2*h)grid.scrollTop-=h
  else if(grid.scrollTop<h*.5)grid.scrollTop+=h
  if(motion()&&t>resume){
   carry+=elapsed*Math.min(65,innerHeight*.069)/1000
   const step=Math.floor(carry)
   if(step)grid.scrollTop+=step
   carry-=step
  }
 }
 frame=requestAnimationFrame(advance)
}
function switchView(all,restore=true){
 cancelAnimationFrame(frame)
 grid.hidden=all
 catalog.hidden=!all
 $('all').textContent=all?'избранное':'все проекты'
 desk.querySelector('nav strong').textContent=all?'все проекты':'избранные проекты'
 sessionStorage.galleryView=all?'all':'featured'
 const pane=all?catalog:grid
 pane.scrollTop=(all?0:height())+(restore?Number(sessionStorage[all?'catalogY':'featureY']||0):0)
 if(!all){
  lastTime=performance.now()
  resume=lastTime+(restore?2000:650)
  frame=requestAnimationFrame(advance)
 }
}
$('all').onclick=()=>{
 if(catalog.hidden)sessionStorage.featureY=grid.scrollTop-height()
 else sessionStorage.catalogY=catalog.scrollTop
 switchView(catalog.hidden)
}
desk.addEventListener('keydown',e=>{
 const pane=catalog.hidden?grid:catalog
 if(['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault()
  hold()
  pane.scrollBy({top:(e.key==='ArrowDown'?1:-1)*100,behavior:motion()?'smooth':'instant'})
 }
})
route()

const pixels=$('pixels').getContext('2d')
for(let y=0;y<9;y++){
 for(let x=0;x<17;x++){
  const distance=Math.hypot(x-8,y-4)
  pixels.fillStyle=distance<2.1?'#6aa8ff':'#f5f3ed'
  pixels.globalAlpha=distance < 2.1 ? .45+random()*.45:random()*.09
  pixels.fillRect(x,y,1,1)
 }
}

// The overlay uses the same pixel coordinates as the original 1024 × 1535 portrait.
async function frostLaptop(){
 const portrait=document.querySelector('#figure img')
 await portrait.decode()
 const ctx=$('haze').getContext('2d')
 const layer=document.createElement('canvas')
 layer.width=380
 layer.height=258
 const c=layer.getContext('2d')
 c.clip(new Path2D('M30 12 H310 Q323 12 323 26 V206 L351 236 Q351 247 338 247 H45 L34 241 Q50 233 20 208 V25 Q20 12 30 12'))
 c.drawImage(portrait,-420,-328)
 c.fillStyle='#08090c'
 c.fillRect(24,23,292,166)
 c.imageSmoothingEnabled=false
 c.drawImage($('pixels'),26,25,287,162)
 // Use the display's original 17 × 9 pixel grid, including the bezel and base.
 const mosaic=document.createElement('canvas')
 mosaic.width=23
 mosaic.height=16
 const m=mosaic.getContext('2d')
 m.imageSmoothingQuality='high'
 const dx=287/17,dy=162/9
 m.drawImage(layer,2-26/dx,2-25/dy,380/dx,258/dy)
 ctx.imageSmoothingEnabled=false
 ctx.drawImage(mosaic,26-2*dx,25-2*dy,23*dx,16*dy)
 ctx.globalCompositeOperation='destination-in'
 ctx.drawImage(layer,0,0)
 ctx.clearRect(26,25,287,162)
}
frostLaptop()
