(() => {
  // Preencha com o link oficial de cada anúncio quando ele estiver disponível.
  const linksDoMercadoLivre = {
    comercial: "",
    fita: "",
    "cafeteira-reforcada": "",
    "cafeteira-baquelite": "",
    "conj-cacarola-fazenda": "",
    "conj-cacarola-reta": "",
    "cuscuzeira-n16": "",
    "cuscuzeira-n18": "",
    "cuscuzeira-express": "",
    "conj-leiteira": "",
    "forma-bolo-n18": "",
    "forma-bolo-n22": "",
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
