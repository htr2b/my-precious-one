const $ = id => document.getElementById(id)
const garden = $('garden'), field = $('field')
const types = ['Papatya','Nergis','Lale','Zambak','Şakayık','Manolya','Orkide','Kasımpatı','Sardunya','Ortanca','Begonvil']
let seed = 72
const rand = () => (seed = seed*16807%2147483647)/2147483647
const range = (a,b) => a+(b-a)*rand()
const tau = 2*Math.PI
const clamp = n => Math.max(0,Math.min(1,n))
let w,h,dpr,c
function oval(x,y,a,b,color,angle=0){
  c.beginPath()
  c.ellipse(x,y,a,b,angle,0,tau)
  c.fillStyle=color
  c.fill()
}
function gradient(x,y,X,Y,...colors){
  const g=c.createLinearGradient(x,y,X,Y)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
}
function shape(path,fill,stroke,width=1){
  const p=new Path2D(path)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
}
function leaf(x,y,a,l,b,light){
  c.save()
  c.translate(x,y)
  c.rotate(a)
  c.scale(b,l)
  shape('M0 0Q-1.6 -.52 .2 -1Q1.15 -.38 0 0',gradient(0,0,0,-1,'#1c5543',light))
  shape('M0 0Q-.08 -.6 .2 -1Q1.15 -.38 0 0','#fff6a32e')
  c.restore()
}
const palettes=[
 ['#edaa83','#fff8ed','#fff'],['#ef8b20','#ffe371','#fff9b1'],
 ['#ba3059','#fb6375','#ffb598'],['#bf4968','#ffacb4','#fff6e7'],
 ['#b62860','#f4779b','#ffcfcb'],['#cf668b','#ffced9','#fffdf2'],
 ['#8f336e','#d578b6','#ffd5ec'],['#cb571e','#ffa337','#ffe98c'],
 ['#b22441','#f85059','#ff9284'],['#475499','#8998e2','#d4dfff'],
 ['#ae1b60','#ef498b','#ffa1bd']
]
function petal(a,l,b,p,point=false){
  c.save()
  c.rotate(a)
  c.scale(b,l)
  const path=point?'M0 0Q-1.1 -.48 0 -1Q1.2 -.45 0 0':'M0 0C-1 -.34 -1 -1.04 0 -1C1 -1.06 .89 -.33 0 0'
  shape(path,gradient(-.45,0,.18,-1,...p))
  shape('M0 0Q-.33 -.56 0 -.96Q-.1 -.6 .13 -.18','#fff4ee38')
  shape('M.04 -.1Q.37 -.6 .21 -.85Q.31 -.45 .04 -.1','#92234a1a')
  c.restore()
}
function ring(n,l,b,p,point=false,offset=0){
  for(let i=0;i<n;i++)petal(i*tau/n+offset,l*range(.89,1.06),b,p,point)
}
function center(r){
  oval(0,0,r,r*.85,gradient(0,-r,0,r,'#fff397','#ffb31b','#b85c13'))
  for(let j=0;j<42;j++){
    const a=j*2.4,d=r*Math.sqrt(j/43)
    oval(Math.cos(a)*d,Math.sin(a)*d*.84,r*.084,r*.084,j%3?'#fff39299':'#be590a77')
  }
}
function bloom(t){
  const p=palettes[t]
  if(t===2){
    c.translate(0,30)
    petal(0,77,48,p)
    for(const s of [-1,1]){
      c.scale(s,1)
      shape('M0 0C-38 -3 -35 -47 -32 -78C-19 -57 29 -42 12 -5Q8 0 0 0',gradient(-22,0,7,-70,...p))
      shape('M0 -3Q-28 -21 -31 -70Q-23 -24 0 -3','#fff6cf42')
    }
  }else if(t>=8){
    const n=[13,33,7][t-8]
    for(let i=n-1;i>=0;i--){
      c.save()
      const a=i*2.4,r=Math.sqrt(i/n)*34
      c.translate(Math.cos(a)*r,Math.sin(a)*r*.88)
      c.rotate(a)
      c.globalAlpha=1-i/n*.22
      ring([5,4,3][t-8],[18,13,26][t-8],[12,10,18][t-8],p,t===10)
      oval(0,0,2.3,2.3,'#fff6c8')
      c.restore()
    }
  }else if(t===4||t===7){
    for(let i=0;i<6;i++){
      c.save()
      c.rotate(i*1.55)
      c.translate(0,-i*.8)
      ring(t===4?9:19,50-i*7,(t===4?25:8)-i*(t===4?3:1),p)
      c.restore()
    }
    center(4)
  }else if(t===5){
    c.translate(0,23)
    for(const a of [0,-.56,.56,-1.18,1.18,-.3,.3])petal(a,range(53,76),27,p)
    petal(-1.53,41,18,p)
    petal(1.53,41,18,p)
  }else if(t===6){
    ring(5,47,20,p,false)
    petal(-1.28,50,32,p)
    petal(1.28,50,32,p)
    petal(Math.PI,27,21,['#fff','#bf256a','#932256'])
    center(6)
  }else{
    ring([17,6,0,6][t],50,[8,22,0,20][t],p,t!==0,.2)
    if(t===1)ring(10,22,11,['#b4480b','#fe8c0a','#ffd854'])
    if(t===3){
      for(let i=0;i<6;i++){
        c.rotate(tau/6)
        shape('M0 0Q5 -10 2 -22',null,'#ad7526',1)
        oval(2,-22,2,4,'#914427',.65)
        for(let j=0;j<10;j++)oval(range(-5,5),range(-31,-12),.7,1.2,'#b53957')
      }
    }else center(t===1?12:14)
  }
}

