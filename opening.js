(()=>{
 const layer=document.querySelector('.opening'),symbol=layer.querySelector('svg'),counter=layer.querySelector('output')
 const stop=()=>layer.remove()
 if(location.hash||scrollY||matchMedia('(prefers-reduced-motion: reduce)').matches||!symbol.animate)return stop()
 const label=layer.querySelector('span'),paper=layer.querySelector('.paper')
 const start=performance.now()
 function tick(now){
  const p=Math.min(1,Math.max(0,(now-start)/940))
  counter.value=String(Math.round(100*(1-(1-p)**1.5))).padStart(3,'0')
  if(p<1&&layer.isConnected)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
 const mark=document.querySelector('.spark').getBoundingClientRect()
 const x=mark.left+mark.width/2-layer.clientWidth/2
 const y=mark.top+mark.height/2-layer.clientHeight/2
 const destination='translate('+x+'px,'+y+'px) rotate(360deg) scale('+mark.width/54+')'
 symbol.animate([
 {transform:'rotate(0deg) scale(.28)',easing:'cubic-bezier(.18,.65,.22,1)'},
 {transform:'rotate(180deg) scale(1)',offset:.34,easing:'ease-in-out'},
 {transform:'rotate(240deg) scale(1.2)',offset:.58,easing:'cubic-bezier(.7,0,.16,1)'},
 {transform:destination}],{duration:1660,fill:'forwards'})
 for(const [el,delay,duration] of [[label,990,200],[paper,1680,1],[symbol,1680,1]])el.animate([{opacity:1},{opacity:0}],{delay,duration,fill:'forwards',easing:'ease-in-out'})
 const shutter=document.createElement('div')
 const flash=document.createElement('div')
 layer.append(shutter,flash)
 flash.style.cssText='position:absolute;inset:0;background:white;opacity:0'
 for(const sign of [-1,1]){
  const blade=document.createElement('div')
  shutter.append(blade)
  blade.style.cssText='position:absolute;left:0;width:100%;height:50%;background:#161616;opacity:0;top:'+(sign<0?0:50)+'%'
  blade.animate([
   {opacity:0,transform:'translateY('+sign*100+'%)'},
   {opacity:.38,transform:'translateY(0)',offset:.72},
   {opacity:0,transform:'translateY(0)'}
  ],{delay:1570,duration:125})
 }
 flash.animate([
  {opacity:0},{opacity:1,offset:.085},{opacity:1,offset:.14},
  {opacity:.22,offset:.56},{opacity:0}
 ],{delay:1635,duration:410}).onfinish=stop
 for(const event of ['resize','scroll','pointerdown','keydown'])window.addEventListener(event,stop,{once:true,passive:true})
})()
