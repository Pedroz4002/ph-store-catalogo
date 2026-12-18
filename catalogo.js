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
/* Lista de compras local */
(() => {
 const el=id=>document.getElementById(id);
 const inputs=[el('qty01'),el('qty02')];
 const money=cents=>(cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
 function update(){
  const [r,g]=inputs.map(i=>i.valueAsNumber);
  const ok=inputs.every(i=>i.validity.valid);
  const total=r*1200+Math.round(1700*g/1000);
  el('total').textContent=ok?money(total):'—';
  el('copy').disabled=!ok||!total;
  el('status').textContent=ok?'':'Use somente números inteiros a partir de zero, em rolos ou gramas.';
  return ['Olá! Gostaria de confirmar a disponibilidade na Sublime Variedades.',r?'Fita adesiva: '+r+' rolo(s)':'',g?'Fitilho preto: cerca de '+g+' g':'','Total estimado: '+money(total),'Como faço para receber?'].filter(Boolean).join('\n');
 }
 inputs.forEach(i=>{
  i.oninput=update;
  i.parentNode.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   i.value=Math.max(0,Math.min(Number(i.max),Math.floor(Number(i.value)||0)+Number(b.dataset.n)*Number(i.dataset.step)));
   update();
  });
 });
 el('reset').onclick=()=>{inputs.forEach(i=>i.value=0);update()};
 el('copy').onclick=async()=>{
  const message=update();
  try{await navigator.clipboard.writeText(message);el('status').textContent='Lista copiada. Cole na conversa com a loja para confirmar o pedido.'}
  catch{const a=document.createElement('textarea');a.setAttribute('aria-label','Lista para copiar');a.value=message;a.rows=6;el('status').replaceChildren('Selecione e copie sua lista.',a);a.select()}
 };
 update()
})();
