const $ = <T extends HTMLElement = HTMLElement>(selector:string,root:ParentNode=document)=>root.querySelector<T>(selector)
const all = <T extends HTMLElement = HTMLElement>(selector:string,root:ParentNode=document)=>Array.from(root.querySelectorAll<T>(selector))
const header=$('#header')!, menu=$('button#menu')!, motion=matchMedia('(prefers-reduced-motion: reduce)')
const hero=$('.hero'), backdrop=$('.hero-media')
const drops=all<HTMLDetailsElement>('.drop')
const closeDrops=(keep?:HTMLElement)=>drops.forEach(d=>{if(keep!==d)d.open=false})
function menuState(open:boolean){
 document.body.classList.toggle('menu-open',open)
 menu.setAttribute('aria-expanded',String(open))
 menu.setAttribute('aria-label',open?'Close menu':'Open menu')
 if(!open)closeDrops()
}
menu.onclick=()=>menuState(!document.body.classList.contains('menu-open'))
drops.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)closeDrops(d)}))
document.addEventListener('click',e=>{
 const el=e.target as Element
 if(!el.closest('.drop'))closeDrops()
 if(el.closest('a'))menuState(false)
 else if(!header.contains(el))menuState(false)
})
header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget as Node))menuState(false)})
window.addEventListener('resize',()=>{if(innerWidth>1050)menuState(false)})
let tick=false
function onScroll(){
 tick=false
 header.classList.toggle('is-scrolled',scrollY>42)
 if(backdrop&&!motion.matches&&scrollY<=innerHeight*1.5)backdrop.style.transform='translateY('+Math.max(0,scrollY*.15)+'px)'
}
onScroll()
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true})
if(!motion.matches&&'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.remove('pending');reveal.unobserve(e.target)}
 }),{rootMargin:'0px 0px 5% 0px'})
 all('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pending');reveal.observe(el)}})
}
function carousel(root:HTMLElement,items:HTMLElement[],draw:(index:number)=>void){
 let index=0,startX=0,startY=0
 const choose=(n:number)=>{index=(n+items.length)%items.length;draw(index)}
 all('button[data-delta]',root).forEach(b=>b.onclick=()=>choose(index+Number(b.dataset.delta)))
 root.addEventListener('touchstart',ev=>{startX=ev.touches[0].clientX;startY=ev.touches[0].clientY},{passive:true})
 root.addEventListener('touchend',ev=>{
  const delta=startX-ev.changedTouches[0].clientX
  if(Math.abs(delta)>56&&Math.abs(delta)>Math.abs(startY-ev.changedTouches[0].clientY)*1.5)choose(index+Math.sign(delta))
 },{passive:true})
 root.addEventListener('keydown',ev=>{
  if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();choose(index+(ev.key==='ArrowRight'?1:-1))}
 })
 return choose
}
if(hero){
 const slides=all('.slide',hero)
 const markers=all('button', $('.track')!)
 const selectSlide=carousel(hero,slides,index=>{
   slides.forEach((el,i)=>{el.classList.toggle('active',i===index);el.setAttribute('aria-hidden',String(i!==index))})
   $('#position')!.textContent=String(index+1).padStart(2,'0')
   markers.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
   $('#slide-label')!.textContent=(index+1)+' of '+slides.length+'. '+$('img',slides[index])!.getAttribute('alt')
 })
 markers.forEach((b,i)=>b.onclick=()=>selectSlide(i))
}
const viewers=new Map<string,(index:number)=>void>()
all<HTMLDialogElement>('.gallery').forEach(gallery=>{
 const frames=all('.frames img',gallery)
 viewers.set(gallery.id,carousel(gallery,frames,index=>{
  frames.forEach((im,i)=>im.hidden=index!==i)
  $('output',gallery)!.textContent=(index+1)+' / '+frames.length
 }))
})
function track(eventName:string,data={}){
 ;(window as Window & {gtag?:Function}).gtag?.('event',eventName,data)
}
const inquiry = $<HTMLFormElement>('form[data-jobtread-web-form]')!
const upload = $<HTMLInputElement>('input[type="file"]',inquiry)!
const clearFiles = $('[data-clear-files]',inquiry)!
const submit = $<HTMLButtonElement>('[data-submit-button]',inquiry)!
const fallback = $('.form-fallback',inquiry)!
function updateFiles(){
 const files = Array.from(upload.files || [])
 const oversized = files.reduce((sum,file)=>sum+file.size,0)>50_000_000
 const message = oversized ? 'Please choose files totaling 50 MB or less.' : ''
 upload.setCustomValidity(message)
 $('#upload-status')!.textContent = message || files.map(f=>f.name).join(', ')
 clearFiles.hidden = !files.length
}
upload.addEventListener('change',updateFiles)
clearFiles.onclick=()=>{upload.value='';updateFiles();upload.focus()}
// Only JobTread may send this form. Never post project details to the static site.
inquiry.addEventListener('submit',event=>event.preventDefault())
inquiry.addEventListener('success',()=>track('generate_lead',{form_name:'project_inquiry'}))
function openInquiry(){
 track('intake_open')
 if(document.getElementById('jobtread-embed'))return
 if(location.protocol==='file:'){
  delete inquiry.dataset.successUrl
  inquiry.dataset.successMessage='Thank you for reaching out. Taylor will follow up about your project.'
 }
 const script=document.createElement('script')
 script.id='jobtread-embed'
 script.src='https://app.jobtread.com/web-form.js'
 script.async=true
 const timeout=window.setTimeout(()=>{fallback.hidden=false},8000)
 script.onload=()=>{
  clearTimeout(timeout)
  fallback.hidden=true
  submit.disabled=false
 }
 script.onerror=()=>{
  clearTimeout(timeout)
  fallback.hidden=false
  script.remove()
 }
 document.head.append(script)
}
let previous:HTMLElement|null=null
const current=()=>$<HTMLDialogElement>('dialog[open]')
function showPanel(target:HTMLDialogElement,n=0){
 const backToService = target.id==='residential' ? current()?.id : null
 if(!current())previous=document.activeElement as HTMLElement
 current()?.close()
 menuState(false)
 viewers.get(target.id)?.(n)
 target.showModal()
 target.scrollTop=0
 if(target.id==='contact')openInquiry()
 if(backToService)$<HTMLAnchorElement>('.list a[href="#'+backToService+'"]',target)?.focus()
 const price=$('[data-price]',target)
 if(price&&'IntersectionObserver' in window){
   const watch=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){track('pricing_view',{service:price.dataset.price});watch.disconnect()}},{threshold:.5})
   watch.observe(price);target.addEventListener('close',()=>watch.disconnect(),{once:true})
 }
}
function dismiss(){
 current()?.close()
 previous?.focus({preventScroll:true});previous=null
 if(document.getElementById(location.hash.slice(1)) instanceof HTMLDialogElement)history.replaceState(null,'',location.pathname+location.search)
}
all<HTMLDialogElement>('dialog').forEach(d=>{
 d.addEventListener('cancel',ev=>{ev.preventDefault();dismiss()})
 d.addEventListener('click',ev=>{
 if(ev.target!==d)return
 const box=d.getBoundingClientRect()
 if(ev.clientX<box.left||ev.clientX>box.right||ev.clientY<box.top||ev.clientY>box.bottom)dismiss()
 })
})
all('[data-close]').forEach(btn=>btn.onclick=dismiss)
all('[data-open-photo]').forEach(btn=>btn.onclick=()=>showPanel($<HTMLDialogElement>('#madison-photo')!,Number(btn.dataset.openPhoto)))
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||current())return
 const expanded=drops.find(d=>d.open)
 if(expanded){expanded.open=false;$('summary',expanded)?.focus()}
 else if(document.body.classList.contains('menu-open')){menuState(false);menu.focus()}
})
document.addEventListener('click',ev=>{
 const a=(ev.target as Element).closest('a')
 if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey)return
 if(a.protocol==='tel:')track('phone_click')
 if(!a.hash||a.origin!==location.origin||a.pathname!==location.pathname)return
 const target=document.getElementById(a.hash.slice(1))
 if(target instanceof HTMLDialogElement){ev.preventDefault();showPanel(target)}
 else if(target&&current()){dismiss()}
})
function handleHash(){
 const target=document.getElementById(location.hash.slice(1))
 if(target instanceof HTMLDialogElement)showPanel(target)
 else if(current())dismiss()
}
addEventListener('hashchange',handleHash)
handleHash()
