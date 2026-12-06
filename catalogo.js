(() => {
  // Preencha com o link oficial de cada anúncio quando ele estiver disponível.
  const linksDoMercadoLivre = {
    comercial: "",
    fita: "",
    "cafeteira-reforcada": "",
    "cafeteira-baquelite": "",
    "cuscuzeira-n16": "",
    "cuscuzeira-n18": "",
    "cuscuzeira-express": "",
    "forma-bolo-n18": "",
    "forma-bolo-n22": "",
    "polyutil-bacia-4l": "",
    "polyutil-bacia-8l": "",
    "polyutil-balde-7l": "",
    "polyutil-balde-12-5l": "",
    "polyutil-prato-fundo-500ml": "",
    "polyutil-cumbuca-720ml": "",
    "polyutil-cumbuca-1470ml": "",
    "polyutil-caneca-320ml": "",
    "polyutil-escorredor-com-cabo": "",
    "polyutil-pote-500ml": "",
    "polyutil-jarra-coador-1-5l": "",
    "polyutil-jarra-hermetica-2l": "",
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