// Cache flower heads at high resolution so growing plants only redraw stems and leaves.
const heads=types.map((_,t)=>{
  const img=document.createElement('canvas')
  img.width=img.height=300
  c=img.getContext('2d')
  c.translate(150,150)
  c.scale(2.5,2.5)
  bloom(t)
  return img
})
function drawHead(x,y,r,t,angle){
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  c.drawImage(heads[t],-r,-r,2*r,2*r)
  c.restore()
}
function setup(el,width,height,ratio=dpr){
  el.width=Math.ceil(width*ratio)
  el.height=Math.ceil(height*ratio)
  c=el.getContext('2d')
  c.scale(ratio,ratio)
}
function landscape(){
  setup(field,w,h,Math.min(dpr,1.5))
  for(let i=0;i<36;i++){
    const x=range(0,w),y=range(.07,.54)*h
    if(Math.abs(x-w/2)<w*.24)continue
    for(let j=0;j<18;j++)oval(x+range(-100,100),y+range(-12,12),range(25,115),range(3,17),'#fffdf512')
  }
  for(let i=0;i<4;i++){
    c.beginPath()
    c.moveTo(0,h)
    for(let x=0;x<=w+5;x+=5){
      const y=.61+i*.052+.046*Math.sin(x/w*7+i*3)+.014*Math.sin(x/w*19+i)
      c.lineTo(x,y*h)
    }
    c.lineTo(w,h)
    c.fillStyle=gradient(0,.58*h,0,.9*h,['#bcd7be88','#a2c7a799','#96b885','#749956'][i],'#326444')
    c.fill()
  }
  for(let i=0;i<w*1.2;i++){
    const x=range(0,w),y=h*range(.63,1)
    oval(x,y,range(1,5),range(1,4),['#fffdd777','#ffbe8d88','#fff9ec88'][i%3])
  }
  for(let i=0;i<w*.75;i++){
    const x=range(0,w),y=range(.82,1.12)*h
    leaf(x,y,range(-.63,.63),range(.07,.25)*h,range(3,14),['#b6cb68','#669f57','#8cb862'][i%3])
    if(i%4===0){
      const l=range(.12,.32)*h
      shape('M'+x+' '+y+'q-7 -50 0 -'+l,null,'#72974d',1.3)
      for(let k=0;k<7;k++)oval(x+range(-7,7),y-l+k*4,2.5,4,i%8?'#fff8ca':'#c1a2d7',range(-1,1))
    }
  }
}
let plants=[],slots=[],age=0,count=0,next=1000,paused=false
function drawPlant(f,progress){
  const {el,r,t,l,tilt,green}=f
  c=el.getContext('2d')
  c.setTransform(dpr,0,0,dpr,0,0)
  c.clearRect(0,0,el.width,el.height)
  c.translate(r*2,l+r)
  const grow=1-Math.pow(1-clamp(progress*1.42),2)
  const len=l*grow
  const x=tilt*grow
  c.lineCap='round'
  shape('M0 5Q'+(-x*.45)+' '+(-len*.58)+' '+x+' '+(-len),null,green,Math.max(2,r*.095))
  for(let j=0;j<6;j++){
    const u=.12+j*.125,s=(j%2?1:-1)
    const scale=clamp((grow-u)*4)
    if(scale>0)leaf(x*(1.9*u*u-.9*u),-len*(1.16*u-.16*u*u),s*(.5+.12*(j%3)),Math.min(l*.42,r*2.05)*scale*(1-j*.067),r*(t===2?.33:.54)*scale,green)
  }
  const open=clamp((progress-.45)/.55)
  if(open)drawHead(x,-len,r*open*open*(3-2*open),t,x/r*.55+(1-open)*.28)
}
function plant(slot,t,initial){
  const {x,y,r}=slot
  const el=document.createElement('canvas')
  const l=h-y,tilt=range(-.63,.63)*r
  const f={el,r,t,l,tilt,green:['#508943','#729f4d','#468453','#87af50'][t%4],start:age}
  el.className='plant'
  el.style.cssText='width:'+4*r+'px;height:'+(l+r)+'px;left:'+(x-2*r-tilt)+'px;z-index:'+Math.round(y)
  setup(el,4*r,l+r)
  garden.append(el)
  if(slot.old){
    const old=slot.old
    old.animate([{opacity:1},{opacity:0}],{duration:1300}).onfinish=()=>old.remove()
  }
  slot.old=el
  if(initial)drawPlant(f,1)
  else plants.push(f)
}
let cursor=0
function resize(){
  seed=137
  w=innerWidth;h=innerHeight;dpr=Math.min(2,Math.max(1.5,devicePixelRatio))
  garden.replaceChildren()
  landscape()
  plants=[];slots=[];cursor=0
  const base=Math.min(h*.069,w*.095,82)
  for(let row=0;row<3;row++){
    const n=Math.ceil(w/(base*[1.15,1.63,1.55][row]))
    for(let i=0;i<n;i++){
      const x=w*(i+range(.22,.78))/n
      const edge=Math.abs(x/w-.5)*2
      const y=h*([.654,.744,.906][row]-edge*edge*[.17,.12,.045][row]+range(-.064,.039))
      const r=base*range(.83,1.14)*[.71,1.07,1.2][row]
      const slot={x,y,r}
      slots.push(slot)
      plant(slot,(i*7+row*4)%11,true)
    }
  }
  for(let i=slots.length-1;i>0;i--){
    let j=Math.floor(rand()*(i+1))
    ;[slots[i],slots[j]]=[slots[j],slots[i]]
  }
  if(!count)count=slots.length
  updateCount()
  for(let i=0;i<3;i++){
    const el=document.createElement('canvas')
    el.className='flying butterfly'+i
    const size=Math.min(w*.085,[67,49,33][i])
    el.style.cssText='width:'+size+'px;left:'+ [15,78,85][i]+'%;top:'+ [35,24,41][i]+'%;animation-delay:-'+i*3+'s'
    setup(el,80,80,2)
    c.translate(40,40);c.rotate(i===1?-.65:.47)
    for(const s of [-1,1]){
      c.save();c.scale(s,1)
      const g=gradient(0,0,31,-20,'#b74334',i===1?'#ff948c':'#ffac3e','#ffe7a1')
      shape('M0 5C3 -21 42 -41 34 -15Q32 4 12 6C38 8 14 37 0 5',g,'#994739',1.6)
      shape('M0 4Q21 -5 33 -22M0 4Q20 1 30 -6M0 -5Q2 -17 9 -18',null,'#854d3d',1)
      oval(0,3,2,11,'#603b31')
      c.restore()
    }
    garden.append(el)
  }
}
function updateCount(){
  $('total').textContent=count.toLocaleString('tr-TR')
}
for(let i=0;i<6;i++)$('flower').innerHTML+='<ellipse cx="12" cy="6" rx="4" ry="5.5" fill="#ee8189" transform="rotate('+60*i+' 12 12)"/>'
$('flower').innerHTML+='<circle cx="12" cy="12" r="4" fill="#ffda69"/>'
let previous=0,frameId
function frame(now){
  if(paused||document.hidden)return
  if(now-previous>=32){
    age+=Math.min(now-previous,150)
    previous=now
    if(age>=next){
      next+=1000
      plant(slots[cursor++%slots.length],count++%11,false)
      updateCount()
      if(music)playNote()
    }
    plants=plants.filter(f=>{
      const p=(age-f.start)/4800
      drawPlant(f,p)
      return p<1
    })
  }
  frameId=requestAnimationFrame(frame)
}
let audio,music=false,note=0
function playNote(){
  const osc=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime
  osc.frequency.value=[392,493.88,587.33,739.99,659.25,493.88,440,293.66,329.63,392,493.88,587.33,440,392,369.99,293.66][note++%16]
  gain.gain.setValueAtTime(0,now)
  gain.gain.linearRampToValueAtTime(.055,now+.07)
  gain.gain.exponentialRampToValueAtTime(.0001,now+3)
  osc.connect(gain).connect(audio.destination)
  osc.start();osc.stop(now+3)
}
function toggle(id,state,label){
  $(id).setAttribute('aria-pressed',state)
  $(id).setAttribute('aria-label',label)
  $(id).title=label
}
$('sound').onclick=()=>{
  audio??=new AudioContext()
  music=!music
  if(music){audio.resume();playNote()}else audio.suspend()
  toggle('sound',music,music?'Müziği kapat':'Müziği aç')
}
$('pause').onclick=()=>{
  paused=!paused
  document.body.classList.toggle('paused',paused)
  toggle('pause',paused,paused?'Devam et':'Bahçeyi duraklat')
  if(!paused)resume()
}
function resume(){
  cancelAnimationFrame(frameId)
  previous=performance.now()
  frameId=requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!paused)resume()})
let timer
window.onresize=()=>{clearTimeout(timer);timer=setTimeout(resize,160)}
resize()
resume()



