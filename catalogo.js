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

const products=produtosSublime
const byKey=new Map(products.map(p=>[p.key,p]))
const root=document.querySelector('#cards')?'../':'./'
const route=p=>p.anchor||p.key
const image=(p,lazy=false)=>p.image?`<img class="${p.unit?(p.key==='fita'?'tape':'fitilho-photo'):'cookware'}" src="${root}assets/${p.image}" alt="${p.name}${p.unit?'':' Destak'}" ${lazy?'loading="lazy"':''}>`:'<small class="no-photo">Foto em breve</small>'
const sizes=p=>p.range?['12 a 34']:p.sizes||p.capacities
const options=p=>[
  ['Tamanho',p.sizes],['Capacidade',p.capacities],['Altura',p.heights],
  ['Acabamento',p.finishes],['Cor',p.colors],['Tampa',p.lids]
].filter(([,values])=>values)
const category=p=>p.unit?p.family:'Destak · '+p.family
const scaleText=p=>sizes(p).join(' / ')+(p.heights?' · Altura de '+p.heights.join(' ou '):'')
const arrow='<svg viewBox="0 0 24 24" class="ico" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
const unit=p=>p.unit||'Quantidade'
const limit=p=>p.key==='comercial'?999999:9999
const normalize=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const lines=p=>[p.name,p.family,p.keywords,p.description,p.unit?'':'alumínio destak panela cozinha',...options(p).flatMap(([,list])=>list)].join(' ')
const displays=[
  ['cafeteira-luxo','Cafeteira','Cafeteira Cabo Luxo','Para o café da manhã ou a pausa da tarde. Escolha a capacidade e o acabamento.'],
  ['cuscuzeira','Cuscuzeira','Cuscuzeira','Do cuscuz individual ao café da família. Disponível em sete tamanhos.'],
  ['fita','Fita','Fita adesiva'],
  ['comercial','Fitilho','Fitilho preto']
]
function showcase(){
  $('.switches').innerHTML=displays.map(([key,n])=>`<button data-focus="${key}">${n}</button>`).join('')
  $('#slides').innerHTML=displays.map(([key,,title,intro],i)=>{
    const p=byKey.get(key)
    const specs=p.unit?'':`<p class="features">${scaleText(p)}<br>${p.finishes.join(' ou ')}</p>`
    return `<article class="show" data-slide-key="${key}" hidden>
      <div class="shot"><span aria-hidden="true">0${i+1}</span>${image(p,true)}</div>
      <div class="spec"><p class="label">${category(p)}</p><h3>${title}</h3>
      <p>${intro||p.description}</p>${specs}
      <a class="button gold" href="./produtos/#${route(p)}">${p.unit?'Escolher quantidade':'Ver opções'} ${arrow}</a>
      ${p.note?' <small>'+p.note+'</small>':''}</div></article>`
  }).join('')
}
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
  showcase()
  let index=0
  const show=k=>{
    index=(k+displays.length)%displays.length
    const key=displays[index][0]
    all('[data-slide-key]').forEach(el=>el.hidden=key!==el.dataset.slideKey)
    all('button[data-focus]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.focus===key))
    $('#position').textContent=String(index+1).padStart(2,'0')+' / '+String(displays.length).padStart(2,'0')
  }
  all('[data-focus]').forEach(el=>el.onclick=()=>show(displays.findIndex(p=>p[0]===el.dataset.focus)))
  all('[data-slide]').forEach(el=>el.onclick=()=>show(index+Number(el.dataset.slide)))
  show(0)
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

const cart=$('#cart'), detail=$('#detail'), response=$('.response')
const search=$('#busca')
if(search){
  const family=$('#family'), cards=$('#cards')
  const families=[...new Set(products.filter(p=>!p.unit).map(p=>p.family))]
  for(const name of families)family.add(new Option(name,name))
  cards.innerHTML=products.map((p,i)=>`<article class="card" id="${route(p)}" data-item="${p.key}">
    <button class="shot" data-detail="${p.key}" aria-label="Ver detalhes de ${p.name}">
      <span aria-hidden="true">${String(i+1).padStart(2,'0')}</span>${image(p,i>4)}
    </button>
    <div class="info"><span class="label">${category(p)}</span><h2>${p.name}</h2>
      <p>${p.unit?(p.key==='fita'?'Venda por rolo. Imagem ilustrativa.':'Cerca de 450 g por rolo. Venda por peso.'):scaleText(p)}</p>
      <button class="link" data-detail="${p.key}" aria-label="Ver opções de ${p.name}">${p.unit?'Escolher quantidade':'Ver opções'} ${arrow}</button>
    </div></article>`).join('')
  let group='todos'
  const terms=products.map(p=>normalize(lines(p)))
  function filter(){
    const words=normalize(search.value.trim()).split(/\s+/)
    let count=0
    family.hidden=group==='embalagens'
    all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(group===b.dataset.filter)))
    products.forEach((p,i)=>{
      const match=(group==='todos'||group===(p.unit?'embalagens':'aluminios'))&&
       (!family.value||p.family===family.value)&&words.every(w=>terms[i].includes(w))
      document.getElementById(route(p)).hidden=!match
      if(match)count++
    })
    $('#results').textContent=count+(count===1?' produto':' produtos')
    $('#restore').hidden=group==='todos'&&!family.value&&!search.value
    $('#none').hidden=count!==0
    cards.hidden=!count
    scrollInfo()
  }
  function choose(next){
    group=next
    family.value=search.value=''
    filter()
  }
  function fromHash(){
    const hash=location.hash.slice(1)
    if(['duvidas','inicio','main'].includes(hash))return
    choose(['embalagens','aluminios'].includes(hash)?hash:'todos')
    const p=products.find(p=>route(p)===hash)
    if(p)requestAnimationFrame(()=>document.getElementById(hash).scrollIntoView({block:'center',behavior:'instant'}))
  }
  function selectGroup(group){
    history.replaceState(null,'',group==='todos'?location.pathname:'#'+group)
    choose(group)
  }
  all('[data-filter]').forEach(b=>b.onclick=()=>selectGroup(b.dataset.filter))
  search.oninput=filter
  family.onchange=()=>{
    if(family.value){group='aluminios';history.replaceState(null,'','#aluminios')}
    filter()
  }
  $('#restore').onclick=()=>selectGroup('todos')
  addEventListener('hashchange',fromHash)
  cards.addEventListener('click',e=>{
    const button=e.target.closest('[data-detail]')
    if(button)openDetail(byKey.get(button.dataset.detail))
  })
  fromHash()
}

