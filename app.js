const $=s=>document.querySelector(s)
const build=location.pathname.endsWith('eniyan.html')
const projects=build?[
 ['Terracotta Screen House',8,22,18],['White Courtyard House',16,11],['Timber Facade',79,80],['Brick Screens',72,71,78,64],['Dove Dental Clinic',34,55]
]:[
 ['Living Room in Oak',1,0,2,3,4,5],['Dove Dental Clinic',37,58,40,43,48,51],['Brick Screen Residence',65,67,69,75,71]
]
const studio=build?'Eniyan Architects':'Archlings Design Studio'
const other=build?'Archlings Design Studio':'Eniyan Architects'
const email='info@archlingsdesignstudio.in'
$('#brand').innerHTML=build?'Eniyan<small>Architects</small>':'Archlings<small>Design Studio</small>'
$('#partner').href=build?'index.html':'eniyan.html'
$('#partner').innerHTML='<img alt="" src="images/'+(build?1:8)+'.jpg"><div><small>'+(build?'Interior design':'Construction')+'</small>'+other+'</div><b>↗</b>'
const dialog=$('dialog'),panel=$('section'),stage=$('main')
let current=0,timer,start
function slide(n){
 current=(n+projects.length)%projects.length
 const [title,id]=projects[current],img=new Image()
 img.alt=title
 img.onload=()=>{if(title===projects[current][0]){
 stage.append(img)
 while(stage.children.length>2)stage.firstChild.remove()
 $('strong').textContent=title
 }}
 img.src='images/'+id+'.jpg'
 clearTimeout(timer)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setTimeout(()=>slide(current+1),8500)
}
function show(html){
 clearTimeout(timer)
 panel.innerHTML=html
 dialog.showModal()
 dialog.scrollTop=0
}
function gallery(i){
 current=i
 const [title,...ids]=projects[i]
 show('<h2>'+title+'</h2>'+ids.map((id,j)=>'<img loading="lazy" src="images/'+id+'.jpg" alt="'+title+', view '+(j+1)+'">').join('')+'<button id="more">Next project →</button>')
 $('#more').onclick=()=>gallery((i+1)%projects.length)
}
const [about,contact,list]=document.querySelectorAll('nav button')
about.onclick=()=>show('<h2>'+studio+'</h2><p>'+(build?'Our construction work includes residential facades, brick screens and commercial entrances. We work with Archlings Design Studio on interiors.':'We design interiors for homes and clinics, from built-in seating and storage to lighting and finishes. Eniyan Architects handles construction.')+'</p><a href="'+$('#partner').getAttribute('href')+'">'+other+' ↗</a>')
contact.onclick=()=>show('<h2>Contact</h2><p>'+studio+'<br>'+(build?'Construction':'Interior design')+'</p><a href="mailto:'+email+'?subject='+encodeURIComponent(studio)+'">'+email+' ↗</a>')
list.onclick=()=>{
 show('<h2>Projects</h2>'+projects.map(([name,id])=>'<button class="row"><img alt="" src="images/'+id+'.jpg">'+name+' ↗</button>').join(''))
 panel.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>gallery(i))
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>slide(current)
$('#caption').onclick=()=>gallery(current)
$('#next').onclick=()=>slide(current+1)
$('#prev').onclick=()=>slide(current-1)
document.onkeydown=e=>{if(!dialog.open&&['ArrowLeft','ArrowRight'].includes(e.key))slide(current+(e.key==='ArrowLeft'?-1:1))}
stage.ontouchstart=e=>start=e.touches[0].clientX
stage.ontouchend=e=>{let dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>45)slide(current+Math.sign(dx))}
slide(0)
