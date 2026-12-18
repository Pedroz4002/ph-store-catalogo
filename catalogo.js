(() => {
  // Preencha com o link oficial de cada anúncio quando ele estiver disponível.
  const linksDoMercadoLivre = {
    comercial: "",
    fita: "",
  };

  function linkDoMercadoLivre(valor) {
    if (typeof valor !== "string" || !valor.trim()) return null;

    try {
      const endereco = new URL(valor.trim());
      const dominio = endereco.hostname;
      const dominioOficial = dominio === "mercadolivre.com.br" || dominio.endsWith(".mercadolivre.com.br");
      if (endereco.protocol !== "https:" || !dominioOficial || endereco.username || endereco.password) return null;
      return endereco.href;
    } catch {
      return null;
    }
  }

  for (const botao of document.querySelectorAll("[data-mercado-livre]")) {
    const produto = botao.dataset.mercadoLivre;
    const endereco = linkDoMercadoLivre(linksDoMercadoLivre[produto]);
    if (endereco) {
      botao.href = endereco;
      botao.hidden = false;
    }
  }
})();

;(() => {
const products = [
  {
    "key": "fita",
    "cents": 1300,
    "step": 1,
    "limit": 9999,
    "name": "Fita adesiva",
    "term": "fita adesiva rolo fechar caixas lacrar encomendas",
    "anchor": "fita-adesiva"
  },
  {
    "key": "comercial",
    "cents": 1800,
    "step": 450,
    "limit": 999999,
    "name": "Fitilho preto",
    "term": "fitilho comercial plástico preto barbante amarração pacotes kg volumes",
    "anchor": "fitilho-comercial"
  }
];
const $ = q=>document.querySelector(q)
const all = q=>Array.from(document.querySelectorAll(q))
const smallMotion=matchMedia('(prefers-reduced-motion: reduce)')
const header=$('header'), nav=$('#nav'), menu=$('.menu')
function menuState(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>menuState(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target)) menuState(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menuState(false);menu.focus()}})
let queued=false
function scrollInfo(){
  header.classList.toggle('compact',scrollY>55)
  $('.progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')'
  queued=false
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(scrollInfo)}},{passive:true})
scrollInfo()
if(!smallMotion.matches && 'IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.remove('waiting');io.unobserve(e.target)}
  }),{rootMargin:'0px 0px 50px',threshold:0})
  all('[data-appear]').forEach(el=>{
    if(el.getBoundingClientRect().top>innerHeight){el.classList.add('waiting');io.observe(el)}
  })
}
const stage=$('#stage')
if(stage){
  let index=0
  const show=k=>{
    index=(k+products.length)%products.length
    const key=products[index].key
    all('[data-slide-key]').forEach(el=>el.hidden=key!==el.dataset.slideKey)
    all('button[data-focus]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.focus===key))
    $('#position').textContent=String(index+1).padStart(2,'0')+' / '+String(products.length).padStart(2,'0')
  }
  all('[data-focus]').forEach(el=>el.onclick=()=>show(products.findIndex(p=>p.key===el.dataset.focus)))
  all('[data-slide]').forEach(el=>el.onclick=()=>show(index+Number(el.dataset.slide)))
  let touch
  stage.addEventListener('touchstart',e=>touch=e.touches[0],{passive:true})
  stage.addEventListener('touchend',e=>{
    if(!touch)return
    const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
    if(Math.abs(dx)>55&&Math.abs(dx)>1.6*Math.abs(dy)) show(index+(dx>0?-1:1))
    touch=null
  },{passive:true})
  const hero=$('.hero')
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||smallMotion.matches)return
    const b=hero.getBoundingClientRect()
    hero.style.setProperty('--px',((e.clientX-b.left)/b.width-.5)*12+'px')
    hero.style.setProperty('--py',((e.clientY-b.top)/b.height-.5)*7+'px')
  })
  hero.onpointerleave=()=>{hero.style.setProperty('--px','0px');hero.style.setProperty('--py','0px')}
}
const search=$('#busca')
if(search){
  let filter=''
  function updateFilter(key,reset=false){
    filter=key
    if(reset)search.value=''
    const term=search.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/\s+/)
    let n=0
    all('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===key))
    for(const p of products){
      const matches=(!key||key===p.key)&&term.every(w=>p.term.normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(w))
      document.getElementById(p.anchor).hidden=!matches
      if(matches)n++
    }
    $('#none').hidden=n!==0
    $('.grid').hidden=n===0
  }
  search.oninput=()=>updateFilter(filter)
  all('[data-filter]').forEach(el=>el.onclick=()=>updateFilter(el.dataset.filter,true))
  $('#restore').onclick=()=>updateFilter('',true)
  addEventListener('hashchange',()=>updateFilter('',true))
}
const cart=$('#cart'), response=$('.response')
const get=k=>products.find(p=>p.key===k)
const money=v=>(v/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const storageKey='sv.quantidades.v1'
let saved={}
try{saved=JSON.parse(sessionStorage.getItem(storageKey))||{}}catch{}
const qty={}
for(const p of products)qty[p.key]=Number.isInteger(saved[p.key])&&saved[p.key]>=0&&saved[p.key]<=p.limit?saved[p.key]:0
const amount=p=>Math.round(qty[p.key]*p.cents/(p.key==='comercial'?1000:1))
const total=()=>products.reduce((sum,p)=>sum+amount(p),0)
function draw(preserve){
  const count=products.filter(p=>qty[p.key]>0).length
  for(const el of all('.counter')){
    const p=get(el.dataset.key),input=el.querySelector('input')
    if(input!==preserve)input.value=qty[p.key]
    el.querySelector('[data-change="-1"]').disabled=!qty[p.key]
    el.querySelector('[data-change="1"]').disabled=qty[p.key]>=p.limit
  }
  for(const p of products)$('[data-sub="'+p.key+'"]').textContent=qty[p.key]?money(amount(p)):''
  all('[data-count]').forEach(b=>{b.textContent=count;b.hidden=!count})
  all('[data-total]').forEach(el=>el.textContent=money(total()))
  all('[data-clear],[data-copy]').forEach(el=>el.disabled=!count)
  response.textContent=''
  try{sessionStorage.setItem(storageKey,JSON.stringify(qty))}catch{}
}
function set(p,n,input){
  qty[p.key]=Math.min(p.limit,Math.max(0,Math.trunc(n||0)))
  draw(input)
}
for(const el of all('.counter')){
  const p=get(el.dataset.key),input=el.querySelector('input')
  input.oninput=()=>{
    const n=input.valueAsNumber
    set(p,n,input.validity.valid||input.value===''?input:null)
    if(input.value==='')input.placeholder='0'
  }
  input.onblur=()=>input.value=qty[p.key]
  el.querySelectorAll('button').forEach(btn=>btn.onclick=()=>set(p,qty[p.key]+p.step*Number(btn.dataset.change)))
}
all('[data-open]').forEach(btn=>btn.onclick=()=>{draw();cart.showModal()})
all('dialog').forEach(dialog=>{
  dialog.querySelector('[data-close]').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{
    const b=dialog.getBoundingClientRect()
    if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close()
  })
})
all('[data-detail]').forEach(btn=>btn.onclick=()=>$('#modal-'+btn.dataset.detail).showModal())
all('[data-quick]').forEach(btn=>btn.onclick=()=>{
  const p=get(btn.dataset.quick)
  set(p,qty[p.key]+p.step)
  btn.closest('dialog').close()
  cart.showModal()
})
all('[data-clear]').forEach(el=>el.onclick=()=>{products.forEach(p=>qty[p.key]=0);draw()})
$('[data-copy]').onclick=async()=>{
 const text=['Olá, Sublime Variedades! Gostaria de confirmar este pedido.']
 for(const p of products){
  const n=qty[p.key]
  if(n)text.push(p.name+' — '+n+(p.key==='comercial'?' g':n===1?' rolo':' rolos')+' — '+money(amount(p)))
 }
 text.push('Total estimado de '+money(total()),'Qual é a disponibilidade e como combinamos a entrega?')
 try{
   await navigator.clipboard.writeText(text.join('\n'))
   response.textContent='Lista copiada. Cole na conversa com a loja para confirmar.'
 }catch{
   const area=document.createElement('textarea')
   area.rows=6;area.value=text.join('\n');area.setAttribute('aria-label','Lista para copiar')
   response.replaceChildren('Selecione e copie sua lista.',area);area.focus();area.select()
 }
}
draw()

})();