const storageKey='sv.lista.v2'
let list=[]
const validOptions=(p,choices)=>{
  const sets=options(p)
  if(!Array.isArray(choices)||choices.length!==sets.length+(p.range?1:0))return false
  if(p.range&&(!Number.isInteger(choices[0])||choices[0]<p.range[0]||choices[0]>p.range[1]))return false
  return sets.every(([,allowed],i)=>allowed.includes(choices[i+(p.range?1:0)]))
}
try{
 const saved=JSON.parse(sessionStorage.getItem(storageKey))
 if(Array.isArray(saved))list=saved.filter(({key,choices,n})=>{
   const p=byKey.get(key)
   return p&&Number.isInteger(n)&&n>0&&n<=limit(p)&&validOptions(p,choices)
 })
 else {
   const previous=JSON.parse(sessionStorage.getItem('sv.quantidades.v1'))
   for(const p of products.filter(p=>p.unit)){
     const n=previous?.[p.key]
     if(Number.isInteger(n)&&n>0&&n<=limit(p))list.push({key:p.key,choices:[],n})
   }
 }
}catch{}
function draw(){
  all('[data-count]').forEach(el=>{el.hidden=!list.length;el.textContent=list.length})
  $('#empty').hidden=!!list.length
  $('#cart-footer').hidden=$('#cart-help').hidden=!list.length
  response.textContent=''
  try{sessionStorage.setItem(storageKey,JSON.stringify(list))}catch{}
}
function counter(p,n,id){
  return `<div class="adjust"><label for="${id}">${unit(p)}</label>
    <div class="counter"><button type="button" data-change="-1" aria-label="Diminuir quantidade de ${p.name}">−</button>
    <input type="number" id="${id}" inputmode="numeric" step="1" value="${n}" min="1" max="${limit(p)}" required>
    <button type="button" data-change="1" aria-label="Aumentar quantidade de ${p.name}">+</button></div></div>`
}
function enableCounter(row,p,onChange){
 const input=row.querySelector('.counter input')
 const set=n=>{
   input.value=Math.min(limit(p),Math.max(1,Math.trunc(n||1)))
   onChange(input.valueAsNumber)
 }
 input.oninput=()=>{if(input.validity.valid)onChange(input.valueAsNumber)}
 input.onchange=()=>set(input.valueAsNumber)
 row.querySelectorAll('[data-change]').forEach(b=>b.onclick=()=>set((input.valueAsNumber||0)+(p.step||1)*Number(b.dataset.change)))
}
function openDetail(p){
 const fields=options(p).map(([label,items])=>`<label>${label}<select name="variants">${items.map(t=>`<option>${t}</option>`).join('')}</select></label>`)
 if(p.range)fields.unshift('<label>Número de 12 a 34<input name="variants" type="number" inputmode="numeric" min="12" max="34" placeholder="Nº" required></label>')
 const ml=linkDoMercadoLivre(linksDoMercadoLivre[p.key])
 $('#detail-body').innerHTML=`<div class="shot">${image(p)}</div>
   <form class="info"><p class="label">${category(p)}</p><h2 id="detail-name">${p.name}</h2>
   ${p.description?' <p>'+p.description+'</p>':''}
   <div class="choices">${fields.join('')}</div>
   ${counter(p,p.step||1,'units')}
   <small>${p.note||'Consulte a disponibilidade do tamanho e da versão escolhidos.'}</small>
   <button type="submit" class="button gold" data-quick="${p.key}">Adicionar à lista ${arrow}</button>
   ${ml?'<a href="'+ml+'" class="link" target="_blank" rel="noopener noreferrer">Ver no Mercado Livre</a>':''}
   </form>`
 enableCounter(detail,p,()=>{})
 detail.querySelector('form').onsubmit=e=>{
   e.preventDefault()
   const choices=[...e.target.querySelectorAll('[name=variants]')].map(f=>f.type==='number'?f.valueAsNumber:f.value)
   const quantity=$('#units').valueAsNumber
   if(!validOptions(p,choices))return
   const entry=list.find(x=>x.key===p.key&&JSON.stringify(x.choices)===JSON.stringify(choices))
   if(entry)entry.n=Math.min(limit(p),entry.n+quantity)
   else list.push({key:p.key,choices,n:quantity})
   detail.close()
   openCart()
 }
 detail.showModal()
 detail.scrollTop=0
}
function description(entry){
 const p=byKey.get(entry.key)
 const labels=options(p).map(([k])=>k)
 if(p.range)labels.unshift('Número')
 return entry.choices.map((v,i)=>labels[i]+' '+v).join(' · ')
}
function fillCart(){
 $('#chosen').innerHTML=list.map((entry,i)=>{
  const p=byKey.get(entry.key)
  return `<div class="cart-item"><div class="thumb">${image(p)}</div>
    <div class="grow"><div class="row"><h3>${p.name}</h3>
    <button type="button" data-remove aria-label="Remover ${p.name}">Remover</button></div>
    <small>${description(entry)||p.note}</small>${counter(p,entry.n,'quantity-'+i)}</div></div>`
 }).join('')
 all('.cart-item').forEach((row,i)=>{
   const entry=list[i]
   enableCounter(row,byKey.get(entry.key),n=>{entry.n=n;draw()})
   row.querySelector('[data-remove]').onclick=()=>{list.splice(i,1);fillCart()}
 })
 draw()
}
function openCart(){fillCart();cart.showModal();cart.scrollTop=0}
all('[data-open]').forEach(b=>b.onclick=openCart)
for(const dialog of all('dialog')){
 dialog.querySelector('[data-close]').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{
   const b=dialog.getBoundingClientRect()
   if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close()
 })
}
$('[data-clear]').onclick=()=>{list=[];fillCart()}
$('[data-copy]').onclick=async()=>{
 const rows=['Olá, Sublime Variedades! Gostaria de um orçamento para os seguintes itens.']
 for(const entry of list){
   const {key,n}=entry
   const unit=key==='comercial'?'g':key==='fita'?(n===1?'rolo':'rolos'):(n===1?'unidade':'unidades')
   const name=byKey.get(key).name+(entry.choices.length?' Destak':'')
   rows.push([name,description(entry),n+' '+unit].filter(Boolean).join(' — '))
 }
 rows.push('Quais itens estão disponíveis e como podemos combinar a entrega?')
 const msg=rows.join('\n')
 try{
   await navigator.clipboard.writeText(msg)
   response.textContent='Lista copiada. Cole na conversa com a loja.'
 }catch{
   const area=document.createElement('textarea')
   area.rows=7;area.value=msg;area.setAttribute('aria-label','Lista para copiar')
   response.replaceChildren('Selecione e copie sua lista.',area);area.focus();area.select()
 }
}
draw()
})()
