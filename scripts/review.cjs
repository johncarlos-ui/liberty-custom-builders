const fs=require('fs'),path=require('path')
const read=src=>fs.readFileSync('dist'+src,'utf8')
const file=src=>{let ext=src.split('.').pop();return 'data:'+(['ttf','woff2'].includes(ext)?'font':'image')+'/'+ext+';base64,'+fs.readFileSync('dist'+src,'base64')}
const home=read('/index.html')
let [prefix,body]=home.split('<main id="main">')
let [index,footer]=body.split('</main>')
const sections=(p)=>read(p+'/index.html').split('<main id="main">')[1].split('</main>')[0]
const about=sections('/about'), mad=sections('/projects/the-madison'), modal=read('/projects/the-madison/index.html').match(/<dialog class="gallery"[^]*?<\/dialog>/)[0]
let html=prefix+'<main id="main"><div id="home-page">'+index+'</div><div id="about" hidden>'+about+'</div><div id="madison" hidden>'+mad+'</div></main>'+modal+footer
const js=read(html.match(/<script type="module" src="([^"]+)"/)[1])
html=html.replace(/<script type="module" src="[^"]+"><\/script>/,'').replace(/<link rel="preload"[^>]+>/g,'').replace(/<link rel="icon"[^>]+>/g,'').replaceAll('href="/#','href="#').replaceAll('href="/"','href="#home-page"').replaceAll('href="/about/#community"','href="#community"').replaceAll('href="/about/"','href="#about"').replaceAll('href="/projects/the-madison/"','href="#madison"')
const images={}
html=html.replace(/ srcset="[^"]+"/g,'').replace(/src="(\/images\/[^"]+)"/g,(s,src)=>{images[src]??=file(src);return 'data-img="'+src+'"'})
html=html.replace(/url\((\/fonts\/[^)]+)\)/g,(_,f)=>'url('+file(f)+')')
let code=`
const images=${JSON.stringify(images)}
document.querySelectorAll('[data-img]').forEach(img=>{img.src=images[img.dataset.img]})
function pick(){
 const name=location.hash.slice(1)||'home-page'
 const el=document.getElementById(name)
 if(!el||el.tagName==='DIALOG')return
 const section=el.closest('main>div')?.id || 'home-page'
 const change=document.getElementById(section).hidden
 document.body.classList.toggle('home',section==='home-page')
 for(let id of ['home-page','about','madison'])document.getElementById(id).hidden=(section!==id)
 if(change||name===section)window.scrollTo({top:0,behavior:'instant'})
 if(name!==section)requestAnimationFrame(()=>el.scrollIntoView({behavior:change?'instant':'smooth'}))
}
addEventListener('hashchange',pick)
pick()
`
html=html.replace('</body>',()=>'<script>'+code+';(()=>{'+js+'})()</script></body>')
fs.writeFileSync('Liberty-Preview.html',html)
console.log('Review:',html.length,'bytes',Object.keys(images).length,'assets')
