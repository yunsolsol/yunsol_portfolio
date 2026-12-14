const thumbnail=i=>i<6?'photo-'+i+'.jpg':i+'.webp';
(()=>{
const info=[
 ['INTERACTION DESIGN','자연의 리듬에 맞춰 실내 가전을','자동으로 조절하는 스마트홈 앱'],
 ['BRAND EXPERIENCE','노메로 제품으로 한 끼를 인증하고','탄소 절감량을 확인하는 브랜드 앱'],
 ['POP-UP IDENTITY','각자의 취향을 조합해 보는','후루츠패밀리 팝업 공간 제안'],
 ['SERVICE DESIGN','내 방식으로 이별을 준비하는','개인 맞춤형 장례 설계 서비스'],
 ['TYPOGRAPHY','세 서체의 특징을 화면마다','다르게 풀어낸 웹 서체 표본집'],
 ['EDITORIAL DESIGN','광고주가 상품을 비교하기 쉽게','구성한 TIME Korea 매체소개서'],
 ['ICON DESIGN','Illustrator로 하나씩 직접 그린','쇼핑 카테고리별 입체 아이콘']
]
function description(el,i){
 el.replaceChildren(...info[i].slice(1).map(line=>{
  const part=document.createElement('span')
  part.className='descriptionLine'
  part.textContent=line
  return part
 }))
}
const work=document.querySelector('#work'),rail=document.querySelector('#rail'),meta=document.querySelector('#meta'),counter=document.querySelector('#position')
const n=names.length,wrap=x=>((x%n)+n)%n,offset=x=>wrap(x+n/2)-n/2
let pos=0,target=0,active=-1,anim,drag,skip=false
function wire(path,side){
 const strokes=[[5.2,'#46484c',0],[4.5,'#999da1',0],[3.1,'#d6d8da',-.32],[1.35,'#fff',-.85]]
 return '<svg class="wire '+side+'" aria-hidden="true" viewBox="0 0 44 134" fill="none" stroke-linecap="round">'+strokes.map(([width,color,t])=>'<path d="'+path+'" transform="translate('+t+' '+t+')" stroke="'+color+'" stroke-width="'+width+'"/>').join('')+'</svg>'
}
const backLoop=wire('M5 100V21a17 17 0 0 1 34 0V24 M11 38V26a11 11 0 0 1 22 0V94','rear')
const faceLoop=wire('M39 23V111a14 14 0 0 1-28 0V26','front')
const cards=names.map((name,i)=>{
 const b=document.createElement('button')
 b.innerHTML=backLoop+'<figure class="'+([0,1,2,6].includes(i)?'crop':'')+'"><img src="'+thumbnail(i)+'" alt="" draggable="false"></figure>'+faceLoop
 b.onclick=e=>{
  if(skip&&e.detail)return
  if(active===i)show(i)
  else go(target+offset(i-target))
 }
 rail.append(b)
 return b
})
const toggle=document.createElement('button')
toggle.id='viewSwitch'
toggle.setAttribute('role','switch')
toggle.setAttribute('aria-label','프로젝트 펼쳐보기')
toggle.setAttribute('aria-checked','false')
toggle.title='한눈에 보기'
toggle.innerHTML='<svg aria-hidden="true" viewBox="0 0 80 40" stroke="currentColor" stroke-width="1.4" fill="none"><g><rect x="14" y="12" width="12" height="15" rx="1"/><path d="M11 15v15h12"/></g><g><rect x="52" y="13" width="6" height="7"/><rect x="62" y="11" width="5" height="6"/><rect x="60" y="22" width="7" height="6"/><path d="M53 25h3"/></g></svg>'
const board=document.createElement('div'),caption=document.createElement('div')
board.id='scatter'
board.hidden=true
board.innerHTML='<h2>PROJECT<sup>(07)</sup></h2><div class="prints"></div>'
caption.className='printInfo'
caption.setAttribute('aria-live','polite')
board.append(caption)
work.prepend(toggle,board)
let picked=-1
function describe(i){
 picked=i
 board.querySelectorAll('button').forEach((el,j)=>el.classList.toggle('picked',j===i))
 caption.replaceChildren()
 if(i<0)return
 const title=document.createElement('strong'),body=document.createElement('p')
 title.textContent=names[i]+'  /  '+info[i][0]
 description(body,i)
 caption.append(title,body)
 placeCaption()
}
// Stagger the two rows by half a column.
const coords=[
 [.17,.25,-8],[.39,.25,4],[.61,.25,-5],[.83,.25,9],
 [.28,.75,6],[.5,.75,-9],[.72,.75,3]
]
names.forEach((name,i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-label',name+' 상세보기')
 b.innerHTML='<img src="'+thumbnail(i)+'" alt=""><span>0'+(i+1)+'.</span>'
 let preview=false
 b.onpointerenter=e=>{if(e.pointerType==='mouse')describe(i)}
 b.onpointerleave=e=>{if(e.pointerType==='mouse'&&!d.open&&picked===i)describe(-1)}
 b.onpointerdown=e=>{preview=e.pointerType==='touch'&&picked!==i}
 b.onfocus=()=>describe(i)
 b.onblur=()=>{if(picked===i&&!d.open)describe(-1)}
 b.onclick=e=>{describe(i);if(!preview||!e.detail)show(i);preview=false}
 board.querySelector('.prints').append(b)
})
toggle.onclick=()=>{
 const on=board.hidden
 board.hidden=!on
 toggle.setAttribute('aria-checked',String(on))
 toggle.title=on?'사진첩 보기':'한눈에 보기'
 work.classList.toggle('spread',on)
 describe(-1)
 render()
}

const prints=[...board.querySelectorAll('button')]
function placeCaption(){
 if(picked<0)return
 const r=prints[picked].getBoundingClientRect(),box=board.getBoundingClientRect()
 const w=caption.offsetWidth,h=caption.offsetHeight
 const left=r.left-box.left,right=r.right-box.left,top=r.top-box.top
 const image=prints[picked].querySelector('img').getBoundingClientRect()
 const edge=image.right-box.left+1
 let x=edge,y=top+(r.height-h)/2
 if(x+w>box.width-12)x=image.left-box.left-w-1
 const low=(x===edge)===(coords[picked][2]<0)
 y=low?image.bottom-box.top-h+10:image.top-box.top-10
 if(x<12){
  x=left+(r.width-w)/2
  y=image.bottom-box.top+2
  if(y+h>box.height-60)y=image.top-box.top-h-2
 }
 caption.style.left=Math.max(12,Math.min(x,box.width-w-12))+'px'
 caption.style.top=Math.max(52,Math.min(y,box.height-h-12))+'px'
}
function layPrints(p,w,h,sx,sy,width,selected){

 const top=Math.max(86,Math.min(.18*h,145)),bottom=Math.min(.17*h,112)
 const room=Math.min(Math.max(100,h-top-bottom),w*.98)
 const inset=top+(h-top-bottom-room)*.5
 prints.forEach((b,i)=>{
  const [x,y,tilt]=coords[i]
  const f=ease((p-.12-i*.021)/.69)
  const order=offset(i-selected)
  const [a,c,angle]=stack[order+3]
  const end=Math.min(w*.163,room*.254)
  const size=width+(end-width)*f
  const dx=(sx+a*width)*(1-f)+((x-.5)*w)*f
  const dy=(sy+c*width)*(1-f)+(inset+room*y-h*.5)*f
  b.style.width=size+'px'
  b.style.transform='translate(-50%,-50%) translate('+dx+'px,'+dy+'px) rotate('+(angle+(tilt-angle)*f)+'deg)'
  b.style.zIndex=10-Math.abs(order)
  const side=size*(.0155+.054*f), upper=size*(.0155+.102*f), lower=size*(.0155+.237*f)
  b.style.height=((size-2*side)*1.25+upper+lower)+"px"
  b.style.padding=upper+"px "+side+"px "+lower+"px"
  b.style.setProperty('--ink-in',f)
 })
 if(p<.985&&picked>=0)describe(-1)
 if(picked>=0)placeCaption()
}

const album=document.querySelector('#album'),home=document.querySelector('#home'),clip=document.querySelector('#clasp')
const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
const stackOpen=document.querySelector('#stackOpen')
stackOpen.onclick=()=>document.querySelector('#index-stop').scrollIntoView({behavior:motion.matches?'instant':'smooth'})
// Cover offsets in print widths, vertical displacement and rotation in degrees.
const stack=[[.079,.017,-10],[-.052,.065,2],[.022,-.023,-7], [0,0,-3],[-.09,.022,9],[.063,.047,4],[.014,.008,1]]
function render(){
 const selected=wrap(Math.round(pos)),w=rail.clientWidth,h=rail.clientHeight
 const size=cards[0].offsetWidth
 const raw=-album.getBoundingClientRect().top/(album.offsetHeight-h)
 const p=motion.matches?Number(raw>.5):Math.max(0,Math.min(1,raw))
 const move=ease((p-.14)/.48),lift=ease((p-.07)/.22),open=p>.985
 const portrait=w<=h
 const sx=portrait?0:-.325*w,sy=portrait?.176*h:.042*h
 const width=portrait?Math.min(.39*w,.257*h):Math.min(.218*w,.38*h)
 const cw=(portrait?.34:.38)*width
 home.style.opacity=1-ease((p-.08)/.32)
 home.inert=p>.35
 stackOpen.disabled=p>.14
 stackOpen.style.width=width*1.22+'px'
 stackOpen.style.height=width*1.49+'px'
 stackOpen.style.transform='translate(-50%,-50%) translate('+sx+'px,'+sy+'px)'

 work.inert=!open
 work.classList.toggle('ready',open)
 work.style.setProperty('--reveal',ease((p-.82)/.18))
 rail.style.setProperty('--paper',(1-ease((p-.48)/.46))*size*.0155+'px')
 clip.style.width=cw+'px'
 clip.style.transform='translate(-50%,-62%) translate('+(sx-width*.031)+'px,'+(sy-width*.625-lift*.38*h)+'px) rotate('+(-3-10*lift)+'deg)'
 clip.style.opacity=1-ease((p-.13)/.14)
 if(!board.hidden)layPrints(p,w,h,sx,sy,width,selected)
 const zoom=.68
 cards.forEach((b,i)=>{
  const x=offset(i-pos),distance=Math.abs(x),focus=Math.max(0,1-distance)
  const dx=x*Math.max(.96*size,.185*w)+Math.sign(x)*(1-focus)*size*.18
  const dy=x*Math.min(.19*h,.24*w)
  const fan=ease((p-.33-.048*distance)/.515)
  const [shift,drop,angle]=stack[Math.round(x)+3] || stack[0]
  const tilt=angle*(1-fan)+x*14*fan
  const left=sx*(1-move)+shift*width*(1-fan)+dx*fan
  const top=sy*(1-move)+drop*width*(1-fan)+dy*fan
  const scale=(width/size)*(1-move)+move+focus*zoom*fan
  b.style.transform='translate(-50%,-50%) translate('+left+'px,'+top+'px) rotate('+tilt+'deg) scale('+scale+')'
  b.style.setProperty("--image-opacity",String(1-fan*(.52*Math.min(distance,1)+.2*Math.min(Math.max(distance-1,0),1))))
  b.style.setProperty('--wire',ease((p-.83)/.16)*ease((focus-.55)/.4))
  b.style.zIndex=String(50-Math.round(distance*10))
  b.tabIndex=i===selected?0:-1
  b.setAttribute('aria-current',String(i===selected))
  b.setAttribute('aria-label',names[i]+(i===selected?' 상세보기':' 선택'))
 })
 if(active===selected)return
 active=selected
 meta.innerHTML='<h2>:&nbsp;'+names[active]+'</h2><span>'+info[active][0]+'</span><p></p>'
 description(meta.querySelector('p'),active)
 counter.textContent='0'+(active+1)+' / 0'+n
}
function go(to){
 cancelAnimationFrame(anim)
 target=to
 const start=performance.now(),from=pos
 function step(t){
  const f=motion.matches?1:Math.min(1,Math.max(0,(t-start)/460))
  pos=from+(target-from)*(1-(1-f)**3)
  if(f===1)pos=target
  render()
  if(f<1)anim=requestAnimationFrame(step)
  else if(rail.contains(document.activeElement))cards[active].focus({preventScroll:true})
 }
 step(start)
}
document.querySelector('#backArt').onclick=()=>go(target-1)
document.querySelector('#forwardArt').onclick=()=>go(target+1)
work.onkeydown=e=>{
 if(!board.hidden)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(target+(e.key==='ArrowRight'?1:-1))}
}
let last=-Infinity,total=0,used=false
work.addEventListener('wheel',e=>{
 if(!board.hidden||e.ctrlKey||drag)return
 const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY)
 if(!horizontal&&!e.shiftKey)return
 e.preventDefault()
 const t=performance.now()
 if(t-last>150){total=0;used=false}
 last=t
 if(used)return
 total+=(horizontal?e.deltaX:e.deltaY)*(e.deltaMode?16:1)
 if(Math.abs(total)>=24){used=true;go(target+Math.sign(total))}
},{passive:false})
rail.onpointerdown=e=>{
 if(e.button||!e.isPrimary)return
 skip=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,from:target}
}
rail.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 const dx=e.clientX-drag.x
 if(!skip){
  if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-drag.y))return
  skip=true;rail.setPointerCapture(e.pointerId);cancelAnimationFrame(anim)
 }
 drag.delta=dx
 pos=drag.from-Math.max(-1,Math.min(1,dx/cards[0].offsetWidth))
 if(!motion.matches)render()
}
function release(e){
 if(drag?.id!==e.pointerId)return
 const dx=drag.delta||0
 if(skip)go(drag.from-(e.type!=='pointercancel'&&Math.abs(dx)>Math.min(48,rail.clientWidth*.08)?Math.sign(dx):0))
 drag=null
}
rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=release
d.addEventListener('close',()=>{go(target+offset(current-target))})
window.addEventListener('resize',render)
window.addEventListener('scroll',render,{passive:true})
motion.addEventListener('change',render)
render()
})()

function positionNavigation(){document.body.classList.toggle('scrolled',window.scrollY>4)}
window.addEventListener('scroll',positionNavigation,{passive:true})
positionNavigation()
const menu=document.querySelector('.site-nav')
const light=document.createElement('div')
light.className='site-nav nav-light'
light.setAttribute('aria-hidden','true')
for(const link of menu.querySelectorAll('a')){
 const field=document.createElement('span')
 field.textContent=link.textContent
 light.append(field)
}
menu.before(light)
